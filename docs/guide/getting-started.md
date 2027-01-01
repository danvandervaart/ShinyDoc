# Getting started

From installing ShinyDoc to your first documented member, in about ten minutes. You need Visual Studio 2026 and a C# or
Visual Basic solution; an AI engine is optional.

> Working in VS Code? See [Getting started in VS Code](getting-started-vscode.md).

## Install

ShinyDoc runs in **Visual Studio 2026**, version 18.13 or later (Community, Professional or Enterprise), with one of its .NET
workloads, such as **.NET desktop development**. They install .NET 10, which help sites and GitHub Copilot need.

1. Close Visual Studio.
2. Open the **ShinyDoc.vsix** file (double-click it). Visual Studio's extension installer opens: choose **Install**.
   If your organisation offers ShinyDoc through **Extensions ▸ Manage Extensions**, install it from there instead.
3. Start Visual Studio and open a solution.

ShinyDoc adds a **Shiny Doc** menu under **Extensions**, and a **Shiny Doc** submenu to the code window's right-click
menu.

> **Tip:** For AI you need one of these on the same computer, with your own sign-in: **Claude Code** (for Claude) or a
> **GitHub Copilot** subscription. You can add either later; everything else works without them.

## First run: turn on AI

The first time ShinyDoc starts, one small screen asks two things: which AI to use (Claude or GitHub Copilot), and, if you like,
how it should phrase your docs. If the AI is not signed in yet, choose **Sign in** right there ([how](welcome.md#sign-in)).
Choose **Turn on AI**, and you can document. **Not now** is fine too.

![Turn on AI](images/dialog-welcome.png "Which AI, and how it should phrase your docs")

Open it again any time from **Extensions ▸ Shiny Doc ▸ Set Up AI...** ([more](welcome.md)). The first line of that menu
says whether AI is on.

## Choosing an AI engine, or none

ShinyDoc works fully without AI: templates, Health, Review, spelling and help sites need no engine. If you chose **Not
now**, the first AI command you use asks the same questions again.

- To change the engine or its [model](welcome.md#the-model), or turn AI off (**None (AI is off)**), use **Settings ▸ AI**.
- Turning AI on covers the solution that is open. In any other solution ShinyDoc asks once before anything is sent
  ([the consent question](notifications.md#the-consent-question)).

## Your first comment

1. Open a C# or Visual Basic file and go to the line above a method that has no comment.
2. Type `///` (or `'''` in Visual Basic).
3. The comment is written: the summary, each parameter, the return value and the exceptions the method throws. While AI is on,
   AI writes it in a few seconds, and a grey note says so. While AI is off, your templates write it at once.

![The light bulb on a method without a comment](images/n1-editor-document.png "Document This in the light bulb, with its preview")

Two other ways to get it, with the caret on the method:

- Press **Ctrl+Shift+D**, or right-click and choose **Shiny Doc ▸ Document with AI...** (**Document This** while AI is off).
- Press **Ctrl+.** for the light bulb.

## Your first example

1. Put the caret on a method and press **Ctrl+Shift+D** while AI is on. While it is off, choose **Extensions ▸ Shiny Doc ▸
   Document with AI...**.
2. Tick **Include an example**.
3. Press **Enter**, or choose **Document**. If AI is still off, the popup first asks which AI to use and how it should
   phrase your docs, and the button is **Turn on AI and document**.

[More about Document with AI](howto-document.md#with-ai).

## Undo

Every change ShinyDoc makes to your code can be taken back:

- **Ctrl+Z** undoes a Document This, a light bulb action or a typed `///` comment in one step, and a whole
  **Document Project** or **Document Changed Files** run in one step too.
- **Document with AI...** is one undo step for the comment, and one more for the example if you ticked it.
- Everything applied from Review, and every AI change, is listed in **Docs hub ▸ Review ▸ History**, where **Revert**
  takes it back as long as the text is still what ShinyDoc wrote.
- Settings change only when you choose **Save**. **Earlier versions**, at the top right, brings back what was saved before.

## Where to go next

- [What ShinyDoc does](features.md): every feature in plain words.
- [Document a type, a file or a whole project](howto-document.md).
- [Check your documentation's health](howto-stale-comments.md) and fix what is outdated.
- [Build a help site](howto-build-site.md) from your comments.
