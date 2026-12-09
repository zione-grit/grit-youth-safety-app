// ================================================================
// TEAM: Front-end            BRANCH: frontend
// SCREEN: Social Space
// ================================================================
// What the young people asked for: a community where young people post and talk
// under pseudonyms, with no location or identifying details. Moderation is
// co-created with the young people, with an adult involved.
//
// HERE YOU WILL WRITE:
// 1. The feed: published posts only (sample posts from content/sample-posts/).
// 2. Writing a post as their pseudonym.
// 3. Before a post shows: send it to POST /api/moderate (Back-end). Then:
//    - "published": show it
//    - "sent_back": show the message, keep the text so they can fix it
//    - "held_for_peer": not shown yet, show the message
//    - "with_adult": not shown; show kind words, help numbers and Talk to someone AT ONCE
// 4. Like, and Report (a reported post is hidden until someone checks it).
// 5. The moderators' view: held and urgent posts.
// ================================================================

var screens = window.screens || (window.screens = {});

screens["social-space"] = async function (el, app) {
  el.innerHTML = `
    <h1>${esc(app.text.socialSpace?.title || "Social Space")}</h1>
  `;
};
