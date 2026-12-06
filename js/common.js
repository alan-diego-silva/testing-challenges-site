// Shared layout, theme and progress tracking for every page.
// Progress lives in localStorage (per browser); every access is guarded because
// storage can be unavailable (private windows, blocked site data).

// video: YouTube video id of the solution (empty until recorded).
// reading: further reading, shown after the first finding.
const OWASP_SQLI = ["SQL Injection (OWASP)", "https://owasp.org/www-community/attacks/SQL_Injection"];
const OWASP_XSS = ["Cross Site Scripting (OWASP)", "https://owasp.org/www-community/attacks/xss/"];
const CHALLENGES = [
  { id: "first-name", file: "01-first-name.html", title: "One field, many tests", skill: "Test idea generation", total: 21, video: "",
    reading: [OWASP_SQLI, OWASP_XSS, ["The Absolute Minimum Every Developer Must Know About Unicode (Joel Spolsky)", "https://www.joelonsoftware.com/2003/10/08/the-absolute-minimum-every-software-developer-absolutely-positively-must-know-about-unicode-and-character-sets-no-excuses/"], ["Falsehoods Programmers Believe About Names", "https://www.kalzumeus.com/2010/06/17/falsehoods-programmers-believe-about-names/"]] },
  { id: "html5", file: "02-html5-bypass.html", title: "Get past the browser", skill: "Client vs. server validation", total: 4, video: "",
    reading: [["Client-side form validation (MDN)", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation"], ["HTML5 Form Validation Examples (The Art of Web)", "https://www.the-art-of-web.com/html/html5-form-validation/"]] },
  { id: "hidden", file: "03-hidden.html", title: "Test for what isn't there", skill: "Information disclosure", total: 5, video: "",
    reading: [["Review webpage content for information leakage (OWASP WSTG)", "https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/01-Information_Gathering/05-Review_Web_Page_Content_for_Information_Leakage"], ["Introduction to robots.txt (Google Search Central)", "https://developers.google.com/search/docs/crawling-indexing/robots/intro"]] },
  { id: "test-data", file: "04-test-data.html", title: "Build your own test data", skill: "Test data design", total: 5, video: "",
    reading: [["Romanian identity card: personal numeric code (Wikipedia)", "https://en.wikipedia.org/wiki/Romanian_identity_card"]] },
  { id: "dependency", file: "05-dependency-down.html", title: "When the tracker is down", skill: "Testing failing dependencies", total: 2, video: "",
    reading: [["The case of the 500-mile email", "https://www.ibiblio.org/harris/500milemail.html"], ["Block request URLs in Chrome DevTools", "https://developer.chrome.com/docs/devtools/network-request-blocking"]] },
  { id: "boundaries", file: "06-boundaries.html", title: "Find the invalid edges", skill: "Boundary value analysis", total: 12, video: "",
    reading: [["Boundary-value analysis (Wikipedia)", "https://en.wikipedia.org/wiki/Boundary-value_analysis"]] },
  { id: "scenario", file: "07-scenario.html", title: "Tell a testing story", skill: "Scenario testing", total: 1, video: "",
    reading: [["An Introduction to Scenario Testing (Cem Kaner)", "https://kaner.com/pdfs/ScenarioIntroVer4.pdf"]] },
  { id: "states", file: "08-states.html", title: "Auctions out of order", skill: "State transition testing", total: 2, video: "",
    reading: [["ISTQB Glossary: state transition testing", "https://glossary.istqb.org/"]] },
  { id: "techniques", file: "09-techniques.html", title: "Name that technique", skill: "Testing vocabulary", total: 12, video: "",
    reading: [["ISTQB Glossary", "https://glossary.istqb.org/"]] },
  { id: "bug-hunt", file: "10-bug-hunt.html", title: "Bug hunt: first build", skill: "Exploratory testing", total: 12, video: "",
    reading: [["Exploratory testing (Wikipedia)", "https://en.wikipedia.org/wiki/Exploratory_testing"]] },
  { id: "api", file: "11-api.html", title: "Ask the API", skill: "API testing", total: 6, video: "",
    reading: [["HTTP response status codes (MDN)", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status"]] },
  { id: "a11y", file: "12-accessibility.html", title: "Can everyone use it?", skill: "Accessibility testing", total: 6, video: "",
    reading: [["WCAG 2 at a glance (W3C)", "https://www.w3.org/WAI/standards-guidelines/wcag/glance/"], ["Easy checks: a first review of web accessibility (W3C)", "https://www.w3.org/WAI/test-evaluate/easy-checks/"]] },
  { id: "double", file: "13-double-submit.html", title: "Click it twice", skill: "Concurrency and timing", total: 3, video: "",
    reading: [["Idempotent (MDN glossary)", "https://developer.mozilla.org/en-US/docs/Glossary/Idempotent"]] },
  { id: "time", file: "14-time-zones.html", title: "Lost in time zones", skill: "Date and time testing", total: 5, video: "",
    reading: [["Falsehoods programmers believe about time", "https://infiniteundo.com/post/25326999628/falsehoods-programmers-believe-about-time"]] },
  { id: "report", file: "15-bug-report.html", title: "Write it up", skill: "Bug reporting", total: 6, video: "",
    reading: [["How to Report Bugs Effectively (Simon Tatham)", "https://www.chiark.greenend.org.uk/~sgtatham/bugs.html"]] },
  { id: "search", file: "16-search.html", title: "Search that lies", skill: "Search and filter testing", total: 5, video: "",
    reading: [["Unicode normalization and accent folding (MDN: String.normalize)", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize"]] },
  { id: "money", file: "17-money.html", title: "Money doesn't add up", skill: "Calculation testing", total: 5, video: "",
    reading: [["What Every Programmer Should Know About Floating-Point Arithmetic", "https://floating-point-gui.de/"]] },
  { id: "i18n", file: "18-translation.html", title: "Lost in translation", skill: "Localisation testing", total: 5, video: "",
    reading: [["Internationalization techniques (W3C)", "https://www.w3.org/International/techniques/authoring-html"]] },
  { id: "access", file: "19-permissions.html", title: "Who can see this?", skill: "Authorisation testing", total: 4, video: "",
    reading: [["Testing for Insecure Direct Object References (OWASP WSTG)", "https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/05-Authorization_Testing/04-Testing_for_Insecure_Direct_Object_References"]] },
  { id: "upload", file: "20-upload.html", title: "The upload", skill: "File upload testing", total: 5, video: "",
    reading: [["File Upload Cheat Sheet (OWASP)", "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html"]] },
  { id: "questions", file: "21-questions.html", title: "Ask better questions", skill: "Requirements analysis", total: 6, video: "",
    reading: [["Requirements analysis (Wikipedia)", "https://en.wikipedia.org/wiki/Requirements_analysis"]] },
  { id: "risk", file: "22-risk.html", title: "What would you test first?", skill: "Risk-based testing", total: 3, video: "",
    reading: [["Risk-based testing (Wikipedia)", "https://en.wikipedia.org/wiki/Risk-based_testing"]] },
  { id: "flaky", file: "23-flaky.html", title: "Flaky!", skill: "Debugging unstable tests", total: 4, video: "",
    reading: [["Flaky tests at Google and how we mitigate them", "https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html"]] },
  // AI track
  { id: "ai-hallucination", file: "24-hallucination.html", track: "ai", title: "The chatbot that makes things up", skill: "Testing AI: hallucinations", total: 5, video: "",
    reading: [["OWASP Top 10 for LLM Applications", "https://genai.owasp.org/llm-top-10/"]] },
  { id: "ai-injection", file: "25-prompt-injection.html", track: "ai", title: "Ignore previous instructions", skill: "Testing AI: prompt injection", total: 4, video: "",
    reading: [["OWASP Top 10 for LLM Applications", "https://genai.owasp.org/llm-top-10/"], ["Prompt injection explained (Simon Willison)", "https://simonwillison.net/2023/May/2/prompt-injection-explained/"]] },
  { id: "ai-consistency", file: "26-consistency.html", track: "ai", title: "Same question, different answer", skill: "Testing AI: consistency and bias", total: 4, video: "",
    reading: [["NIST AI Risk Management Framework", "https://www.nist.gov/itl/ai-risk-management-framework"]] },
  { id: "ai-test-review", file: "27-ai-test-review.html", track: "ai", title: "The AI-written test", skill: "Reviewing AI-generated code", total: 5, video: "",
    reading: [["Playwright best practices", "https://playwright.dev/docs/best-practices"]] },
  { id: "ai-test-cases", file: "28-ai-test-cases.html", track: "ai", title: "Keep, drop or add", skill: "Reviewing AI-generated test cases", total: 6, video: "",
    reading: [["Forgot Password Cheat Sheet (OWASP)", "https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html"]] },
  { id: "ai-prompt", file: "29-prompt.html", track: "ai", title: "The right prompt", skill: "Prompting for test data", total: 4, video: "",
    reading: [["Prompt engineering overview (Anthropic docs)", "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview"]] },
  { id: "ai-safety", file: "30-safety.html", track: "ai", title: "Too cautious, too careless", skill: "Testing AI: refusals and privacy", total: 5, video: "",
    reading: [["OWASP Top 10 for LLM Applications", "https://genai.owasp.org/llm-top-10/"]] },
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

// ---- i18n ----
// English is written in the pages themselves and is the fallback for everything.
// Translations live in js/i18n/*.js (loaded before this file); each one pushes
// { fr: {...}, de: {...}, es: {...}, pt: {...} } onto window.TC_I18N, keyed by the English text.
const LANGS = { en: "English", fr: "Français", de: "Deutsch", es: "Español", pt: "Português" };
const LANG = (() => {
  const ok = l => !!l && Object.prototype.hasOwnProperty.call(LANGS, l);
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (ok(fromUrl)) { Store.write("lang", fromUrl); return fromUrl; }
  const saved = Store.read("lang", null);
  if (ok(saved)) return saved;
  for (const l of navigator.languages || [navigator.language]) {
    const base = String(l || "").toLowerCase().split("-")[0];
    if (ok(base)) return base;
  }
  return "en";
})();
document.documentElement.lang = LANG;
const DICT = {};
for (const pack of window.TC_I18N || []) Object.assign(DICT, pack[LANG] || {});

// Translates an English string; {0}, {1}… are replaced by the extra arguments.
function T(text, ...args) {
  if (LANG !== "en" && DICT[text] === undefined && window.__tcMissing) window.__tcMissing.add(String(text));
  const out = LANG === "en" ? text : (DICT[text] ?? text);
  return String(out).replace(/\{(\d+)\}/g, (m, i) => (args[i] !== undefined ? args[i] : m));
}

// Translates the static text of a page: every element that holds text directly is looked up by its
// (whitespace-normalised) inner HTML. Mock apps under test are marked data-no-i18n and stay as they are.
function translateDom(root) {
  if (LANG === "en" || !root) return;
  const norm = v => v.replace(/\s+/g, " ").trim();
  const walk = el => {
    if (el.hasAttribute("data-no-i18n") || ["SCRIPT", "STYLE", "TEXTAREA"].includes(el.tagName)) return;
    for (const a of ["placeholder", "title", "aria-label", "alt"]) {
      const v = el.getAttribute(a);
      if (v && DICT[norm(v)] !== undefined) el.setAttribute(a, DICT[norm(v)]);
    }
    if ([...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) {
      const key = norm(el.innerHTML);
      if (DICT[key] !== undefined) el.innerHTML = DICT[key];
      else if (window.__tcMissing && /[A-Za-z]{2}/.test(key)) window.__tcMissing.add(key);
      return;
    }
    [...el.children].forEach(walk);
  };
  walk(root);
}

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
      ? `<li class="found">✓ ${T(c.label)}</li>` : `<li>? ${T("Not found yet")}</li>`).join("")}</ul>
    <p class="hint" style="margin-top:10px"><button class="reset-link" type="button">${T("Reset this challenge")}</button></p>`;
  container.querySelector(".reset-link").onclick = () => {
    Progress.reset(id);
    if (onReset) onReset();
    renderChecks(container, id, typeof checks === "function" ? checks() : checks, onReset);
  };
  return count;
}

function showMsg(el, text, kind) {
  el.className = `msg show ${kind}`;
  el.textContent = T(text);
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

  document.title = T(document.title);
  translateDom(document.querySelector("main"));

  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `<div class="wrap">
      <a class="brand" href="${base}index.html"><span class="brand-mark">TC</span>Testing Challenges</a>
      <nav class="site-nav" aria-label="Main">
        <a href="${base}index.html" ${page === "home" ? 'aria-current="page"' : ""}>${T("Challenges")}</a>
        <a href="${base}about.html" ${page === "about" ? 'aria-current="page"' : ""}>${T("About")}</a>
        <select class="lang-select" aria-label="${T("Language")}">${Object.entries(LANGS).map(([code, name]) =>
          `<option value="${code}" ${code === LANG ? "selected" : ""}>${name}</option>`).join("")}</select>
        <button class="theme-toggle" type="button" aria-label="${T("Toggle dark mode")}">◐ ${T("Theme")}</button>
      </nav></div>`;
    header.querySelector(".lang-select").onchange = e => {
      Store.write("lang", e.target.value);
      const url = new URL(location.href);
      url.searchParams.delete("lang");
      location.href = url.toString();
    };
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
    footer.innerHTML = `<div class="wrap">${T("Practice exercises for testers. Progress is saved only in this browser.")}</div>`;
  }

  // Challenge number and skill above the title.
  const index = CHALLENGES.findIndex(c => c.id === page);
  const eyebrow = document.getElementById("eyebrow");
  if (eyebrow && index >= 0) eyebrow.textContent = `${T("Challenge {0}", index + 1)} · ${T(CHALLENGES[index].skill)}`;

  // Solution video and further reading, unlocked after the first finding so they don't spoil the challenge.
  const pagerEl = document.getElementById("pager");
  if (pagerEl && index >= 0) {
    const c = CHALLENGES[index];
    const box = document.createElement("section");
    box.id = "learn-more";
    pagerEl.before(box);
    const draw = () => {
      const unlocked = Progress.found(c.id).size > 0;
      const video = !c.video ? `<p class="hint">${T("The solution video is being recorded.")}</p>`
        : unlocked ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${c.video}" title="${T("Solution video")}"
            allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`
        : `<p class="hint">${T("Find at least one check to unlock the solution video.")}</p>`;
      const reading = unlocked && c.reading.length
        ? `<h3>${T("Further reading")}</h3><ul>${c.reading.map(([t, u]) => `<li><a href="${u}" rel="noopener" target="_blank">${t}</a></li>`).join("")}</ul>`
        : `<p class="hint">${T("Further reading unlocks after your first finding.")}</p>`;
      const html = `<h2>${T("Solution &amp; further reading")}</h2><div class="card">${video}${reading}</div>`;
      if (box.innerHTML !== html) box.innerHTML = html;
    };
    draw();
    // Findings happen on clicks, submits and key presses; re-check shortly after each.
    for (const type of ["click", "submit", "keydown", "change"]) document.addEventListener(type, () => setTimeout(draw, 80));
  }

  // Previous / next links on challenge pages.
  const pager = pagerEl;
  if (pager) {
    const prev = CHALLENGES[index - 1], next = CHALLENGES[index + 1];
    pager.className = "pager";
    pager.innerHTML = `
      <span>${prev ? `<a href="${prev.file}">← ${T(prev.title)}</a>` : `<a href="../index.html">← ${T("All challenges")}</a>`}</span>
      <span>${next ? `<a href="${next.file}">${T(next.title)} →</a>` : `<a href="../index.html">${T("All challenges")} →</a>`}</span>`;
  }
})();
