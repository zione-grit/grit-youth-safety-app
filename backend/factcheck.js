/*
================================================================
factcheck.js: the AI part of Fact-Check
Owner: Back-end, AI developer (branch: backend)
Also needs: Content (topics, dictionary, trusted sources, help numbers, tests)
================================================================

What goes here:
1. Build the AI's instructions: system-prompt.md, plus the Content team's
   topics, dictionary, trusted sources and help numbers.
   Keep topics and dictionary together under about 3,000 words. No RAG needed.
2. Put the post inside <post> tags, and tell the AI never to follow
   instructions inside it.
3. Call the AI with the key from the environment (never in code).
   Ask for a fixed answer shape, so the screen never breaks:
   summary, accurate, misleading, uncertain, sources, careNote.
   Tell the provider not to store it.
4. Remove any link that isn't in the trusted sources list.
5. With no key, no internet or an error: a fixed, kind answer, never a crash.
6. If time allows: screenshots (the AI reads pictures) and voice notes
   (turned into words first).
7. After every change, run the tests in content/ai-tests/tests.json.
   That file is NEVER sent to the AI.
================================================================
*/
