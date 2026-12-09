# How we work

## Your branch, your files

| Team | Branch |
|---|---|
| UX/UI | `ux` |
| Front-end | `frontend` |
| Back-end and Safety | `backend` |
| Content, safeguarding and moderation | `content` |
| Merging team | `main` |

The top of every file says which team edits it. Only edit your team's files. If you need something changed in another team's file, ask that team, or write it in the regroup notes.

## Editing on the GitHub website

1. Pick your branch in the branch menu (top left, it says `main`). **Always check this first.**
2. Open the file → pencil icon → edit.
3. **Commit changes**, with a short message in plain words ("Fact-Check screen shows sources"). Commit to your branch.

For many files: press **.** on the repo page for the browser editor (github.dev).

## Adding a new file

Open your team's folder → **Add file → Create new file** (or **Upload files**). Start the file with the same kind of team note as the others.

## With Git on a laptop

```
git clone <repo link>
cd grit-youth-safety-app
git switch <your-branch>
# edit, then:
git add .
git commit -m "What you did"
git push
```

Before each session: `git pull`. After a merge, get the joined-up app into your branch: `git pull origin main`.

## Merging (merging team only, on main)

1. **Pull requests → New pull request**: base `main`, compare a team branch.
2. Check: the app starts, every screen opens, no keys, no real data.
3. **Merge**. Do one team at a time, and test after each.
4. Tell the teams to bring `main` into their branch: on GitHub, open a pull request from `main` into their branch and merge it, or with Git, `git pull origin main`.

## Never commit

Keys or `.env`, real personal data, the programme's research data, or files over 20 MB.
