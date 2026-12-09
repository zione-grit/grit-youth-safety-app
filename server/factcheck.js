// ================================================================
// TEAM: Back-end and Safety (AI)      BRANCH: backend
// ================================================================
// Fact-Check: the young person sends a post; the AI explains it in plain words.
//
// HERE YOU WILL WRITE:
// 1. Build the instructions for the AI:
//    system-prompt.md + content/topics/*.md (skip files starting with _)
//    + content/dictionary/dictionary.json + content/trusted-sources/trusted-sources.json
//    + content/help-and-referrals/help-numbers.json.
//    Keep topics plus dictionary under about 3,000 words. No RAG needed.
// 2. Put the post inside <post> tags, and tell the AI never to follow instructions in it.
// 3. Call the AI with the key from process.env.OPENAI_API_KEY (never in code).
//    Ask for structured output (a JSON schema), so the answer ALWAYS has these parts:
//    summary, accurate[], misleading[], uncertain[], sources[{name,url}], careNote.
//    Tell the provider not to store it (OpenAI: store: false).
// 4. Remove any source that isn't in trusted-sources.json (no made-up links).
// 5. With no key, no internet or an error: return a fixed answer, never a crash.
// 6. Screenshots, voice notes, videos (if time allows): see docs/api.md.
// 7. Test with content/ai-tests/tests.json after every change. That file is NEVER sent to the AI.
// ================================================================

export async function factCheck({ text = "" }) {
  // HERE YOU WILL WRITE: the real check. This placeholder keeps the app working.
  return {
    summary: "",
    accurate: [],
    misleading: [],
    uncertain: [],
    sources: [],
    careNote: "",
    mode: "offline",
  };
}
