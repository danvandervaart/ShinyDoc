# Getting started in VS Code

From installing ShinyDoc to your first documented member, in Visual Studio Code on Windows, Linux or macOS. You need a C# or
Visual Basic solution and the .NET SDK; an AI engine is optional.

> Working in Visual Studio 2026? Board by the other ramp: [Getting started](getting-started.md).

## What you need

- **VS Code 1.106 or later**, on Windows, Linux or macOS, x64 or Arm64. Linux and macOS are new: our own tests ran on Windows, and only the site builder on Linux
  so far, so [tell us](https://github.com/danvandervaart/ShinyDoc/issues) when something is off there.
- **The .NET SDK**, as for any C# work. ShinyDoc itself runs on .NET 10 or later. When your computer has none, Microsoft's .NET
  Install Tool, which is installed with ShinyDoc, gets it.
- **For AI, one of:** Claude Code, or a GitHub Copilot subscription. You can add either later.

## Install

1. Download `shinydoc-vscode.vsix` from the [latest release](https://github.com/danvandervaart/ShinyDoc/releases/latest).
2. In VS Code, open **Extensions**, choose **...** at the top of that view, then **Install from VSIX...**, and pick the file.
3. Open the folder of your solution. When VS Code asks whether you trust it, say yes if you do: ShinyDoc works in trusted folders
   only, because a project can run programs while it loads.

A folder with several solutions? ShinyDoc asks once which one to use. **Choose Solution...** in its list changes that.

## Find your way around

![ShinyDoc's list in the left bar of VS Code](images/vscode-left-bar.png "The icon in the left bar: everything ShinyDoc can do")

- **The ShinyDoc icon in the left bar** lists everything ShinyDoc can do. Its first line says whether AI is on.
- **Right-click in the code ▸ ShinyDoc** has the commands for the type or member at the caret.
- **The status bar** at the bottom says the same as that first line. Click it to set up AI, or to hear what is missing.
- **Ctrl+Shift+Alt+D** (on a Mac **Cmd+Shift+Alt+D**) opens ShinyDoc's own [command palette](palette.md).
- **F1**, then *ShinyDoc*, finds every command in VS Code's palette.

## Turn on AI, or don't

Click **ShinyDoc** in the status bar. One small screen asks which AI writes your comments, Claude or GitHub Copilot, and how it
should phrase them ([more](welcome.md)). Without AI, your templates write the comments, and everything except the AI commands works.

![Set up AI in VS Code](images/vscode-set-up-ai.png "Which AI, and how it should phrase your docs")

## Your first comment

1. Open a C# or Visual Basic file and go to the line above a method that has no comment.
2. Type `///` (or `'''` in Visual Basic).
3. ShinyDoc writes the comment: AI in a few seconds when it is on, your templates at once when it is off.

One Undo takes it back. Microsoft's C# extension writes an empty comment at the same place; ShinyDoc fills it.

## The windows

Docs Hub, Batch Run, Build Help Site, Solution Settings and Settings open as tabs. They are the same windows as in Visual Studio, so
every page of this guide counts for both.

![The Docs Hub in VS Code](images/vscode-docs-hub.png "The Docs Hub beside your code: the comment as your readers see it")

> **Tip:** Press **Save** before you close all of VS Code. Closing one ShinyDoc tab asks whether to save; VS Code gives an extension
> no chance to ask when the whole window closes.

## Next

- [Your first comments](tutorial-first-comments.md): a short tutorial, with and without AI.
- [Visual Studio and VS Code side by side](editors.md): where each command is, and what differs.
- [Troubleshooting in VS Code](troubleshooting.md#vs-code).
