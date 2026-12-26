# Practical 1: Git & GitHub Setup and First Webpage

## Aim
To install and configure Git, connect it with GitHub, create a repository, build a first HTML5 webpage, commit the changes, and push the repository to GitHub.

## Step-by-Step Git & GitHub Procedure
1. **Install Git**: Download Git from [git-scm.com](https://git-scm.com/) and verify with `git --version`.
2. **Configure Identity**:
   ```bash
   git config --global user.name "Neev Rambhia"
   git config --global user.email "neev@example.com"
   git config --list
   ```
3. **Initialize Repository**:
   ```bash
   mkdir Student-Assignment
   cd Student-Assignment
   git init
   ```
4. **Stage, Commit, and Push**:
   ```bash
   git status
   git add index.html style.css
   git commit -m "Practical 1: Add first webpage"
   git branch -M main
   git remote add origin https://github.com/kelsier2008/Student-Assignment.git
   git push -u origin main
   ```

## Viva Questions & Answers

### 1. What is the difference between Git and GitHub?
**Answer:** Git is a distributed version control system installed locally on your computer to track changes in files and manage commit history. GitHub is a cloud-based hosting platform for Git repositories that adds collaboration features like pull requests, issues, code reviews, and remote backup.

### 2. What do `git init`, `git add`, `git commit`, and `git push` do?
**Answer:**
- `git init` initializes a new local Git repository in the current folder by creating a `.git` directory.
- `git add <file>` moves changes from the working directory to the staging area so they are ready to be committed.
- `git commit -m "message"` saves a permanent snapshot of the staged changes into the local repository history.
- `git push` uploads local commits to a remote repository such as GitHub.

### 3. Why is `<!DOCTYPE html>` written at the top of every HTML5 document?
**Answer:** `<!DOCTYPE html>` tells the browser that the document uses HTML5 and should be rendered in **standards mode** rather than quirks mode, ensuring consistent layout and CSS behavior across browsers.

### 4. What is the purpose of `<meta name="viewport" content="width=device-width, initial-scale=1.0">`?
**Answer:** It instructs mobile browsers to set the page width equal to the device's screen width and start at a 100% zoom level, which is essential for responsive web design.
