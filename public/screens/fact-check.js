// ================================================================
// TEAM: Front-end            BRANCH: frontend
// SCREEN: Fact-Check
// ================================================================
// What the young people asked for: tap a post in another app, and AI checks its
// claims, with a short plain answer and sources.
//
// What's possible: the young person shares, pastes or screenshots the post.
// We never read their feed or messages.
//
// HERE YOU WILL WRITE:
// 1. A box to paste a post, and a button to add a screenshot, voice note or video.
// 2. Sample posts to try (content/sample-posts/sample-posts.json).
// 3. Send it to the server: POST /api/factcheck (the shape is in docs/api.md).
// 4. Show the answer in parts: summary, what's accurate, what's misleading,
//    not sure, sources (links), help note.
// 5. Under every answer: "Checked by AI. AI can be wrong."
// 6. If the server is down: a kind message, never a broken screen.
// ================================================================

var screens = window.screens || (window.screens = {});

screens["fact-check"] = async function (el, app) {
  el.innerHTML = `
    <h1>${esc(app.text.factCheck?.title || "Fact-Check")}</h1>
    <textarea id="post" rows="4" placeholder="Paste a made-up post"></textarea>
    <button id="check">Check</button>
    <div id="answer"></div>
  `;
  document.getElementById("check").onclick = async () => {
    const text = document.getElementById("post").value;
    const r = await fetch("/api/factcheck", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) })
      .then((x) => x.json()).catch(() => ({ summary: "Could not check right now." }));
    document.getElementById("answer").innerHTML = r.summary ? `<p><b>${esc(r.summary)}</b></p>` : "";
  };
};
