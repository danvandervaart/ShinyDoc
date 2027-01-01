# Document only the files you changed

Before you commit, document what you touched and nothing else. ShinyDoc asks your source control (Git or Subversion)
which files have changes.

> **In VS Code:** **Document Changed Files** and **Batch Run...** are behind the **ShinyDoc icon in the left bar**.

## With the templates, in one step

1. Right-click the solution in Solution Explorer and choose **Document Changed Files** (or **Extensions ▸ Shiny Doc ▸
   Document Changed Files**).
2. The question says how many files that is. Choose **Yes**. When nothing has changed, ShinyDoc says so instead.
3. Every changed C# and Visual Basic file is documented as with **Document File**. Generated files and the
   [files to skip](howto-exclude.md#keep-files-out-of-batch-runs) are left out and not counted.

One **Ctrl+Z** takes the whole run back.

## With your own choice, or with AI

The batch run lets you choose what to write and how.

1. Choose **Extensions ▸ Shiny Doc ▸ Batch Run...** (or right-click the solution ▸ **Batch Run...**).
2. **Where:** choose **Changed files**. The numbers behind the jobs then count those files only.
3. **What to do:** for example **Write missing comments** and **Rewrite outdated comments**.
4. **How:** **From the templates** writes the comments at once. **With AI** (Claude or GitHub Copilot) puts proposals in
   [Review](howto-review-proposals.md); nothing is written before you accept.
5. The last line says how many comments it is and about how long it takes. Choose **Start**.

![Batch run on the changed files](images/dialog-batch-scope.png "Where: the files changed in source control")

## Check the same files first

In **Docs hub ▸ Health**, choose **Changed files** under **What to scan**, then **Scan changed files**. It lists the
documentation problems of the files you changed: missing comments, outdated comments and misspellings, with their fixes.
See [Health](hub-health.md).

> **Tip:** Without Git or Subversion, "changed" means the solution's files modified since the last batch run (or in the
> last 24 hours, before the first one).
