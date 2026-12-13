# Git in 10 minutes — using VS Code

Git saves snapshots of your work. GitHub keeps them online, so your work is backed up and your team can share it.

## Five words to know

| Word | Meaning |
|---|---|
| **Repository (repo)** | A project folder that Git tracks |
| **Clone** | Download a repository to your laptop (once) |
| **Pull** | Get the latest changes from GitHub |
| **Commit** | Save a snapshot on your laptop, with a short message |
| **Push** | Send your commits to GitHub |

## What you do in each repository

| Repository | Pull | Commit and push |
|---|---|---|
| **Learning hub** `wad-mern-learning-hub` | Yes, every week | **Never.** You do not change it. |
| **Lab workspace** `wad-labs-<rollno>` | Yes | Yes, after every lab |
| **Team repository** | Yes, **always before you start** | Yes, every time you finish a piece of work |

## Get this week's material (learning hub)

Open the learning hub folder in VS Code → **Source Control** (Ctrl+Shift+G) → `...` menu → **Pull**.

Because you never change files in the learning hub, Pull always works.

## Save your work (lab workspace or team repository)

1. **Pull** first (Source Control → `...` → Pull).
2. Work, and save your files (Ctrl+S).
3. In Source Control, click **+** next to the changed files (this is called "staging").
4. Type a message such as `Week 2: snack bill calculator`, then click **Commit**.
5. Click **Sync Changes** (this pushes to GitHub).

Check on github.com that your files are there.

The same in the terminal:

```
git pull
git add .
git commit -m "Week 2: snack bill calculator"
git push
```

## Good habits

- Commit at least once per lab, with a message that says **what** you did.
- In the team repository, split the work so two people do not edit the same file at the same time.
- Never commit passwords or secret keys.

## Something went wrong?

| Problem | Fix |
|---|---|
| Learning hub: Pull fails because of "local changes" | You changed a hub file by mistake. Source Control → right-click the file → **Discard Changes**, then Pull. Copy the file to your lab workspace first if you want to keep your change. |
| Push is rejected in the team repository | Someone pushed before you. **Pull**, then push again. |
| VS Code shows "Merge conflict" in the team repository | Two people changed the same lines. Ask your faculty in the lab; do not delete files to "fix" it. |
