// ================================================================
// TEAM: Front-end            BRANCH: frontend
// SCREEN: Control Centre
// ================================================================
// What the young people asked for: one place to manage Facebook, Instagram,
// TikTok and other apps: turn off comments, choose content, choose the age group
// whose content they see, limit or block apps. No adult can change the settings.
//
// What's possible (see docs/platform-access.md): our app CAN'T switch settings
// inside other apps. It shows the exact path to each setting, and the young person
// switches it. "Choose the age group" isn't offered by the platforms.
//
// HERE YOU WILL WRITE:
// 1. Goals to choose from, for example "Stop strangers reaching me".
// 2. A checklist per app, from content/control-centre/control-guide.json:
//    each step shows why it helps, the exact path, and a "Done" tick.
// 3. Progress ("7 of 26 steps done"), saved on the phone only.
// 4. Phone limits and quiet hours (a design only: real limits need Apple or Google permission).
// ================================================================

var screens = window.screens || (window.screens = {});

screens["control-centre"] = async function (el, app) {
  const guide = await loadJson("/content/control-centre/control-guide.json", { goals: [], apps: {} });
  el.innerHTML = `
    <h1>${esc(app.text.controlCentre?.title || "Control Centre")}</h1>
  `;
};
