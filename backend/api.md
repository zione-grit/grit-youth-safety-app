# What the server offers the front-end

Write each route here before building it, so Front-end and Back-end agree on the shape.

## Example: Fact-Check

`POST /api/factcheck`

Request:
```json
{ "text": "the post, or its caption", "kind": "screenshot | voice | video (optional)", "images": [], "sound": null }
```

Answer (always the same shape, so the screen never breaks):
```json
{
  "summary": "One plain sentence.",
  "accurate": [],
  "misleading": [],
  "uncertain": [],
  "sources": [{ "name": "Africa Check", "url": "https://africacheck.org" }],
  "careNote": "Where to get help, only for harm topics.",
  "mode": "ai | demo | fixed"
}
```

## Other routes

| Route | What it does | Request | Answer |
|---|---|---|---|
| | | | |
