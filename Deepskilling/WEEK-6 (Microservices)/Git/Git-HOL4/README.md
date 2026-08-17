\# Git HOL 4 – Working with Remote Repositories



\## Objective



The objective of this hands-on is to understand how to connect a local Git repository with a remote GitHub repository, push commits to GitHub, and synchronize changes using Git.



\---



\## Software Used



\- Git for Windows

\- Windows PowerShell

\- Visual Studio Code

\- GitHub



\---



\## Concepts Covered



\- Remote Repository

\- Origin

\- GitHub Repository

\- Push

\- Pull

\- Upstream Branch

\- Remote Tracking



\---



\## Steps Performed



\### 1. Check Existing Remote



Verified whether the local repository was connected to any remote repository.



```bash

git remote -v

```



\---



\### 2. Create Remote Repository



Created a new empty repository named \*\*GitPractice\*\* on GitHub without adding:



\- README

\- .gitignore

\- License



\---



\### 3. Add Remote Repository



Connected the local repository to GitHub.



```bash

git remote add origin https://github.com/<username>/GitPractice.git

```



\---



\### 4. Verify Remote



Verified the configured remote.



```bash

git remote -v

```



\---



\### 5. Push Repository



Uploaded the local repository to GitHub.



```bash

git push -u origin master

```



The `-u` option sets the upstream branch so future pushes only require:



```bash

git push

```



\---



\### 6. Modify Repository



Updated the README file.



```bash

Add-Content README.md "Pushed to GitHub"

```



\---



\### 7. Commit New Changes



```bash

git add .

git commit -m "Updated README after push"

```



\---



\### 8. Push Latest Changes



```bash

git push

```



Successfully synchronized the latest commit with GitHub.



\---



\## Remote Repository Workflow



```

Local Repository

&#x20;      │

&#x20;      │ git push

&#x20;      ▼

GitHub Repository

&#x20;      ▲

&#x20;      │ git pull

&#x20;      │

Local Repository

```



\---



\## Commands Practiced



\- git remote -v

\- git remote add

\- git push

\- git pull

\- git add

\- git commit



\---



\## Learning Outcome



After completing this hands-on, I learned how to:



\- Create a remote repository

\- Connect local and remote repositories

\- Push commits to GitHub

\- Synchronize repository changes

\- Understand upstream tracking



\---





