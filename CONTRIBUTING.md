# How we work

## Your branch, your folder

| Team | Branch | Folder |
|---|---|---|
| UX/UI | `ux` | `ux/` |
| Front-end | `frontend` | `frontend/` |
| Back-end and Safety | `backend` | `backend/` and the settings files at the top |
| Content, safeguarding and moderation | `content` | `content/` |
| Merging team | `main` | `docs/` |

The top of every file says who works on it and what goes in it. Need a change in another team's file? Ask that team.

## Editing on the GitHub website

1. Pick your branch in the branch menu (top left, it says `main`). **Check this first, every time.**
2. Open the file → pencil icon → write → **Commit changes** to your branch, with a short message in plain words.
3. Many files at once: press **.** on the repo page to open the editor in the browser.

New file: open your folder → **Add file → Create new file** or **Upload files**.

## With Git on a laptop

```
git clone <repo link>
git switch <your-branch>
git add .
git commit -m "What you did"
git push
```

Before each session: `git pull`. After a merge: `git pull origin main`.

## Merging (merging team, on main)

1. **Pull requests → New pull request**: base `main`, compare a team branch.
2. Check: the app starts, every screen opens, no keys, no real data.
3. Merge one team at a time, and test after each.
4. Each team then brings `main` into its branch.

## Never commit

Keys or `.env`, real personal data, the programme's research data, files over 20 MB.
