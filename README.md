# GRIT youth-controlled safety app

Hackathon prototype, GRIT Youth-Led Hackathon, 9 to 11 December 2026, UniPOD Johannesburg. The young researchers are the lead consultants: they hold the brief and decide whether a feature reflects what they found.

The files are already in place. Each one says **who works on it** and **what goes in it**. Teams fill them in on their own branch.

---

## 1. Repository structure

```
grit-youth-safety-app/
│
├── README.md                 This page: structure, app diagram, who does what
├── CONTRIBUTING.md           How to edit, commit and merge
├── SAFEGUARDING.md           Data and conduct rules (GRIT's brief)
├── package.json              Project settings and the start command        Back-end
├── render.yaml               Settings for putting the app online (Render)   Back-end
├── .env.example              Names of the secret settings (no values)       Back-end
├── .gitignore                Files Git must never upload                    Back-end
│
├── frontend/                 FRONT-END TEAM: what the user sees and touches
│   ├── index.html            The page shell: top bar, panic button, menu
│   ├── script.js             Starts the app, moves between screens
│   ├── screens.md            Which screens exist and their status
│   └── screens/
│       ├── home.js
│       ├── control-centre.js
│       ├── fact-check.js
│       ├── social-space.js
│       ├── what-has-worked.js
│       ├── talk-to-someone.js
│       └── panic.js          Panic button and quick exit
│
├── ux/                       UX/UI TEAM: flows, language, look, accessibility
│   ├── styles.css            The look of the whole app
│   ├── ui-text.json          Every word on every screen
│   ├── design-principles.md  The young people's non-negotiables
│   ├── accessibility.md      Checklist every screen must pass
│   ├── user-flows/           One file per flow
│   ├── wireframes/           Sketches and Figma exports
│   └── testing/              Notes from testing with the young people
│
├── backend/                  BACK-END AND SAFETY TEAM: data, privacy, AI, server
│   ├── server.js             Serves the app and answers its requests
│   ├── factcheck.js          The AI part of Fact-Check
│   ├── moderation.js         Checks posts before anyone sees them
│   ├── limits.js             Limits so the AI bill can't run away
│   ├── system-prompt.md      Instructions the AI gets with every check
│   ├── api.md                What the server offers the front-end
│   ├── data-architecture.md  What we store, where, how long, who sees it
│   ├── platform-access.md    What we can and can't do inside other apps
│   └── privacy-and-popia.md  Privacy checklist
│
├── content/                  CONTENT, SAFEGUARDING AND MODERATION TEAM
│   ├── topics/               Guidance per harm (also read by Fact-Check)
│   ├── dictionary/           Slang and South African languages
│   ├── trusted-sources/      The only links the app may show
│   ├── help-and-referrals/   Help numbers and the Talk to someone route
│   ├── moderation/           Moderation model and word lists
│   ├── peer-support/         How we reply to each other; What Has Worked
│   ├── control-centre/       Safety settings steps for each app
│   ├── app-messages/         Help notes, fixed replies, panic sheet words
│   ├── sample-posts/         Made-up posts for testing and presenting
│   └── ai-tests/             Tests that mark Fact-Check's answers
│
└── docs/                     EVERYONE (merging team keeps it up to date)
    ├── features.md           The features and the research behind them
    ├── scope.md              What goes into the prototype (with the young people)
    ├── decisions.md          Decisions and trade-offs
    ├── sprint-plan.md        What each team aims for in each sprint
    └── regroup-updates.md    Three-minute updates and feedback
```

---

## 2. How the app fits together

```mermaid
flowchart LR
    P["Young person's phone"] --> F["Front-end<br/>index.html · script.js · screens/"]
    U["UX/UI<br/>styles.css · ui-text.json"] -. look and words .-> F
    C["Content<br/>topics · help numbers · rules · steps"] -. read by .-> F
    F -- "Fact-Check, post checks" --> B["Back-end<br/>server.js"]
    B --> FC["factcheck.js"] --> AI["AI provider<br/>(key in hosting settings)"]
    B --> M["moderation.js"]
    C -. topics, dictionary, sources .-> FC
    C -. word lists .-> M
```

| Part | What it does | Team |
|---|---|---|
| **Front-end** | The screens: Home, Control Centre, Fact-Check, Social Space, What Has Worked, Talk to someone, and the panic button on every screen | Front-end |
| **Look and words** | Colours, sizes, the panic button's look, and every word on screen, kept in one place so the young people can change words without touching code | UX/UI |
| **Content** | Guidance, help numbers, moderation word lists, Control Centre steps, sample posts, AI tests | Content |
| **Server** | Sends the app to the phone, and answers its requests: check this post, check this message before posting | Back-end |
| **Fact-Check AI** | Sends the post the young person chooses to the AI, with our topics and trusted sources, and returns a short plain answer | Back-end |
| **Moderation** | Checks each Social Space and What Has Worked post: danger first, then personal details, then unkind words. A person always decides. | Back-end, with Content's rules |

**What the app never does:** read private messages, collect real names, locations or schools, or keep the AI key anywhere but the hosting settings. Second Thought is under ethical review and is not built.

---

## 3. Teams, branches and files

```mermaid
flowchart LR
    ux["branch: ux"] --> PR["Pull request<br/>(merging team checks)"]
    fe["branch: frontend"] --> PR
    be["branch: backend"] --> PR
    co["branch: content"] --> PR
    PR --> main["main<br/>the joined-up app"]
```

| Team | Branch | Folder | Responsible for (GRIT's brief) |
|---|---|---|---|
| UX/UI | `ux` | `ux/` | User flows, language, visual design, accessibility |
| Front-end | `frontend` | `frontend/` | The interface, navigation, moving through the app |
| Back-end and Safety | `backend` | `backend/` + root settings files | Data handling, anonymity, ethical architecture, what the app can access in other platforms, AI |
| Content, safeguarding and moderation | `content` | `content/` | Threat guidance, referral pathways, peer support language, moderation model |
| Merging team | `main` | `docs/` | Joining the branches, decisions log, scope |

**Files more than one team works on.** The file's owner edits it; the others send what they need through the owner:

| File | Owner | Also needs |
|---|---|---|
| `frontend/index.html` | Front-end | UX (layout, panic button look) |
| `ux/styles.css` | UX/UI | Front-end (class names used in the screens) |
| `ux/ui-text.json` | UX/UI | Content (help and safety wording), the young people (every word) |
| `backend/api.md` | Back-end | Front-end (agree the shape before building) |
| `backend/moderation.js` | Back-end | Content (rules and messages in `content/moderation/`) |
| `backend/system-prompt.md` | Back-end | Content and the young people (tone, topics) |
| `content/app-messages/` | Content | UX (tone), Front-end (where each message shows) |
| `docs/scope.md`, `docs/decisions.md` | Merging team | Every team lead, with the young people |

---

## 4. Merge times

- Day 1, 14:50 regroup: each team's branch is merged into `main`.
- Day 2, Sprint 4 (13:15 to 14:50): final joining. **Freeze at 14:00**: fixes only after that.

## 5. Rules

1. **Test data only.** No real names, photos, voices, numbers, schools, chats or stories. See `SAFEGUARDING.md`.
2. **No keys in this repo.** Keys go in the hosting settings, or a local `.env` file that is never uploaded.
3. Edit your own team's files. Record decisions in `docs/decisions.md`.
