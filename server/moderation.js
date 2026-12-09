// ================================================================
// TEAM: Back-end and Safety      BRANCH: backend
// (the rules and words come from the Content team: content/moderation/)
// ================================================================
// Checks every Social Space and What Has Worked post before anyone sees it.
// It runs on the server, so nobody can skip it from their phone.
//
// HERE YOU WILL WRITE, in THIS ORDER (danger first, so a post showing harm always gets help):
// 1. Danger phrases (content/moderation/moderation-rules.json → danger.phrases)
//    → { status: "with_adult", message: messages.danger }
// 2. Personal details (personalInfo.patterns: phone numbers, emails, @handles, schools)
//    → { status: "sent_back", message: messages.personalInfo }
// 3. Unkind words (unkind.phrases) → { status: "held_for_peer", message: messages.unkind }
// 4. Nothing found → { status: "published", message: messages.published }
// Match whole words, not case-sensitive. A person always makes the final decision:
// this check only sorts posts. It never bans anyone.
// ================================================================

import fs from "node:fs/promises";

export async function moderate(text) {
  let rules = {};
  try { rules = JSON.parse(await fs.readFile(new URL("../content/moderation/moderation-rules.json", import.meta.url), "utf8")); } catch { /* no rules yet */ }
  // HERE YOU WILL WRITE: the four checks above. This placeholder publishes everything.
  return { status: "published", message: rules.messages?.published || "Posted." };
}
