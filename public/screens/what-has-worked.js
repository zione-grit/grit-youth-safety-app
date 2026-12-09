// ================================================================
// TEAM: Front-end            BRANCH: frontend
// SCREEN: What Has Worked
// ================================================================
// What the young people asked for: peer advice on what helped after online harm,
// searchable by others. A post showing someone is in danger goes straight to a
// trained adult.
//
// HERE YOU WILL WRITE:
// 1. Posts, with tags to filter by (content/peer-support/what-has-worked.json).
// 2. Search.
// 3. Sharing what helped, with the prompts from the Content team.
// 4. Every post goes through POST /api/moderate first, same as the Social Space.
// 5. "Talk to someone" under the posts (if the young people want it).
// ================================================================

var screens = window.screens || (window.screens = {});

screens["what-has-worked"] = async function (el, app) {
  el.innerHTML = `
    <h1>${esc(app.text.whatHasWorked?.title || "What Has Worked")}</h1>
  `;
};
