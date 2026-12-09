// factcheck.js  ·  Back-end team
// Fact-Check: puts together the AI's instructions (system-prompt.md + content topics, dictionary, sources),
// calls askAI() from api.js, and returns the answer in a fixed shape.
// If the AI can't answer, returns a fixed reply from content/app-messages/app-messages.json.
