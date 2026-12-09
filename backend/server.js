/*
================================================================
server.js: the server
Owner: Back-end (branch: backend)
Also needs: Front-end (agree every request in backend/api.md first)
================================================================

What goes here:
1. Send the app's files (frontend/, ux/) and the content files to the phone.
   Nothing outside those folders.
2. Answer the app's requests, for example:
   - Fact-Check: hand the post to factcheck.js
   - Post checks: hand the post to moderation.js
3. Use limits.js before every AI call.
4. Never write what young people typed into the logs. Only errors.
5. Read keys only from environment variables (.env on a laptop,
   hosting settings online).
================================================================
*/
