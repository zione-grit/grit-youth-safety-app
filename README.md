# GRIT youth-controlled safety app (hackathon prototype)

Built at the GRIT Youth-Led Hackathon, 9 to 11 December 2026, UniPOD Johannesburg, with the young researchers of the Johannesburg cohort as lead consultants.

The young people hold the brief. They decide whether a feature reflects what they found. The teams build, advise on what is feasible and explain the trade-offs.

## The features (from the young people's concept brief)

| Feature | In one line |
|---|---|
| Control Centre | One place to manage Facebook, Instagram, TikTok and other apps. Only the young person can change it. |
| Fact-Check | Check a post and get a short, plain answer with sources. |
| Panic Button | The GRIT panic button, on every screen. Young people decide how it looks. |
| Social Space | A community with pseudonyms, no location, no identifying details. Moderation co-created with the young people. |
| What Has Worked | Peer advice on what helped after online harm. A post showing danger goes straight to a trained adult. |
| Talk to someone | A route to a social worker or partner organisation, if the young people choose it. |
| Second Thought | **Under ethical review. Not built at this hackathon.** |

More: `docs/features.md`.

## The four teams and their branches

| Team | Branch | Folder | Responsible for |
|---|---|---|---|
| UX/UI | `ux` | `ux/` | User flows, language, visual design, accessibility |
| Front-end | `frontend` | `frontend/` | The screens, navigation, moving through the app |
| Back-end and Safety | `backend` | `backend/` | Data handling, anonymity, ethical architecture, AI, what the app can and can't access in other platforms |
| Content, safeguarding and moderation | `content` | `content/` | Threat guidance, referral pathways, peer support language, the Social Space moderation model |

`main` is the joined-up app. Only the integration lead merges into `main`.

## Rules for everyone

1. **Test data only.** No real names, photos, voices, phone numbers, schools, chats or stories. Ever. See `SAFEGUARDING.md`.
2. **No keys or passwords in this repo.** Keys go in hosting settings or a local `.env` file (never uploaded).
3. Work on your team's branch, in your team's folder. See `CONTRIBUTING.md`.
4. Record decisions and trade-offs in `docs/decisions.md`, so the build can continue after the hackathon.

## Merge times

- Day 1, 14:50 regroup: each team's work is merged into `main`.
- Day 2, Sprint 4 (13:15 to 14:50): final integration. **Freeze at 14:00**: fixes only after that.
