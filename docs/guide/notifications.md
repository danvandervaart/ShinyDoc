# Notifications and progress

ShinyDoc uses Visual Studio's own ways of telling you things: InfoBars, prompts and the Task Status Center. There are
no pop-up toasts and no error-report dialogs.

> **In VS Code:** messages come at the bottom right, and one that has gone is behind the bell. Progress is in the status
> bar.

![InfoBars, the consent question and background work](images/n20-notifications.png "InfoBars, the consent question, background tasks and a question")

## InfoBars

A result or a problem you should notice, but need not answer at once, appears as an InfoBar at the top of the Docs hub,
the Help site or the editor, with links for what you can do next: **Undo**, **Open Review**, **Open site**,
**Retry**. An error has **Copy details** and **Open log**; the details also go to the **ShinyDoc** pane of the
Output window. Nothing disappears on a timer: close an InfoBar with its **×**.

## The consent question

The first time an AI engine would receive something from a solution, ShinyDoc asks first. The question names the engine
and the solution, says which kind of data it is about, and **what this request sends** (for example the element you
document, its type's member signatures and the style guide). There are four kinds, from the least to the most:

| Kind | What it is |
|---|---|
| Settings | What you type, with the settings, rules and templates it is about |
| Names | Names of help pages, namespaces, types and files |
| Documentation | Comments, signatures and help pages |
| Code | Declarations and method bodies with their comments |

- **Yes** allows this kind, and the ones above it in the table, for the engine in this solution. A request that sends
  more asks again: Yes for documentation (a question in [Ask](hub-ask.md)) does not cover code.
- **No** refuses this kind, and the ones below it, until you change your answer.
- **Cancel** sends nothing, and the next request asks again.

Your answers are stored for you only, on this computer and outside the solution. **Settings ▸ AI** lists them;
**Forget** forgets every answer about that engine. Paths your solution never sends, such as `**/Secrets/**`, stay out whatever you answer, and a team file
can say which engines are allowed for the solution.

## Background work

Help builds, batch runs and scans run in the background. Their progress shows in Visual Studio's **Task Status
Center** (with **Cancel**), as a step line in the screen that started them, and for a batch as a chip in the Docs hub's
header. A batch that reaches your engine's usage limit pauses and says when it can resume.

## Questions

When ShinyDoc needs an answer (for example before replacing a file header written by hand), it uses Visual Studio's
prompt. **Don't ask again** answers are listed in **Settings ▸ Team and files**, where you can reset them.
