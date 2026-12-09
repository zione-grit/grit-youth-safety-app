# How we work

Everyone works on `main`, each team in its own folder.

| Team | Folder |
|---|---|
| UX/UI | `ux/` |
| Front-end | `frontend/` |
| Back-end and Safety | `backend/` |
| Content, safeguarding and moderation | `content/` |

## On the GitHub website

- **Edit a file:** open it → pencil icon → write → **Commit changes**.
- **Many files:** press **.** on the repo page to open the editor in the browser.
- **Upload:** open your folder → **Add file → Upload files**.

Keep the file names as they are. Write a short commit message, for example "Fact-Check screen: answer in parts".

## With Git on a laptop

```
git pull
git add .
git commit -m "What you did"
git push
```

Always `git pull` before you start. If two people edited the same file, the second push is refused: `git pull`, fix, push again.

## Never commit

Keys or `.env`, real personal data, the programme's research data, files over 20 MB.
