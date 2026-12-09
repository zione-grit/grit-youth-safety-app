# Data architecture (Sprint 1 decisions)

TEAM: Back-end and Safety (BRANCH: backend). Sprint 1 milestone.

Answer each question in plain words. Data minimisation first: if we don't need it, we don't collect it.

| Data | Do we need it? | Where is it kept? | For how long? | Who can see it? | Does it leave the phone? |
|---|---|---|---|---|---|
| Pseudonym | | | | | |
| Control Centre choices | | | | | |
| Posts in Social Space | | | | | |
| Posts in What Has Worked | | | | | |
| Posts flagged as danger | | | | | |
| Fact-Check posts | | | | | |
| Panic button alert | | | | | |
| Talk to someone requests | | | | | |
| Age | | | | | |
| Location | Suggested: no | | | | |
| Real name, phone, school | Suggested: no | | | | |

## Suggested starting decisions (to discuss)

- Prototype: data saved only on the phone (browser storage). No accounts, no database. Nothing personal leaves the phone.
- Fact-Check: only the post the young person chooses goes to the AI, and the AI provider is told not to store it.
- Danger posts: in the prototype they go to a "trained adult" screen. In a real version they need a real route to GRIT.
- Anonymity: a pseudonym only. No location, no contacts, no photos of the person.

## Real version needs (write down, don't build now)

- Where data is hosted, and POPIA compliance (children's data needs extra care)
- Consent from young people and parents or guardians
- Deleting data on request; end dates for data
- Protection against adults joining a space for young people
