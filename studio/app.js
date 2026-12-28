const $ = (id) => document.getElementById(id),
  view = $("view"),
  repo = "https://github.com/0xSHSH/ai-engineer-handbook";
const esc = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
let state = {};
try {
  state = JSON.parse(localStorage.getItem("aih-v2")) || {};
} catch {}
function persist() {
  try {
    localStorage.setItem("aih-v2", JSON.stringify(state));
  } catch {
    $("progress").textContent = "Session only";
  }
}
function theme() {
  document.body.classList.toggle("light", !!state.light);
  $("theme").textContent = state.light ? "Dark mode" : "Light mode";
}
theme();
$("theme").onclick = () => {
  state.light = !state.light;
  theme();
  persist();
};
const done = (p) => state["done" + p.id],
  saved = (p) => state["save" + p.id];
function cards(list) {
  return (
    '<div class="cards">' +
    list
      .map(
        (p) =>
          `<a class="card" href="#${p.id}"><small>${p.section} · ${p.minutes} min ${saved(p) ? "★" : ""}</small><h3>${esc(p.title)}</h3><span>${done(p) ? "✓ Completed" : "Read guide ↗"}</span></a>`,
      )
      .join("") +
    "</div>" +
    (list.length
      ? ""
      : '<p>No guides here yet. <a href="#home">Browse the library</a></p>')
  );
}
function home() {
  view.innerHTML = `<section class="hero"><div><small>FIELD GUIDE &nbsp; / &nbsp; VOL. 02</small><h1>Build AI that<br>holds up<span>.</span></h1><p>Trace a bad answer, cut an inference bill and learn when to roll back a release.</p><a class="cta" href="#lab">Start a mission →</a> <a href="#docs/production/01_incidents.md">Failure museum ↗</a></div><img src="cover.svg" alt="Isometric purple blocks with a highlighted lime diagonal"></section>
<h2>Choose a path</h2><div class="paths">${[
    ["01", "Learn the basics", "01_fundamentals"],
    ["02", "Ship for ₹500", "production/02_budget"],
    ["03", "Prepare for interviews", "interviews/01_resume_preparation"],
  ]
    .map(
      ([i, t, path]) =>
        `<a href="#docs/${path}.md"><small>${i}</small> ${t} ↗</a>`,
    )
    .join("")}</div>
<h2>Library · ${pages.length}</h2><div id="filters">${["All", ...new Set(pages.map((p) => p.section))].map((t) => `<button>${t}</button>`).join("")}</div><div id="list"></div>`;
  for (const b of $("filters").children)
    b.onclick = () => {
      for (const c of $("filters").children)
        c.setAttribute("aria-pressed", String(b === c));
      $("list").innerHTML = cards(
        pages.filter(
          (p) => b.textContent === "All" || p.section === b.textContent,
        ),
      );
    };
  $("filters").firstChild.click();
}
function read(p) {
  view.innerHTML = `<article><a href="#home">← Library</a> · ${p.minutes} min <div class="row"><button id="save">${saved(p) ? "Remove bookmark" : "Bookmark"}</button><button id="done">${done(p) ? "Mark unread" : "Mark complete"}</button><a href="${repo}/edit/master/${p.id}">Edit guide ↗</a></div>${p.body}<hr><a href="#lab">Test your knowledge →</a></article>`;
  for (const k of ["save", "done"])
    $(k).onclick = () => {
      state[k + p.id] = !state[k + p.id];
      persist();
      read(p);
      progress();
    };
  for (const a of view.querySelectorAll('a[href^="#"]')) {
    const path = a.getAttribute("href").slice(1);
    if (path.startsWith("docs/")) continue;
    const slug = (s) =>
      s
        .toLowerCase()
        .replace(/[^\p{L}\p{N} -]/gu, "")
        .replaceAll(" ", "-");
    const h = [...view.querySelectorAll("h2,h3,h4")].find(
      (h) => slug(h.textContent) === decodeURIComponent(path),
    );
    if (h)
      a.onclick = (e) => {
        e.preventDefault();
        h.scrollIntoView();
      };
    else a.href = repo + "/blob/master/" + p.id + "#" + path;
  }
}
function progress() {
  $("progress").textContent =
    pages.filter(done).length + " / " + pages.length + " completed";
}
function route() {
  progress();
  $("search").value = "";
  const key = location.hash.slice(1),
    p = pages.find((p) => p.id === key);
  if (p) read(p);
  else if (key === "lab") lab();
  else if (key === "saved")
    view.innerHTML = "<h2>Bookmarks</h2>" + cards(pages.filter(saved));
  else if (key === "community") community();
  else home();
  scrollTo(0, 0);
}
window.onhashchange = route;
$("search").oninput = () => {
  const query = $("search").value.toLowerCase().trim();
  if (!query) return route();
  view.innerHTML =
    "<h2>Search results</h2>" +
    cards(
      pages.filter((p) =>
        (p.title + " " + p.body.replace(/<[^>]+>/g, " "))
          .toLowerCase()
          .includes(query),
      ),
    );
};
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    $("search").focus();
    $("search").select();
  }
  if (e.key === "Escape") route();
});
document.addEventListener("click", (e) => {
  if (
    e.target.closest("a")?.getAttribute("href") === location.hash &&
    location.hash
  )
    route();
});
function community() {
  const week = Math.floor(Date.now() / 604800000) % 4;
  view.innerHTML = `<article><small>COMMUNITY</small><h1>Leave one useful test.</h1><h2>This week’s challenge</h2><p>${["Add a retrieval question with two plausible sources.", "Translate one exercise with its expected result.", "Find a budget assumption that fails at low traffic.", "Add an example where overall accuracy hides a failure."][week]}</p><p>Use synthetic inputs. Explain what failed and show how someone else can repeat it.</p><a class="cta" href="${repo}/issues/new/choose">Propose a change ↗</a> <a href="${repo}/blob/master/CONTRIBUTING.md">Contributor guide</a>
<h2>Project gallery</h2><a href="replay.py" download>Download the Python replay lab ↓</a><p>Run python replay.py for three checks. Contribute your own reproducible lab through a pull request.</p><h2>People behind the handbook</h2><p>Maintained by Shanmukh Sharma · <a href="${repo}/graphs/contributors">See all contributors ↗</a></p><p>Support the project by reviewing a guide, sharing a test or <a href="${repo}">starring the repository</a>.</p></article>`;
}
function lab() {
  const ask = (name, id, min, max, value) =>
    `<label>${name} <output id="${id}V"></output><input type="range" id="${id}" min="${min}" max="${max}" value="${value}"></label>`;
  view.innerHTML = `<article><small>MISSION 01 / ECONOMICS</small><h1>Save $2,200 a month.</h1><p>10,000 people send 100 requests each. Bring the $3,000 monthly bill below $800 while scoring at least 97 on a simulated quality scale.</p>
<section class="panel"><div id="bill" role="status"></div>
${ask("Route to small model (%)", "route", 0, 100, 0)}${ask("Serve from cache (%)", "cache", 0, 60, 0)}${ask("Remove input tokens", "trim", 0, 800, 0)}
<button id="restart">Restart</button><details><summary>Assumptions and hints</summary>Per million tokens, the main model costs $2 input and $5 output. The smaller one costs $0.10 and $0.50. Each call starts at 1,000 input and 200 output tokens. Cache hits are free. The fictional score starts at 99 and loses 0.02 per routing point, plus penalties above 80% routing, 20% caching or 300 removed tokens. Try routing 80%. Validate on real holdout examples before switching models.</details></section>
<h2>Estimate your own bill</h2><div id="calc">${["Monthly calls", "Input tokens per call", "Output tokens per call", "Input $ / million", "Output $ / million", "Hosting $"].map((t, i) => `<label>${t}<input type="number" step="any" min="0" value="${[1000000, 1000, 200, 2, 5, 0][i]}"></label>`).join("")}</div><h3 id="total"></h3>
<h2>02 / Retrieval playground</h2><p>Edit the query and one passage per line. Each distinct shared word adds one point. Can you make the outdated answer win?</p><input id="q" aria-label="Query" value="return window"><textarea id="lines" aria-label="Passages" rows="4">Old return window was 30 days.
Current returns accepted within 14 days.
Shipping takes two days.</textarea><pre id="rank"></pre><a href="#docs/production/03_retrieval.md">Fix the retrieval bug →</a>
<h2>03 / Design a pipeline</h2><select aria-label="Constraints" id="constraints"><option>Confidential offline files</option><option>Changing public policies</option><option>Booking appointments</option></select><div class="paths" id="pipeline"></div><p id="reason"></p>
<h2>Incident drills</h2><div id="quiz"></div><a href="replay.py" download>Download Python exercises ↓</a></article>`;
  const update = () => {
    const { dollars, quality, passed } = simulate(
      ...["route", "cache", "trim"].map((k) => {
        const n = +$(k).value;
        $(k + "V").textContent = n;
        return n;
      }),
    );
    $("bill").textContent =
      "$" +
      dollars.toFixed(2) +
      " / month · " +
      quality.toFixed(2) +
      " quality · " +
      (passed
        ? "Mission passed"
        : quality < 97
          ? "Recover quality"
          : "Reduce cost");
  };
  for (const k of ["route", "cache", "trim"]) $(k).oninput = update;
  $("restart").onclick = () => {
    for (const k of ["route", "cache", "trim"]) $(k).value = 0;
    update();
  };
  update();
  $("calc").oninput = () => {
    const fields = [...$("calc").querySelectorAll("input")],
      value = cost(...fields.map((x) => +x.value));
    $("total").textContent =
      fields.every((x) => x.value && x.validity.valid) && Number.isFinite(value)
        ? "$" + value.toFixed(2) + " per month"
        : "Enter nonnegative amounts";
  };
  $("calc").oninput();
  $("q").oninput = $("lines").oninput = () => {
    $("rank").textContent =
      rank($("q").value, $("lines").value.split("\n"))
        .map((x) => x.score + " · " + x.line)
        .join("\n") || "No match. Abstain.";
  };
  $("q").oninput();
  $("constraints").onchange = () => {
    const [a, b, c, d] = [
      [
        "Local files",
        "SQLite FTS5",
        "Local model",
        "Keep files local. Measure memory before loading a model.",
      ],
      [
        "Revision filter",
        "Hybrid search",
        "Cited response",
        "Scope by date before ranking. Test changes with a frozen clock.",
      ],
      [
        "Tool schema",
        "Confirm action",
        "Receipt store",
        "Bind approval to exact arguments and deduplicate writes.",
      ],
    ][$("constraints").selectedIndex];
    $("pipeline").innerHTML = [a, b, c]
      .map((t, i) => "<button>" + (i + 1) + " · " + t + "</button>")
      .join("");
    $("reason").textContent = d;
    for (const [i, b] of [...$("pipeline").children].entries())
      b.onclick = () =>
        ($("reason").textContent =
          d +
          " " +
          [
            "Check input permissions.",
            "Test an ambiguous request.",
            "Check the output against a known example.",
          ][i]);
  };
  $("constraints").onchange();
  for (const [question, options, answer, why] of [
    [
      "A calendar write times out. What now?",
      ["Retry immediately", "Look up the receipt"],
      1,
      "The event may already exist. Reconcile by action ID first.",
    ],
    [
      "Accuracy is 98%. All urgent cases failed. Ship?",
      ["Stop and inspect the urgent slice", "Ship it"],
      0,
      "A large easy slice can hide critical failures.",
    ],
    [
      "A summary quotes an expired rule. First check?",
      ["Add more tokens", "Trace the source revision"],
      1,
      "Separate stale retrieval from unsupported generation.",
    ],
    [
      "Two tenants have matching questions. Share the cached answer?",
      ["Only after validating identical public scope", "Always"],
      0,
      "Private context can change the permitted answer.",
    ],
  ]) {
    const box = document.createElement("section");
    box.innerHTML =
      "<h3>" +
      question +
      "</h3>" +
      options.map((t) => "<button>" + t + "</button>").join(" ") +
      '<p role="status"></p>';
    box
      .querySelectorAll("button")
      .forEach(
        (b, i) =>
          (b.onclick = () =>
            (box.lastChild.textContent =
              (i === answer ? "Correct. " : "Try again. ") + why)),
      );
    $("quiz").append(box);
  }
}
route();
