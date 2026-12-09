# The AI (Fact-Check)

| What | Where | Who writes it | Sent to the AI? |
|---|---|---|---|
| System prompt | `system-prompt.md` (here) | Back-end, with the young people's wording | Yes, every time |
| Topics (fact sheet) | `content/topics/` | Content team with young people; an adult checks the facts | Yes, every time (keep all topics together under about 3,000 words) |
| Dictionary (slang, languages) | `content/dictionary/dictionary.json` | Young people | Yes, every time |
| Trusted sources | `content/trusted-sources/trusted-sources.json` | Content team | Yes, as the only allowed links |
| Tests | `content/ai-tests/tests.json` | Content team and young people | **Never.** It is the exam that marks the AI. |

No RAG and no embeddings: there is nothing to search. The topics and dictionary go into the prompt every time.

Keep the AI out of anything that reads private messages.
