# Fix comments that no longer match the code

You renamed a parameter, added one, or changed what a method returns, and the comment still describes the old
signature. ShinyDoc calls such a comment **outdated**, marks it in the editor and lists it in Health. There are three ways
to fix it; the first keeps the text you wrote.

> **In VS Code:** **Docs Hub** is behind the **ShinyDoc icon in the left bar**; the light bulb is the same.

![An outdated comment and its light bulb](images/n1-editor.png "An outdated comment, its light bulb and the preview of Sync comment with signature")

## Fix many at once, keeping your text (no AI)

1. Open **Extensions ▸ Shiny Doc ▸ Docs Hub** and choose the **Health** tab.
2. If the list is not current, choose **What to scan** (a project, the whole solution, the open documents, the current
   document or the changed files) and then the **Scan** button beside it.
3. Find *comments name a parameter that was renamed or removed* and choose its **Fix 23** (the button counts them). It corrects
   the names and keeps your text.
4. The changes open in [Review](howto-review-proposals.md). Nothing changes until you accept.

To fix only some, tick their rows in **Findings** and choose **Fix selected**.

**Fix and save all** above the problems does everything at once, with AI where words are needed, and saves the files
([more](hub-health.md#fix-and-save-all)).

## A malformed comment

A comment the compiler cannot read, for example because `</summary>` is missing, is **malformed**. Its text cannot be kept piece by piece,
so it is deleted and written again: in Health with **Write 1 again with Claude** or **Write 1 again from the template**, in the editor with
**Document with AI...** or **Re-Document This**. Review shows the old text beside the new.

## Fix one in the editor

1. Put the caret on the flagged declaration (an outdated comment shows three dots under the name by default) and press
   **Ctrl+.**.
2. Choose **Sync comment with signature**. The preview shows the lines that go (`-`) and come (`+`).

> **Note:** Sync keeps the text of a parameter you renamed. When you also added or removed one, it cannot tell which is which
> and writes new text for the new name. To keep your text then, use Health's fix above, or press **Ctrl+Z** after Sync.

## Let AI rewrite what no longer fits

With an AI engine chosen:

- **Does it still fit?** (light bulb, Health row, or the Comment tab) asks the fast model whether the comment still
  describes the code. The answer, **Still fits**, **Partly outdated** or **Wrong**, lists what no longer fits per tag. It
  changes nothing.
- **Rewrite 15 with Claude** (Health, *comments no longer match the code*) or **Update outdated comment with Claude** (light
  bulb) checks the comment against the code and corrects what is wrong. What is still right stays word for word. In Health the proposals go to Review first.
- **Mark reviewed** (Health) keeps the comment as it is and stops counting it, until its code changes.

In Health, **Does it still fit?** is off until you turn on **Ask AI whether a comment still fits** in
**Solution Settings ▸ Comments**, under **What needs a comment**. The signature checks themselves never need AI.

## How outdated comments show in the editor

**Show findings in the editor**, at the same place, decides how an outdated comment shows: **As hints** (the
default), **As warnings** (a squiggle), or **Off**. Hover the declaration to read what does not fit.
