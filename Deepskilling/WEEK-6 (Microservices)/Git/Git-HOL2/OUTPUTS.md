\# Git HOL 2 – Terminal Outputs



\---



\## Modify README



```powershell

Add-Content README.md "Learning Git is fun!"

```



\---



\## Verify File Contents



```powershell

type README.md

```



Output



```text

Hello Git

Learning Git is fun!

```



\---



\## Repository Status



```powershell

git status

```



Output



```text

On branch master



Changes not staged for commit:



&#x20; modified: README.md



no changes added to commit

```



\---



\## Compare Changes



```powershell

git diff

```



Output



```diff

diff --git a/README.md b/README.md

index xxxxxxx..yyyyyyy 100644

\--- a/README.md

+++ b/README.md

@@

&#x20;Hello Git

+Learning Git is fun!

```



\---



\## Stage Modified File



```powershell

git add README.md

```



\---



\## Repository Status



```powershell

git status

```



Output



```text

On branch master



Changes to be committed:



&#x20; modified: README.md

```



\---



\## Create Second Commit



```powershell

git commit -m "Updated README"

```



Output



```text

\[master] Updated README

&#x20;1 file changed, 1 insertion(+)

```



\---



\## Commit History



```powershell

git log --oneline

```



Output



```text

<latest\_commit\_hash> Updated README

d8bbf84 Initial commit

```

\---



\## Result



Successfully completed:



\- File modification

\- Change comparison

\- Staging modified files

\- Second commit

\- Viewing condensed commit history

