\# Git HOL 4 – Terminal Outputs



\---



\## Verify Existing Remote



```powershell

git remote -v

```



Output



```text

(no output)

```



\---



\## Add Remote Repository



```powershell

git remote add origin https://github.com/<username>/GitPractice.git

```



\---



\## Verify Remote



```powershell

git remote -v

```



Output



```text

origin  https://github.com/<username>/GitPractice.git (fetch)

origin  https://github.com/<username>/GitPractice.git (push)

```



Replace `<username>` with your GitHub username.



\---



\## First Push



```powershell

git push -u origin master

```



Example Output



```text

Enumerating objects...

Counting objects...

Writing objects...

Total ...

Branch 'master' set up to track 'origin/master'.

```



\---



\## Modify README



```powershell

Add-Content README.md "Pushed to GitHub"

```



\---



\## Stage Changes



```powershell

git add .

```



\---



\## Commit Changes



```powershell

git commit -m "Updated README after push"

```



Output



```text

\[master] Updated README after push

&#x20;1 file changed, 1 insertion(+)

```



\---



\## Push Latest Commit



```powershell

git push

```



Example Output



```text

Enumerating objects...

Counting objects...

Writing objects...

Total ...

To https://github.com/<username>/GitPractice.git

```



\---



\## Result



Successfully completed:



\- Connected local repository to GitHub

\- Verified remote repository

\- Uploaded repository

\- Updated remote repository with additional commits

