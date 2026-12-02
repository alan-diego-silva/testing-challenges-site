// Shared layout, theme and progress tracking for every page.
// Progress lives in localStorage (per browser); every access is guarded because
// storage can be unavailable (private windows, blocked site data).

const CHALLENGES = [
  { id: "first-name", file: "01-first-name.html", title: "One field, many tests", skill: "Test idea generation", total: 18 },
  { id: "html5", file: "02-html5-bypass.html", title: "Get past the browser", skill: "Client vs. server validation", total: 4 },
  { id: "test-data", file: "03-test-data.html", title: "Build your own test data", skill: "Test data design", total: 5 },
  { id: "dependency", file: "04-dependency-down.html", title: "When the tracker is down", skill: "Testing failing dependencies", total: 2 },
  { id: "boundaries", file: "05-boundaries.html", title: "Find the invalid edges", skill: "Boundary value analysis", total: 12 },
  { id: "scenario", file: "06-scenario.html", title: "Tell a testing story", skill: "Scenario testing", total: 1 },
  { id: "states", file: "07-states.html", title: "Auctions out of order", skill: "State transition testing", total: 2 },
  { id: "techniques", file: "08-techniques.html", title: "Name that technique", skill: "Testing vocabulary", total: 12 },
  { id: "bug-hunt", file: "09-bug-hunt.html", title: "Bug hunt: first build", skill: "Exploratory testing", total: 12 },
];

const Store = {
  read(key, fallback) {
    try { const v = localStorage.getItem("tc:" + key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  write(key, value) {
    try { localStorage.setItem("tc:" + key, JSON.stringify(value)); } catch { /* storage unavailable */ }
  },
  clearAll() {
    try { Object.keys(localStorage).filter(k => k.startsWith("tc:")).forEach(k => localStorage.removeItem(k)); } catch { }
  },
};

const Progress = {
  found(id) { return new Set(Store.read("found:" + id, [])); },
  mark(id, key) {
    const set = this.found(id);
    const isNew = !set.has(key);
    set.add(key);
    Store.write("found:" + id, [...set]);
    return isNew;
  },
  reset(id) { Store.write("found:" + id, []); },
};

// Renders a check list: found checks show their name, the rest stay hidden.
function renderChecks(container, id, checks, onReset) {
  const found = Progress.found(id);
  const count = checks.filter(c => found.has(c.key)).length;
  container.innerHTML = `
    <div class="progress"><strong>${count} / ${checks.length}</strong>
      <div class="bar"><span style="width:${(count / checks.length) * 100}%"></span></div></div>
    <ul class="checks">${checks.map(c => found.has(c.key)
      ? `<li class="found">✓ ${c.label}</li>` : `<li>? Not found yet</li>`).join("")}</ul>
    <p class="hint" style="margin-top:10px"><button class="reset-link" type="button">Reset this challenge</button></p>`;
  container.querySelector(".reset-link").onclick = () => {
    Progress.reset(id);
    if (onReset) onReset();
    renderChecks(container, id, typeof checks === "function" ? checks() : checks, onReset);
  };
  return count;
}

function showMsg(el, text, kind) {
  el.className = `msg show ${kind}`;
  el.textContent = text;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// ---- layout ----
(function layout() {
  const root = document.documentElement;
  const saved = Store.read("theme", null);
  if (saved) root.dataset.theme = saved;

  const inChallenges = location.pathname.includes("/challenges/");
  const base = inChallenges ? "../" : "";
  const page = document.body.dataset.page || "";

  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `<div class="wrap">
      <a class="brand" href="${base}index.html"><span class="brand-mark">TC</span>Testing Challenges</a>
      <nav class="site-nav" aria-label="Main">
        <a href="${base}index.html" ${page === "home" ? 'aria-current="page"' : ""}>Challenges</a>
        <a href="${base}about.html" ${page === "about" ? 'aria-current="page"' : ""}>About</a>
        <button class="theme-toggle" type="button" aria-label="Toggle dark mode">◐ Theme</button>
      </nav></div>`;
    header.querySelector(".theme-toggle").onclick = () => {
      const dark = root.dataset.theme
        ? root.dataset.theme === "dark"
        : matchMedia("(prefers-color-scheme: dark)").matches;
      root.dataset.theme = dark ? "light" : "dark";
      Store.write("theme", root.dataset.theme);
    };
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `<div class="wrap">Practice exercises for testers. Progress is saved only in this browser.
      Inspired by the original <a href="http://testingchallenges.thetestingmap.org/" rel="noopener">Testing Challenges</a>.</div>`;
  }

  // Previous / next links on challenge pages.
  const pager = document.getElementById("pager");
  if (pager) {
    const i = CHALLENGES.findIndex(c => c.id === page);
    const prev = CHALLENGES[i - 1], next = CHALLENGES[i + 1];
    pager.className = "pager";
    pager.innerHTML = `
      <span>${prev ? `<a href="${prev.file}">← ${prev.title}</a>` : `<a href="../index.html">← All challenges</a>`}</span>
      <span>${next ? `<a href="${next.file}">${next.title} →</a>` : `<a href="../index.html">All challenges →</a>`}</span>`;
  }
})();
