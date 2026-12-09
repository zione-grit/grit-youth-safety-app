// moderation.js  ·  Back-end team
// Checks each post before it shows, in this order:
// 1 danger -> to a trained adult   2 personal details -> sent back   3 unkind -> held   4 fine -> published.
// Word lists come from content/moderation/moderation-rules.json. A person always decides.
