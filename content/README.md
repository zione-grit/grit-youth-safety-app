# Content, safeguarding and moderation team

Branch: `content`. **Responsible for:** threat guidance, referral pathways, peer support language and the moderation model for the Social Space.

| Folder | What goes in it | Format |
|---|---|---|
| `topics/` | One topic per file: what's true, myths, signs, what you can do, where to get help. Used as guidance and by Fact-Check. | Markdown |
| `dictionary/` | Slang and words from South African languages | JSON |
| `trusted-sources/` | The only websites the app and AI may point to | JSON |
| `help-and-referrals/` | Help numbers and the Talk to someone route | JSON, Markdown |
| `moderation/` | The moderation model, word lists and messages | Markdown, JSON |
| `peer-support/` | How we reply to each other; What Has Worked tags and prompts | Markdown, JSON |
| `control-centre/` | Steps to each app's safety settings | JSON |
| `app-messages/` | Help notes, fixed replies, panic sheet words | JSON |
| `sample-posts/` | Made-up posts for testing and presenting | JSON |
| `ai-tests/` | Tests that mark Fact-Check's answers (never sent to the AI) | JSON |

**Sprint 1:** first draft of two content sections, and the main flow with UX.

Rules:
- Everything is made up, or comes from a trusted source in our own words.
- An adult checks every fact and every phone number before it goes live.
- Plain words, no blame, no graphic detail.
- Save as UTF-8. Check JSON before saving: one missing comma breaks a screen.
