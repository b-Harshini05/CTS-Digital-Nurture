\# Git HOL 3 – Terminal Outputs



\---



\## View Existing Branches



```powershell

git branch

```



Output



```text

\* master

```



\---



\## Create Branch



```powershell

git branch feature1

```



\---



\## Verify Branch Creation



```powershell

git branch

```



Output



```text

&#x20; feature1

\* master

```



\---



\## Switch Branch



```powershell

git switch feature1

```



Output



```text

Switched to branch 'feature1'

```



\---



\## Modify README



```powershell

Add-Content README.md "This line is from feature1"

```



\---



\## Stage File



```powershell

git add README.md

```



\---



\## Commit Changes



```powershell

git commit -m "Added feature1 changes"

```



Output



```text

\[feature1] Added feature1 changes

&#x20;1 file changed, 1 insertion(+)

```



\---



\## Switch Back to Master



```powershell

git switch master

```



Output



```text

Switched to branch 'master'

```



\---



\## Verify README Before Merge



```powershell

type README.md

```



Output



```text

Hello Git

Learning Git is fun!

```



\---



\## Merge Feature Branch



```powershell

git merge feature1

```



Output



```text

Updating xxxxxxx..yyyyyyy

Fast-forward

&#x20;README.md | 1 +

&#x20;1 file changed, 1 insertion(+)

```



\---



\## Verify README After Merge



```powershell

type README.md

```



Output



```text

Hello Git

Learning Git is fun!

This line is from feature1

```



\---



\## Result



Successfully completed:



\- Branch creation

\- Branch switching

\- Independent development

\- Fast-forward merge

\- Branch verification

