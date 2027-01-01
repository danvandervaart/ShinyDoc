# Visual Studio and VS Code side by side

ShinyDoc comes in two versions: one for **Visual Studio 2026** and one for **VS Code**. They write the same comments, have the same
windows and read the same settings. Two ships, one crew: a team can use both on one solution.

**For example:** you pick the page style of the help site in Visual Studio and commit the `.shinydoc` folder. A colleague opens the
solution in VS Code on a Mac, presses **Build**, and gets the same site.

## Which one do I install?

| | Visual Studio | VS Code |
|---|---|---|
| **Version** | Visual Studio 2026, 18.13 or later | VS Code 1.106 or later |
| **Runs on** | Windows, x64 and Arm64 | Windows, Linux and macOS, x64 and Arm64 |
| **The file** | `ShinyDoc.vsix` | `shinydoc-vscode.vsix` |
| **Start here** | [Getting started](getting-started.md) | [Getting started in VS Code](getting-started-vscode.md) |

You can install both on one computer. Your own settings and your AI choice then count in both.

## Where is it?

This guide names the menus of Visual Studio. In VS Code, look here:

| This guide says | In VS Code |
|---|---|
| **Extensions ▸ Shiny Doc ▸ ...** | The **ShinyDoc icon in the left bar**, or **F1** and the command's name |
| The code window's right-click menu **▸ Shiny Doc** | Right-click in the code **▸ ShinyDoc**; the ShinyDoc button at the top right of a file has the same |
| A right-click in Solution Explorer | The list in the left bar: **Batch Run...**, **Document Project**, **Document Changed Files** |
| The light bulb (**Ctrl+.**) | The same (**Cmd+.** on a Mac); every action starts with *ShinyDoc:* |
| **Ctrl+Shift+D** | No key of its own: give **Document This** one in **Preferences: Open Keyboard Shortcuts** |
| **Ctrl+Shift+Alt+D**, the command palette | The same (**Cmd+Shift+Alt+D** on a Mac) |
| A tool window or a dialog | A tab |
| An InfoBar | A message at the bottom right; one that has gone is behind the bell |
| The Error List | The **Problems** panel |
| The **ShinyDoc** pane of the Output window | **View ▸ Output**, then *ShinyDoc* in the list |

## What is different

- **Undo.** In VS Code, a run over more than 20 files has the button **Undo all** in its last message. Files you changed since
  stay as they are.
- **Ctrl+Shift+D** is free in VS Code, because ShinyDoc takes no key you may be used to.
- **Sandcastle needs Windows.** On Linux and macOS, build with ShinyDoc's own builder or DocFX
  ([more](compatibility.md#sandcastle)).
- **Old .NET Framework web projects** load on Windows only, with Visual Studio or its Build Tools installed.
- **WSL, containers and remote computers.** Open the folder there with VS Code's own extension for it. ShinyDoc then runs beside
  the code.

## What they share

| What | Where it is | Who has it |
|---|---|---|
| Templates, style guide, team settings, dictionary, help sites | `.shinydoc\` beside the solution | Everyone, once you commit it |
| Your own settings, in every solution | Your user folder | You, in both editors |
| Your yes or no to sending code to an AI | Your user folder, outside the solution | You only |

See [Share settings with your team](howto-share-settings.md) and [settings scopes](concepts.md#settings-scopes-and-locks).
