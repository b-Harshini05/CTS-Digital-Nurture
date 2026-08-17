\# Git HOL 2 – Modifying Files and Tracking Changes



\## Objective



The objective of this hands-on is to understand how Git tracks modifications to existing files, compare changes, stage updated files, create additional commits, and inspect commit history.



\---



\## Software Used



\- Git for Windows

\- Windows PowerShell

\- Visual Studio Code



\---



\## Concepts Covered



\- Modified Files

\- Working Directory

\- Git Diff

\- Staging Updated Files

\- Multiple Commits

\- Commit History



\---



\## Steps Performed



\### 1. Modify an Existing File



Appended a new line to the existing README file.



```bash

Add-Content README.md "Learning Git is fun!"

```



\---



\### 2. Verify File Contents



```bash

type README.md

```



\---



\### 3. Check Repository Status



```bash

git status

```



Git reported that the tracked file had been modified.



\---



\### 4. Compare Changes



Compared the modified file with the latest committed version.



```bash

git diff

```



\---



\### 5. Stage Updated File



```bash

git add README.md

```



\---



\### 6. Verify Staging Area



```bash

git status

```



Git reported that the modified file was staged for commit.



\---



\### 7. Create Second Commit



```bash

git commit -m "Updated README"

```



\---



\### 8. View Commit History



```bash

git log --oneline

```



\---



\## Git Change Tracking Workflow



```

Tracked File

&#x20;     │

&#x20;     ▼

Modify File

&#x20;     │

&#x20;     ▼

git diff

&#x20;     │

&#x20;     ▼

git add

&#x20;     │

&#x20;     ▼

git commit

```



\---



\## Commands Practiced



\- Add-Content

\- type

\- git status

\- git diff

\- git add

\- git commit

\- git log --oneline



\---



\## Learning Outcome



After completing this hands-on, I learned how to:



\- Modify tracked files

\- View differences before committing

\- Stage modified files

\- Create multiple commits

\- Read concise commit history



\---

