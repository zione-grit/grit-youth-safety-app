/*
================================================================
moderation.js: checks each Social Space and What Has Worked post
Owner: Back-end (branch: backend)
Also needs: Content (content/moderation/: the rules, word lists and messages)
================================================================

It runs on the server, so nobody can skip it from their phone.

What goes here, in THIS ORDER (danger first, so a post showing harm
always gets help):
1. Danger phrases → not published; to a trained adult at once;
   the poster gets kind words and help numbers.
2. Personal details (phone numbers, emails, @handles, schools, places)
   → sent back to remove them.
3. Unkind words → held for a peer moderator.
4. Nothing found → published.

Match whole words, not case-sensitive. This check only sorts posts:
a person always makes the final decision, and it never bans anyone.
================================================================
*/
