/*
================================================================
Social Space screen
Owner: Front-end (branch: frontend)
Also needs: Back-end (post checks), Content (moderation model and messages), UX
================================================================

What the young people asked for:
A community where young people post and talk under pseudonyms, with no
location or identifying details. Moderation co-created with the young
people, with an adult involved.

What goes here:
1. The feed: published posts (sample posts from content/sample-posts/).
2. Writing a post under their pseudonym.
3. Every post is checked by the server before it shows. Four outcomes:
   - published: it shows
   - sent back: personal details found; show the message, keep the text
   - held: may be unkind; a peer moderator checks it first
   - to a trained adult: possible danger; not shown; kind words,
     help numbers and Talk to someone at once
4. Like and Report (a reported post is hidden until someone checks it).
5. The moderators' view: held and urgent posts.
================================================================
*/
