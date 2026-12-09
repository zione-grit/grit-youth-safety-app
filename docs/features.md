# Features: what the young people asked for, and what we build

From the concept brief. The young people decide what goes into the prototype (`docs/scope.md`).

| Feature | What it does | From the research | Teams involved |
|---|---|---|---|
| Control Centre | Manage Facebook, Instagram, TikTok and others in one place: comments off, choose content, choose the age group whose content they see, limit or block apps. No adult can change the settings. | 54.3% want better privacy tools; rules they negotiate, not monitoring | UX, Front-end, Back-end (platform access), Content (steps per app) |
| Fact-Check | Tap a post in another app; AI checks its claims and gives a short plain answer with sources. | False information is a safety problem they have seen | Back-end (AI), Content (topics, sources, tests), Front-end, UX |
| Panic Button | The GRIT panic button on every screen. Young people decide how it looks, including discreet. | Builds on the existing GRIT App | UX, Front-end, Back-end (link to GRIT's service) |
| Social Space | Pseudonyms, no location or identifying details. Moderation co-created, with an adult involved. | Friends first; peers already do safeguarding | Content (moderation model), Back-end, Front-end, UX |
| What Has Worked | Peer advice on what helped, searchable. Danger posts go straight to a trained adult. | Advice from peers feels more useful | Content, Front-end, Back-end |
| Talk to someone | Referral to a social worker or partner organisation, from What Has Worked and the menu. The young people decide if it goes in. | Safeguarding extension | Content (referral pathways), UX |
| Second Thought | Under ethical review. **Not built.** | | |

## Hard limits to explain early (feasibility)

- An outside app **can't change settings inside** Instagram, TikTok, Facebook or WhatsApp. It can guide the young person to each setting and open the right app. See `backend/platform-access.md`.
- "Choose the age group whose content I see" isn't offered by these platforms. Closest options: Teen Accounts, Restricted Mode, sensitive content controls, private accounts.
- "Tap a post in another app" means **sharing** the post to our app (share sheet), or a screenshot.
