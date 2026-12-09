// ================================================================
// TEAM: Front-end            BRANCH: frontend
// SCREEN: Talk to someone
// ================================================================
// GRIT's proposed referral route to a social worker or partner organisation, from
// What Has Worked and the menu. Whether it goes into the prototype is the young
// people's decision.
//
// HERE YOU WILL WRITE:
// 1. "Only if you want to. You can stop any time."
// 2. The choices: chat to a trained adult, call a help line,
//    "Not now".
// 3. Help numbers from content/help-and-referrals/help-numbers.json (already loaded:
//    app.content.helpNumbers). Tapping a number on a phone calls it (tel: links).
// ================================================================

var screens = window.screens || (window.screens = {});

screens["talk-to-someone"] = async function (el, app) {
  const numbers = app.content.helpNumbers?.numbers || [];
  el.innerHTML = `
    <h1>${esc(app.text.talkToSomeone?.title || "Talk to someone")}</h1>
    <ul>${numbers.map((n) => `<li><a href="tel:${esc(n.number.replace(/\s/g, ""))}">${esc(n.name)}: ${esc(n.number)}</a> (${esc(n.when)})</li>`).join("")}</ul>
  `;
};
