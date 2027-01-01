# ShinyDoc user guide

Write, keep and publish the documentation of your C# and Visual Basic code, in [Visual Studio 2026](getting-started.md) and in
[VS Code](getting-started-vscode.md). ShinyDoc [works with GhostDoc, Sandcastle and DocFX](compatibility.md).

You get XML documentation comments from templates or AI, compile-checked examples, a health view of what is missing or out of date,
and a help website built from your comments and your own pages. Everything works with AI switched off; with AI on, what a person wrote
changes only after you accept it.

**For example:** put the caret on a method and press **Ctrl+Shift+D**. ShinyDoc writes its comment.

> **Tip:** The pictures in this guide show ShinyDoc in its Browncoat theme, with a fictional sample library, the Pelican
> Parcel SDK. Yours starts in Visual Studio's own colours; you can [pick another theme](howto-theme.md).

## Start here

- **[Getting started](getting-started.md)**: install, turning on AI (or not), your first
  Document This, and undo. In VS Code, start with [Getting started in VS Code](getting-started-vscode.md).
- **[Tutorials](tutorials.md)**: your first comments, a whole solution, a help site, and moving from GhostDoc, step by step.
- **[What ShinyDoc does](features.md)**: every feature in plain words, with links to the how-tos.
- **[Visual Studio and VS Code side by side](editors.md)**: where each command is, and what differs.
- **[Works with GhostDoc, Sandcastle and DocFX](compatibility.md)**: what ShinyDoc does with what you have.
- **[Troubleshooting and FAQ](troubleshooting.md)**: when something does not work, and common questions.

## Tutorials

1. [Your first comments](tutorial-first-comments.md)
2. [Document a whole solution](tutorial-whole-solution.md)
3. [Build and publish a help site](tutorial-help-site.md)
4. [Move from GhostDoc](tutorial-from-ghostdoc.md)

## How-to articles

Step-by-step answers to "how do I ...?".

**Writing and maintaining comments**

- [Document a member, a type, a file or a whole project](howto-document.md)
- [Document only the files you changed](howto-changed-files.md)
- [Fix comments that no longer match the code](howto-stale-comments.md)
- [Add a code example with AI](howto-add-example.md)
- [Improve a comment](howto-improve-comment.md)
- [Review and accept AI proposals](howto-review-proposals.md)
- [Leave code out, or mark it as developer docs](howto-exclude.md)
- [Move comments to an external file](howto-external-file.md)

**Templates and style**

