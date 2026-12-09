# Back-end and Safety team

**Responsible for:** data handling, anonymity and ethical architecture, including what the app can and cannot access inside other platforms. Also the AI (Fact-Check).

**Sprint 1:** data architecture decisions written down (`data-architecture.md`).

| File or folder | What it's for |
|---|---|
| `data-architecture.md` | What the app stores, where, how long, who sees it (Sprint 1) |
| `platform-access.md` | What an outside app can and can't do inside Instagram, TikTok, Facebook, WhatsApp |
| `privacy-and-popia.md` | Privacy checklist |
| `api.md` | What the server offers the front-end, and in what shape |
| `server/` | Server code |
| `ai/` | The AI part: system prompt, how it uses the Content team's files, tests |

Keys: only in the hosting settings and a local `.env`. Set a spending limit on the AI account before the key is shared.
