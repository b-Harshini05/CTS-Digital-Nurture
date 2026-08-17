\# Git HOL 5 – Git Collaboration and Workflows



\## Objective



The objective of this hands-on is to understand how developers collaborate using Git and GitHub through cloning, forking, pull requests, merge conflicts, and common Git workflows.



\---



\## Software Used



\- Git for Windows

\- GitHub

\- Windows PowerShell

\- Visual Studio Code



\---



\## Concepts Covered



\- Clone

\- Fork

\- Pull Request

\- Merge Conflict

\- Git Collaboration

\- Centralized Workflow

\- Feature Branch Workflow

\- Git Flow



\---



\# 1. Clone



A clone creates a complete local copy of a remote Git repository.



Command



```bash

git clone https://github.com/username/project.git

```



Clone downloads:



\- Complete project

\- Complete commit history

\- Branches

\- Remote connection



\---



\# 2. Fork



A fork creates your own copy of another GitHub repository.



Typical workflow



```

Original Repository

&#x20;       │

&#x20;       ▼

Fork

&#x20;       │

&#x20;       ▼

Clone

&#x20;       │

&#x20;       ▼

Local Development

```



\---



\# 3. Pull Request



A Pull Request (PR) is used to request that changes from one branch be merged into another.



Typical workflow



```

Create Branch

&#x20;     │

&#x20;     ▼

Develop Feature

&#x20;     │

&#x20;     ▼

Commit Changes

&#x20;     │

&#x20;     ▼

Push Branch

&#x20;     │

&#x20;     ▼

Open Pull Request

&#x20;     │

&#x20;     ▼

Code Review

&#x20;     │

&#x20;     ▼

Merge

```



\---



\# 4. Merge Conflict



Merge conflicts occur when two developers modify the same section of a file.



Git pauses the merge until the conflict is resolved manually.



Example



```text

<<<<<<< HEAD

Hello CTS

=======

Hello GitHub

>>>>>>> feature1

```



After resolving the conflict



```bash

git add .

git commit

```



\---



\# 5. Centralized Workflow



All developers commit to a single shared repository.



Advantages



\- Simple

\- Easy for small teams

\- Minimal branching



\---



\# 6. Feature Branch Workflow



Every new feature is developed in its own branch.



Advantages



\- Safe development

\- Easy code review

\- Parallel development



\---



\# 7. Git Flow



Git Flow organizes development using dedicated branches.



Main branches



\- main

\- develop

\- feature/\*

\- release/\*

\- hotfix/\*



Suitable for



\- Enterprise applications

\- Large development teams

\- Scheduled software releases



\---



\# Commands Learned



```text

git clone

git pull

git push

git fetch

git merge

git branch

git switch

git status

git add

git commit

```



\---



\# Learning Outcome



After completing this hands-on, I learned how modern software teams collaborate using Git and GitHub, how pull requests work, how merge conflicts are resolved, and how different Git workflows are applied in real-world projects.



\---



\# Workflow Diagrams



Include the following diagrams inside this folder:



\- centralized-workflow.png

\- feature-branch-workflow.png

\- git-flow-workflow.png

\- fork-pull-request-workflow.png

\- merge-conflict-workflow.png



\---





