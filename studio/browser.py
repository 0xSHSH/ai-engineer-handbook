import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

Path("screens").mkdir(exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for w in (1440,390):
        p = browser.new_page(viewport={"width":w, "height":1020})
        errors = []
        p.on("pageerror", lambda e:errors.append(str(e)))
        p.set_default_timeout(6000)
        url = os.getenv("HANDBOOK_URL")
        p.goto(url or Path("dist/index.html").resolve().as_uri())
        if url:
            p.goto(url+"#lab")
            p.locator("#bill").wait_for()
            p.goto(url+"#home")
        p.locator(".card").first.wait_for()
        assert p.locator(".card").count() >= 40
        if w == 390:
            p.click("#theme")
        p.screenshot(path=f"screens/home-{w}.png")
        p.keyboard.press("Control+k")
        expect(p.locator("#search")).to_be_focused()
        p.fill("#search","failure museum")
        p.locator(".card").first.click()
        p.click("#save")
        p.click("#done")
        p.reload()
        expect(p.locator("#done")).to_have_text("Mark unread")
        p.click("nav a[href='#saved']")
        expect(p.locator(".card")).to_have_count(1)
        p.click("nav a[href='#lab']")
        p.fill("#route","80")
        expect(p.locator("#bill")).to_contain_text("Mission passed")
        p.screenshot(path=f"screens/mission-{w}.png")
        p.fill("#q","xyzzy")
        expect(p.locator("#rank")).to_contain_text("No match")
        p.get_by_text("Look up the receipt").click()
        expect(p.locator("#quiz")).to_contain_text("Correct")
        p.select_option("#constraints",index=2)
        expect(p.locator("#pipeline")).to_contain_text("Receipt store")
        p.click("nav a[href='#home']")
        for path in p.locator(".card").evaluate_all("cards=>cards.map(c=>c.hash)"):
            p.evaluate("h=>location.hash=h",path)
            p.wait_for_function("h=>document.querySelector('article .row a')?.getAttribute('href').endsWith(h.slice(1))",arg=path)
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),path
        assert not errors, errors
        p.close()
