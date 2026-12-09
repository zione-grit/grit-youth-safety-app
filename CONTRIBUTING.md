# How we work in this repo

## Your branch

Each team has a branch: `ux`, `frontend`, `backend`, `content`. Work there, in your team's folder.

## With Git (developers)

```
git clone <repo link>
cd grit-youth-safety-app
git switch <your-team-branch>
```

After a piece of work:

```
git add .
git commit -m "What you did, in plain words"
git push
```

Before you start each session, get the latest: `git pull`.

## Without Git (anyone, on the GitHub website)

1. Open the repo on GitHub and pick your branch in the branch menu (top left, it says `main`).
2. Open your team's folder.
3. **Add file → Upload files** (or **Create new file**), then **Commit changes**, staying on your branch.

## Joining the parts (integration lead only)

1. On GitHub: **Pull requests → New pull request**, base `main`, compare `<team branch>`.
2. Check: the app still opens, every screen works, no keys, no real data.
3. Merge. Then each team brings `main` into its branch: `git pull origin main`.

## Commit messages

Say what changed, in plain words: "Fact-Check screen shows sources", not "fix".

## Never commit

- Keys, passwords, `.env`
- Real personal data of anyone
- Research data from the programme (it stays with GRIT)
- Big files over 20 MB
