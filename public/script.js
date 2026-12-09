// ================================================================
// TEAM: Front-end            BRANCH: frontend
// ================================================================
// Starts the app and moves between screens.
//
// How it works now:
// - Loads the words (ui-text.json) and the content files (from /content/...).
// - Each screen file in screens/ adds itself to `screens`, for example screens.home.
// - The address after # decides the screen: #home, #fact-check, #control-centre…
//
// HERE YOU WILL WRITE:
// 1. The menu (tabs): one button per screen, in the order the young people want.
// 2. Saving the young person's choices ON THE PHONE ONLY (localStorage): pseudonym,
//    Control Centre ticks, posts in the prototype. Nothing personal leaves the phone.
//    Ask the Back-end team what their data decisions say (docs/data-architecture.md).
// 3. A "Reset data" button, so each test session starts clean.
// ================================================================

const app = {
  text: {},      // words from ui-text.json (UX team)
  content: {},   // content files (Content team)
  state: JSON.parse(localStorage.getItem("app-state") || "{}"), // saved on this phone only
  save() { localStorage.setItem("app-state", JSON.stringify(this.state)); },
};

// Load a JSON file, or return a fallback if it's missing or has a mistake.
async function loadJson(url, fallback = {}) {
  try { return await (await fetch(url)).json(); } catch { console.warn("Could not load", url); return fallback; }
}

// Make text safe to put on the page (never put user text in the page without this).
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

const MENU = [
  // HERE YOU WILL WRITE: the screens in the menu, in the young people's order.
  ["home", "Home"],
  ["control-centre", "Control"],
  ["fact-check", "Fact-Check"],
  ["social-space", "Space"],
  ["what-has-worked", "Worked"],
];

async function show() {
  const name = location.hash.slice(1) || "home";
  const el = document.getElementById("screen");
  const draw = screens[name] || screens.home;
  await draw(el, app);
  document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.go === name));
}

async function start() {
  app.text = await loadJson("ui-text.json");
  app.content.helpNumbers = await loadJson("/content/help-and-referrals/help-numbers.json", { numbers: [] });
  app.content.appMessages = await loadJson("/content/app-messages/app-messages.json");
  // HERE YOU WILL WRITE: load the other content files each screen needs (or load them inside the screen).

  document.getElementById("appName").textContent = app.text.appName || "App name";
  document.getElementById("tabs").innerHTML = MENU.map(([go, label]) => `<button data-go="${go}">${esc(app.text.menu?.[go] || label)}</button>`).join("");
  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) location.hash = go.dataset.go;
  });
  window.addEventListener("hashchange", show);
  setUpPanic(app);
  show();
}

start();
