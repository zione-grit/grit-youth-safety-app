# Back-end and Safety team

Branch: `backend`. **Responsible for:** data handling, anonymity and ethical architecture, including what the app can and cannot access inside other platforms. Also the AI for Fact-Check, and the settings files at the top of the repo (`package.json`, `render.yaml`, `.env.example`, `.gitignore`).

| File | What goes in it |
|---|---|
| `server.js` | Serves the app and answers its requests |
| `factcheck.js` | The AI part of Fact-Check |
| `moderation.js` | Checks posts before anyone sees them |
| `limits.js` | Limits on AI use |
| `system-prompt.md` | Instructions the AI gets with every check |
| `api.md` | What the server offers the front-end |
| `data-architecture.md` | **Sprint 1:** what we store, where, how long, who sees it |
| `platform-access.md` | What we can and can't do inside other apps |
| `privacy-and-popia.md` | Privacy checklist |

Keys only in the hosting settings and a local `.env`. Set a spending limit on the AI account before the key is shared.
