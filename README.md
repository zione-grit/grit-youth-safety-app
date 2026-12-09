# GRIT youth-controlled safety app

Hackathon prototype, GRIT Youth-Led Hackathon, 9 to 11 December 2026, UniPOD Johannesburg.

One branch: `main`. Each team works in its own folder. The file names are fixed, so everyone knows what to call.

## Repository structure

```
grit-youth-safety-app/
├── README.md
├── CONTRIBUTING.md                  How to edit and upload
├── SAFEGUARDING.md                  Data and conduct rules
├── package.json                     Start command: npm start
├── render.yaml                      Hosting settings (Render)
├── .env.example                     Names of the secret settings
│
├── frontend/                        FRONT-END
│   ├── index.html                   The page: top bar, panic button, menu
│   ├── script.js                    Starts the app, moves between screens
│   └── screens/
│       ├── home.js
│       ├── control-centre.js
│       ├── fact-check.js
│       ├── social-space.js
│       ├── what-has-worked.js
│       ├── talk-to-someone.js
│       └── panic.js                 Panic button and quick exit
│
├── ux/                              UX/UI
│   ├── styles.css                   The look of the app
│   ├── ui-text.json                 Every word on every screen
│   ├── design-principles.md
│   └── accessibility.md
│
├── backend/                         BACK-END AND SAFETY
│   ├── server.js                    Serves the app, answers its requests
│   ├── api.js                       The AI call (ready, don't change)
│   ├── factcheck.js                 Fact-Check: builds the question, uses api.js
│   ├── moderation.js                Checks posts before they show
│   ├── limits.js                    Limits on AI use
│   └── system-prompt.md             The AI's instructions
│
├── content/                         CONTENT, SAFEGUARDING AND MODERATION
│   ├── topics/                      One .md file per topic
│   ├── dictionary/dictionary.json
│   ├── trusted-sources/trusted-sources.json
│   ├── help-and-referrals/help-numbers.json, talk-to-someone.md
│   ├── moderation/moderation-model.md, moderation-rules.json
│   ├── peer-support/peer-support-language.md, what-has-worked.json
│   ├── control-centre/control-guide.json
│   ├── app-messages/app-messages.json
│   ├── sample-posts/sample-posts.json
│   └── ai-tests/tests.json
│
└── docs/                            Planning: features, scope, decisions, sprints,
                                     data architecture, platform access, privacy
```

## How the app fits together

```mermaid
flowchart LR
    P["Phone"] --> F["frontend/<br/>index.html · script.js · screens/"]
    U["ux/<br/>styles.css · ui-text.json"] -.-> F
    C["content/"] -.-> F
    F --> S["backend/server.js"]
    S --> FC["factcheck.js"] --> A["api.js"] --> AI["AI"]
    S --> M["moderation.js"]
    C -.-> FC
    C -.-> M
```

## Using the AI (backend/api.js)

```js
import { askAI, transcribe } from "./api.js";

const r = await askAI({ instructions, text, imageDataUrl, json: true });
// r.ok true  → r.text is the answer
// r.ok false → r.error ("no-key", "timeout", "network"...): show a fixed reply

const v = await transcribe(base64Audio, "audio/ogg"); // voice note → v.text
```

The key is never in this repo. It goes in the hosting settings, or in a `.env` file on the laptop that runs the app (copy `.env.example`).

## Rules

1. Work in your team's folder. Need something in another folder? Ask that team.
2. Test data only. No real names, photos, voices, numbers, schools or stories.
3. No keys or passwords in the repo.
