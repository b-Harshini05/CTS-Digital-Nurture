\# Git HOL 3 – Branching and Merging



\## Objective



The objective of this hands-on is to understand Git branching, switching between branches, making independent changes, and merging branches into the main branch.



\---



\## Software Used



\- Git for Windows

\- Windows PowerShell

\- Visual Studio Code



\---



\## Concepts Covered



\- Git Branch

\- HEAD

\- Branch Switching

\- Independent Development

\- Merge

\- Fast Forward Merge



\---



\## Steps Performed



\### 1. View Existing Branches



Checked the list of available branches.



```bash

git branch

```



\---



\### 2. Create a New Branch



Created a new branch named \*\*feature1\*\*.



```bash

git branch feature1

```



\---



\### 3. Switch to the New Branch



```bash

git switch feature1

```



\---



\### 4. Modify README



Added a new line while working inside the feature branch.



```bash

Add-Content README.md "This line is from feature1"

```



\---



\### 5. Stage Changes



```bash

git add README.md

```



\---



\### 6. Commit Changes



```bash

git commit -m "Added feature1 changes"

```



\---



\### 7. Switch Back to Master



```bash

git switch master

```



Verified that the changes made in the feature branch were not yet available in the master branch.



```bash

type README.md

```



\---



\### 8. Merge Branch



Merged the feature branch into the master branch.



```bash

git merge feature1

```



\---



\### 9. Verify Merge



Displayed the README file.



```bash

type README.md

```



The new line added in the feature branch was successfully merged into the master branch.



\---



\## Branching Workflow



```

master

&#x20;  │

&#x20;  ├──────────────┐

&#x20;  │              │

&#x20;  ▼              ▼

Initial      feature1

&#x20;Commit          │

&#x20;                ▼

&#x20;         Added feature

&#x20;                │

&#x20;                ▼

&#x20;            Merge

&#x20;                │

&#x20;                ▼

&#x20;             master

```



\---



\## Commands Practiced



\- git branch

\- git switch

\- git add

\- git commit

\- git merge

\- type



\---



\## Learning Outcome



After completing this hands-on, I learned how to:



\- Create Git branches

\- Switch between branches

\- Work independently on features

\- Merge completed work into the master branch

\- Understand Git's branching model



\---

