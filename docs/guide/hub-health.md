# Docs hub: Health

Health is one dashboard for the quality of your documentation: what is covered, what is missing, what is out of date,
and what each problem takes to fix. Computing health sends nothing anywhere.

> **In VS Code:** **Docs Hub** is behind the **ShinyDoc icon in the left bar**.

**For example:** you renamed the parameter `weight` to `mass`, but the comment still says `weight`. After a scan, Health lists
that comment as outdated, and its fix puts the new name in the comment and keeps your text.

Open it from **Extensions ▸ Shiny Doc ▸ Docs Hub** (the **Health** tab), or the palette's **Documentation health**.
**Check Spelling** and **Find Default Comments** open it too, filtered to what they found.

![Health with its problems and findings](images/hub-health.png "Health: how much is documented, the problems with their fixes, and the findings")

## The header

- **What to scan** is the first choice. The project of the file you have open is chosen for you. Below it in the list:
  the **Whole solution**, the **Open documents**, the **Current document**, the **Changed files** (in Git or Subversion),
  and then your other projects by name.
- **Scan** names what it scans, for example **Scan Pelican.Shipping.Rates**. A scan finds missing and outdated comments.
  It changes nothing and sends nothing. One project is quick; a large solution takes a few minutes.
- You can keep working while a scan runs. **Cancel** stops it at once, and the last results stay.
- The sliders icon opens **Solution Settings ▸ Comments**, at **What needs a comment**. There you decide what counts as a
  problem.
- After a scan, **Code** and **Help site** switch between the code's findings and those of the last build of your help site. The
  [Build](help-site.md#build) tab of the Help site shows the most important ones too. The line beside them says when the last
  scan ran and what it checked.

The project follows the file you open until you choose or scan something; after that your choice stays.

## Problems, most important first

The line above the list says how much is documented, for example *71% of the public API is documented*. Each row then says how
many comments have a problem, and has the buttons to fix it:

| Problem | Fix |
|---|---|
| comments are malformed: the compiler cannot read them, for example because `</summary>` is missing | **Write 2 again with Claude** or **Write 2 again from the template**: the old comment is deleted and a new one takes its place |
| comments name a parameter that was renamed or removed | **Fix 23**: corrects the names and keeps the text; no AI |
| comments do not name the parameters or exceptions of the code (without AI) | **Fix 4**: writes what is missing from the template and keeps your text |
| comments no longer match the code | **Rewrite 15 with Claude**: corrects what is wrong and keeps the rest word for word |
| elements without a comment | **Write from templates** or **Document with Claude** |
| comments nobody has edited since the template wrote them | **Show 31**, or **Improve with Claude** |
| namespaces without a summary | **Draft summaries with Claude** |
| examples do not compile | **Repair with Claude** |
| public methods and types without an example | **Show 34**: the list then has only these, all ticked. Untick what needs none, then **Add 34 examples with Claude** under the list |
| possible misspellings | **Show 57**, then **Word is right** for the ones that are |

A fix opens in [Review](hub-review.md): nothing changes until you accept. Only what the template writes is written at once; undo it
with **Ctrl+Z**, or press **Save** in the message. **Show** lists only the findings of that row; **Show all problems** ends it.

### Fix and save all

**Fix and save all**, above the problems, does everything in one go: it fixes what the list shows and saves the files, without asking
about each comment. What needs words, AI writes, or the template when no AI is chosen. The number on the button says how many
it fixes. You can undo it: **Undo all** in Review, or **Ctrl+Z** for what the template wrote.

To fix less, filter the list first. It leaves what only you can decide: whether a word is right, which method needs an example, and what
a namespace is for.

## Findings

The list of every finding, grouped by category, project, file or namespace (**Group by**), with a filter box over
element, reason, file, project and namespace.

- Each group shows its first 50 findings. **Show 200 more of 14,212** at the end of a group shows more of them, and a
  line at the end of the list shows more groups. The numbers, the filter, **Select all** (the check box above the list),
  the fixes and the export always cover every finding, also those that do not show yet.
- **A single click** on an element opens its code.
- **What is fixed leaves the list at once.** What you reject in Review is back after the next scan.
- **On a possible misspelling, Word is right** puts the word in [your dictionary](howto-spelling.md#add-a-word): every finding about it
  goes, and it is not reported again, in any solution. **Undo** in the message takes it out. For many words, tick them and
  press **12 words are right** under the list.
- **On each row:** **Fix** or **Document** (no AI), **Fix with AI** (to Review), **Does it still fit?** (on outdated comments,
  below) and **Leave out of the site**, which writes `<exclude/>` in the comment: the code is then on no help site. On template
  text, **Mark reviewed** keeps the comment and stops counting it.
- **Select several** with the check boxes for **Fix selected**, **Fix selected with Claude**, **Does it still fit?**
  and **Leave out of the site**. A button that is grey says why when you point at it, for example because no AI is chosen or because AI
  cannot say whether a word is right.

**What counts as outdated.** A comment that ShinyDoc wrote, or that you marked reviewed, is not outdated as long as its code stays
as it is; only an error the compiler finds in it still shows. **Mark reviewed** therefore ends a finding, and so does accepting a
fix. A name in a comment is a problem only when ShinyDoc is certain, for example `Parcel.Mass` when `Parcel` is in your solution
and has no `Mass`. Words, values and names from other languages, such as a JavaScript function, are not.

**What waits in [Review](hub-review.md) is not listed again.** The line under the scan says how many wait there.

**Fix with AI** gives each element what its own finding asks for: a missing comment, a correction or an example, nothing more.

[What gets an example](batch-run.md#what-gets-an-example) says which methods and types Health counts there.

## Does it still fit?

On an outdated comment, **Does it still fit?** (the check mark on the row) asks the fast model whether the comment still
describes the code. The answer appears under the row: **Still fits**, **Partly outdated** or **Wrong**, and for each
tag what no longer fits, with the model and the requests and tokens it took. It changes nothing; **Fix with Claude
(opens in Review)** sends the problems on as the instruction for a fix.

![An outdated comment checked with AI](images/hub-health-fit.png "Does it still fit?: the verdict per tag, under the row")

> **Tip:** The check is off until you turn on **Ask AI whether a comment still fits** in **Solution Settings ▸ Comments**,
> under **What needs a comment**. The signature checks always run and need no AI. In the [Comment](hub-comment.md#does-it-still-fit) tab the
> check is there whenever AI is set up.

## Scan history and export

**Scan history and export**, under **What to scan**, shows your scans: when, what was scanned, the coverage, and how it
changed since the last scan of the same thing. **Export ... findings as CSV** saves the findings the list shows now, with
their category, element, reason, severity, accessibility, project, namespace, file and line.

![Scan history and CSV export](images/hub-health-more.png "The scan history with the coverage trend, and CSV export")

## No solution

With no solution open, Health says so and offers **Open a solution**.

![Health with no solution open](images/hub-health-empty.png "Health before a solution is open")