- [Set your team's style guide](howto-style-guide.md)
- [Customise a template](howto-customise-template.md)
- [Teach a template by example](howto-teach-template.md)

**Using your docs**

- [Ask a question about your docs](howto-ask.md)
- [Check spelling and add words](howto-spelling.md)

**Help sites**

- [Build a help site](howto-build-site.md)
- [Publish it](howto-publish-site.md)
- [Choose what is and isn't published](howto-choose-published.md)
- [Let GitHub or Azure build it](howto-build-server.md)
- [Use ShinyDoc from the command line](howto-command-line.md)

**Teams, settings and privacy**

- [Share settings with your team](howto-share-settings.md)
- [Convert a solution's GhostDoc settings](howto-import-ghostdoc.md)
- [Keep code away from AI](howto-never-send.md)
- [See and clear what was sent](howto-request-log.md)
- [Change the theme](howto-theme.md)

## Concepts

The ideas behind the screens, in [Concepts](concepts.md):
[templates and rules](concepts.md#templates-and-rules) ·
[settings scopes and locks](concepts.md#settings-scopes-and-locks) ·
[how AI is used](concepts.md#how-ai-is-used) ·
[the review queue](concepts.md#the-review-queue) ·
[Health](concepts.md#health) ·
[help-site profiles](concepts.md#help-site-profiles).

## Where to find ShinyDoc

> **In VS Code**, everything is behind the **ShinyDoc icon in the left bar** ([where is it?](editors.md#where-is-it)). This list is
> for Visual Studio.

- **Extensions ▸ Shiny Doc**: the product menu. At the top it says [whether AI is on](welcome.md); below are Document
  with AI (Document This while AI is off) and the other documentation commands, Batch Run, the Docs hub, the command
  palette, Build Help Site, Solution Settings, Settings, Set Up AI and this guide (**Documentation**).
- **The code window's right-click menu ▸ Shiny Doc**: the commands for the element at the caret, such as **Document
  with AI...** (**Document This** while AI is off), **Add Example** and **Edit the Template for This**, with the **Comments** and **Spelling** submenus.
- **Solution Explorer**: on the solution, **Batch Run...**, **Document Changed Files**, **Build Help Site**, **Check
  Spelling in Solution** and **ShinyDoc Settings...**; on a project, **Batch Run...**, **Document Project** and **Check Spelling**; on files and
  folders, **Check Spelling**.
- **The light bulb** (**Ctrl+.**) in the code: everything you can do for the element at the caret.
- **The Docs hub**: one tool window with four tabs, Health, Review, Comment and Ask.
- **The command palette** (**Ctrl+Shift+Alt+D**): finds any command, setting or section by name.
- **How this works**, beside the **Theme** box of every ShinyDoc window: opens this guide at the page about that window. Point at
  a button or a box to read what it does.

## Reference: the screens

One page per screen, with every part of it.

| Page | What it covers |
|---|---|
| [Editor](editor.md) | The light bulb, documentation and spelling findings, the `///` trigger and ghost text |
| [Docs hub: Health](hub-health.md) | Coverage and problems, ranked, with their fixes; "Does it still fit?" |
| [Docs hub: Review](hub-review.md) | Every proposed change, per part; the session's queues; History; Usage; the request log |
| [Docs hub: Comment](hub-comment.md) | The comment at the caret: preview, fields, XML; AI actions; what was sent |
| [Docs hub: Ask](hub-ask.md) | Questions about your API, answered from your docs, with sources |
| [Batch run](batch-run.md) | Documenting many elements at once |
| [Solution Settings](solution-settings.md) | What belongs to the solution: the help site's title, logo, colours and builder, the templates, how comments read, the tags; sharing it |
| [Build Help Site](help-site.md) | What builds your help website, what is in it, its pages, build and log; the command line |
| [Settings](settings.md) | What is yours: AI, the theme, the editor |
| [Style guide assistant](style-guide.md) | Describe how your docs should read; add a rule by describing it |
| [Teach a template by example](howto-teach-template.md) | A template from a few comments you like |
| [Command palette](palette.md) | Everything by name |
| [Set up AI](welcome.md) | Turn on AI and say how it should phrase your docs |
| [Settings bundles](import-and-share.md) | Share settings, or keep a backup |
| [Notifications and progress](notifications.md) | InfoBars, the consent question, background work |

## Keyboard shortcuts

| Keys | What it does |
|---|---|
| `///` or `'''` | Writes the comment of the element below: AI while it is on, else your templates |
| **Ctrl+Shift+D** | Document with AI while AI is on; Document This, from the templates, while it is off |
| **Ctrl+Shift+Alt+D** | Opens the command palette |
| **Ctrl+.** | Visual Studio's light bulb, with ShinyDoc's actions for the element at the caret |
| **Tab** / **Esc** | Accepts or dismisses ghost text after `///`; **Esc** also stops AI while it writes a typed comment |

Every other command can be bound in Visual Studio's keyboard options; the palette's **Change shortcut...** opens them.

Inside ShinyDoc's windows:

| Where | Keys |
|---|---|
| Every dialog | **Esc** cancels |
| Document with AI | **Enter** starts it |
| [Review](hub-review.md) | **Up** and **Down** move, **Enter** accepts, **Delete** rejects, **Space** includes or leaves out a part |
| [Command palette](palette.md) | **Up** and **Down** move, **Enter** runs, **Esc** closes |
| [Settings](settings.md) | **Ctrl+S** saves, **Esc** clears the search |
| [CSS and JavaScript](solution-settings.md#css-and-javascript) | **Tab** and **Shift+Tab** indent and outdent; **Esc**, then **Tab** leaves the box |
| [Build Help Site](help-site.md), the **Pages** tab | **Alt+Up** and **Alt+Down** move a page, **Alt+Left** and **Alt+Right** outdent and indent, **Delete** removes |

## Accessibility

- **Keyboard:** every control can be reached with **Tab** and **Shift+Tab** in reading order, and the focused control
  always shows an outline in the theme's accent colour.
- **Screen readers:** every button, box, list and tree item has a name (an icon button says what it does, a list row
  reads its element and state).
- **Contrast:** text keeps at least 4.5:1 against its background in every theme, and borders of boxes and focus marks
  3:1. When Windows or Visual Studio runs a **high-contrast** theme, ShinyDoc's windows use its colours, whatever theme
  you picked.
- **Display scale:** ShinyDoc's icons and pictures are drawn, not bitmaps, so they stay sharp at 100%, 150% and 200%.

## Privacy, in short

No telemetry, no accounts, no AI keys. AI requests go only to the engine you choose, with your own sign-in, after you
agree for each solution; files on the never-send list and secrets in your code never leave your computer, and every
result says what was sent. The full statement is in the privacy notice (**Settings ▸ About ▸ Privacy statement**); the details
are in [How AI is used](concepts.md#how-ai-is-used).
