# Example 01: Git & GitHub workflow (3.4 Intro to Git & GitHub)

Hands-on walkthrough of the commands from the slides: add, commit, push, fetch, pull, merge and solving a merge conflict.
Screenshots of each step are saved in the `screenshots` folder.

## 1. Create a local repository and connect it to GitHub

```bash
mkdir git-practice
cd git-practice
git init
git branch -M main
git remote add origin https://github.com/<your-username>/git-practice.git
```

Screenshot: `screenshots/01_github-new-repository.png` (the new empty repository on GitHub)

## 2. The local workflow: add & commit

```bash
echo "# Git Practice" > README.md
git status                 # README.md is untracked (red)
git add README.md          # stage the change (put it in the "shopping cart")
git status                 # README.md is staged (green)
git commit -m "Add README" # save a permanent snapshot with a message
git log --oneline          # see the commit and its ID
```

Screenshot: `screenshots/02_git-add-and-commit.png` (terminal showing status, add, commit and log)

## 3. git push

```bash
git push -u origin main    # upload the local commits to GitHub
```

Screenshot: `screenshots/03_git-push.png` (terminal output and the README showing on GitHub)

## 4. Work on a feature branch (do not work directly on main)

```bash
git checkout -b feature-about
echo "This project is for practising Git." >> README.md
git add README.md
git commit -m "Add project description"
git push -u origin feature-about
```

## 5. git merge

```bash
git checkout main
git merge feature-about    # combine the feature branch into main
git push
```

Screenshot: `screenshots/04_git-merge.png`

## 6. git fetch & git pull

Edit README.md directly on GitHub (pencil icon) and commit the change there, then:

```bash
git fetch                  # download the new changes, but do not merge yet
git status                 # "Your branch is behind 'origin/main' by 1 commit"
git pull                   # fetch + merge into the current branch
```

Screenshot: `screenshots/05_git-fetch-and-pull.png`

## 7. Merge conflict and how to solve it

1. On GitHub, change line 1 of README.md to `# Git Practice (GitHub edit)` and commit.
2. Locally (without pulling first), change the same line to `# Git Practice (local edit)` and commit.
3. Run `git pull`. Git cannot combine both changes, so it reports a conflict:

```text
<<<<<<< HEAD
# Git Practice (local edit)
=======
# Git Practice (GitHub edit)
>>>>>>> origin/main
```

4. Open the file, decide what to keep, delete the `<<<<<<<`, `=======` and `>>>>>>>` lines, then save, add and commit:

```bash
git add README.md
git commit -m "Resolve merge conflict in README"
git push
```

Screenshots: `screenshots/06_merge-conflict.png` (the conflict markers in VS Code) and `screenshots/07_conflict-resolved.png` (the commit history after resolving)
