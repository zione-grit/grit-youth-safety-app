# Content, safeguarding and moderation team

BRANCH: content

**Responsible for:** threat guidance, referral pathways, peer support language and the moderation model for the Social Space.

**Sprint 1:** first draft of two content sections, and the main flow with UX.

| Folder | What goes in it | Format |
|---|---|---|
| `topics/` | One topic per file: what's true, myths, what you can do, where to get help. Used by Fact-Check and as threat guidance. | Markdown |
| `dictionary/` | Slang and words from South African languages | JSON |
| `trusted-sources/` | The only websites the app and AI may point to | JSON |
| `help-and-referrals/` | Help numbers and the Talk to someone pathway | JSON and Markdown |
| `moderation/` | The Social Space moderation model and word lists | Markdown and JSON |
| `peer-support/` | How we reply to each other; What Has Worked prompts | Markdown and JSON |
| `control-centre/` | Steps for each app's safety settings | JSON |
| `app-messages/` | Help notes, fixed replies, panic sheet words | JSON |
| `sample-posts/` | Made-up posts for testing and presenting | JSON |
| `ai-tests/` | Tests that mark the AI's answers | JSON |

Rules:
- Everything is made up or comes from a trusted source, written in our own words.
- An adult checks every fact and every phone number before it goes live.
- Plain words, no blame, no graphic detail.
- Save files as UTF-8. Check JSON before saving (one missing comma breaks a screen).
