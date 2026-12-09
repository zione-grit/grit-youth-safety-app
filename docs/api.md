# What the server offers the front-end

TEAM: Back-end and Safety (BRANCH: backend). Write each route here BEFORE building it, so Front-end knows the shape.

## POST /api/factcheck

Request:
```json
{ "text": "the post, or its caption" }
```
Optional, if screenshots, voice notes and videos are built: `"kind": "screenshot | voice | video"`, `"images": ["data:image/jpeg;base64,..."]`, `"sound": { "data": "base64", "type": "audio/ogg" }`.

Answer (always this shape):
```json
{ "summary": "", "accurate": [], "misleading": [], "uncertain": [], "sources": [{ "name": "", "url": "" }], "careNote": "", "mode": "ai | offline | fixed" }
```

## POST /api/moderate

Request: `{ "text": "the post" }`

Answer: `{ "status": "published | sent_back | held_for_peer | with_adult", "message": "words to show the poster" }`

## Other routes

| Route | What it does | Request | Answer |
|---|---|---|---|
| | | | |
