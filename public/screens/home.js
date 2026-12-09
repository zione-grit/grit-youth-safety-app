// ================================================================
// TEAM: Front-end            BRANCH: frontend
// SCREEN: Home
// ================================================================
// The first thing a young person sees.
//
// HERE YOU WILL WRITE:
// 1. A short welcome in the young people's words (from ui-text.json).
// 2. Big buttons to each feature.
// 3. A pseudonym (made-up name) the young person chooses. Never a real name.
// 4. "Reset data", so each test session starts clean.
//
// Ask UX: the wireframe for this screen (ux/wireframes/).
// ================================================================

var screens = window.screens || (window.screens = {});

screens.home = async function (el, app) {
  const t = app.text.home || {};
  el.innerHTML = `
    <h1>${esc(t.title || "Home")}</h1>
    <p>${esc(t.intro || "")}</p>
  `;
};
