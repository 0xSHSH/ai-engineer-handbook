"""Build the offline edition from the repository root."""
from pathlib import Path
import json, re, html
from urllib.parse import unquote
from markdown_it import MarkdownIt

root = Path.cwd()
out = Path("dist")
out.mkdir(exist_ok=True)
md = MarkdownIt("commonmark", {"html": False}).enable("table")
repo = "https://github.com/0xSHSH/ai-engineer-handbook"
pages = []
files = sorted(Path("docs").rglob("*.md"))
for p in files:
    raw = p.read_text(encoding="utf-8")
    tokens = md.parse(raw)
    for token in tokens:
        for t in token.children or []:
            if t.type != "link_open":
                continue
            url = t.attrGet("href")
            if url.startswith(("https://","http://","mailto:","#")):
                continue
            target = (p.parent / unquote(url.split("#")[0])).resolve().relative_to(root)
            if target.is_dir():
                target /= "README.md"
            if target.name in ("LICENSE","CONTRIBUTING.md") and not target.exists():
                target = Path(target.name)
            assert target.is_file(), (p, url)
            t.attrSet("href", "#"+target.as_posix() if target in files else "replay.py" if target.name=="replay.py" else repo+"/blob/master/"+target.as_posix())
    body = md.renderer.render(tokens, md.options, {})
    body = re.sub(r'<img .*?>', '', body)
    title = re.search(r'^# (.+)', raw, re.M)
    title = re.sub(r'^[0-9️⃣\s.]+','',title[1]) if title else p.stem
    section = {"interviews":"Interview","production":"Production","hi":"हिन्दी","08_templates":"Templates"}.get(p.parent.name,"Core")
    pages.append(dict(id=p.as_posix(),title=title,section=section,body=body,minutes=max(1,round(len(raw.split())/210))))
assert len({p["id"] for p in pages})==len(files)
(out/"pages.js").write_text("const pages="+json.dumps(pages,ensure_ascii=False),encoding="utf-8")
for name in ["index.html","app.js","style.css","cover.svg","engine.js"]:
    (out/name).write_bytes((Path("studio")/name).read_bytes())
(out/"replay.py").write_bytes(Path("labs/replay.py").read_bytes())
print(len(files),"documents built")
