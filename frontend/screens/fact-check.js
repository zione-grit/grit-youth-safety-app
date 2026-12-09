/*
================================================================
Fact-Check screen
Owner: Front-end (branch: frontend)
Also needs: Back-end (the check itself, see backend/api.md), Content (sample posts), UX
================================================================

What the young people asked for:
Tap a post in another app, and AI checks its claims, returning a short
plain-language answer with sources.

What's possible:
The young person shares, pastes or screenshots the post. The app never reads
their feed or messages.

What goes here:
1. A box to paste a post (and, if time allows, add a screenshot or voice note).
2. Sample posts to try (content/sample-posts/sample-posts.json).
3. Send the post to the server and wait for the answer.
4. Show the answer in parts: summary, what's accurate, what's misleading,
   not sure, sources (links), help note.
5. Under every answer: "Checked by AI. AI can be wrong."
6. If the server can't be reached: a kind message, never a broken screen.
================================================================
*/
