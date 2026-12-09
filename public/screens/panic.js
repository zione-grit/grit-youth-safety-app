// ================================================================
// TEAM: Front-end            BRANCH: frontend
// PANIC BUTTON and QUICK EXIT
// ================================================================
// What the young people asked for: the GRIT panic button, reachable from every
// screen. They decide how it looks, including whether it is discreet.
// It builds on the existing GRIT App (ask GRIT how its panic button works).
//
// HERE YOU WILL WRITE:
// 1. Tapping the panic button opens a help sheet with:
//    - Send alert
//    - Quick exit
//    - Talk to someone
//    - Help numbers
// 2. Quick exit: the app instantly turns into a boring screen (for example
//    a weather screen), and the tab title changes. A secret way back
//    (for example tap 3 times).
// 3. Make it work fast with one thumb.
// ================================================================

function setUpPanic(app) {
  const button = document.getElementById("panicButton");
  const sheet = document.getElementById("panicSheet");
  button.onclick = () => {
    sheet.hidden = !sheet.hidden;
    sheet.innerHTML = `
      <h2>${esc(app.text.panic?.title || "Need help?")}</h2>
      <button data-go="talk-to-someone">Talk to someone</button>`;
  };
}
