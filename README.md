# GRIT youth-controlled safety app (hackathon prototype)

Built at the GRIT Youth-Led Hackathon, 9 to 11 December 2026, UniPOD Johannesburg, with the young researchers as lead consultants. The young people hold the brief. They decide whether a feature reflects what they found.

## How this repo works

Every file already exists, with notes at the top saying **which team edits it** and **"HERE YOU WILL WRITE"** what goes in it. Teams fill the files in. Nobody has to create the structure.

| Team | Branch | Files you edit |
|---|---|---|
| UX/UI | `ux` | `public/styles.css`, `public/ui-text.json`, `ux/` |
| Front-end | `frontend` | `public/index.html`, `public/script.js`, `public/screens/*.js` |
| Back-end and Safety | `backend` | `server/*.js`, `server/system-prompt.md`, `package.json`, `docs/data-architecture.md`, `docs/platform-access.md`, `docs/privacy-and-popia.md`, `docs/api.md` |
| Content, safeguarding and moderation | `content` | everything in `content/` |
| Merging team | `main` | merges the branches; `docs/decisions.md`, `docs/scope.md` |

**Edit only your team's files.** Then merging is easy, because two teams never change the same file.

## Editing online

- **One file:** open it on GitHub on your team's branch → pencil icon → edit → **Commit changes** (to your branch).
- **Many files at once:** on the repo page press the **.** key. This opens an editor in the browser (github.dev). Check that your branch shows bottom left, then commit from the Source Control icon on the left.
- **Running the app** needs a laptop (`npm start`) or the live link. See below.

## Running it (laptop)

```
npm start
```

Then open http://localhost:3000. No packages to install. You need Node.js 20 or newer. On Windows PowerShell, use `npm.cmd start`.

## How the parts connect

```
public/index.html      the page shell (Front-end)
public/script.js       starts the app, moves between screens (Front-end)
public/screens/*.js    one file per feature (Front-end)
public/styles.css      the look (UX/UI)
public/ui-text.json    every word on screen (UX/UI)
content/...            guidance, help numbers, moderation rules, topics (Content)
server/server.js       serves the app and the content, and answers /api/... (Back-end)
server/factcheck.js    the AI (Back-end)
server/moderation.js   checks Social Space and What Has Worked posts (Back-end, using Content's rules)
```

## The features (from the young people's concept brief)

Control Centre · Fact-Check · Panic Button · Social Space · What Has Worked · Talk to someone. **Second Thought is under ethical review and is not built.** More in `docs/features.md`.

## Rules for everyone

1. **Test data only.** No real names, photos, voices, numbers, schools, chats or stories. See `SAFEGUARDING.md`.
2. **No keys in this repo.** Keys go in the hosting settings or a local `.env` file.
3. Record decisions and trade-offs in `docs/decisions.md`.

## Merge times

Day 1 at the 14:50 regroup, and Day 2 in Sprint 4 (13:15 to 14:50). **Freeze at 14:00 on Day 2**: fixes only after that.
