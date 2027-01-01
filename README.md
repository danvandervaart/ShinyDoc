<p align="center">
  <img src="docs/social-preview.png" alt="ShinyDoc: AI documentation for .NET, in Visual Studio and VS Code" width="820">
</p>

<p align="center">
  <a href="../../releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/danvandervaart/ShinyDoc?label=download&color=c98c3c"></a>
  <img alt="Visual Studio 2026" src="https://img.shields.io/badge/Visual%20Studio-2026-68217A">
  <img alt="VS Code 1.106 or later" src="https://img.shields.io/badge/VS%20Code-1.106%2B-0078d4">
  <img alt="Free, MIT licence" src="https://img.shields.io/badge/price-free%20(MIT)-2ea44f">
  <a href="https://danvandervaart.github.io/ShinyDoc/"><img alt="User Guide" src="https://img.shields.io/badge/docs-User%20Guide-c98c3c"></a>
</p>

<p align="center">
  <a href="../../releases/latest/download/ShinyDoc.vsix"><b>Download for Visual Studio</b></a> ·
  <a href="../../releases/latest/download/shinydoc-vscode.vsix"><b>Download for VS Code</b></a> ·
  <a href="https://danvandervaart.github.io/ShinyDoc/"><b>User Guide</b></a> ·
  <a href="docs/guide/tutorials.md"><b>Tutorials</b></a> ·
  <a href="../../issues/new/choose"><b>Report a bug</b></a> ·
  <a href="../../issues/new/choose"><b>Request a feature</b></a>
</p>

# ShinyDoc

**Documentation for your .NET code, written where you write the code.** ShinyDoc writes the XML comments of your C# and
Visual Basic, tells you when one no longer fits, and turns them into a help website. It does that from templates, or with
your own Claude or GitHub Copilot. It's dressed in the same **Firefly / Serenity** theme as its sister ship,
[ShinyClaude](https://github.com/danvandervaart/ShinyClaude).

There are two versions: for **Visual Studio 2026**, and for **VS Code** on Windows, Linux and macOS. And it gets along with what
you already have: **GhostDoc**, **Sandcastle** and **DocFX**.

> This repository is ShinyDoc's public home: downloads, the user guide, tutorials, release notes, bug reports and feature
> requests.

## Contents

- [Features](#features)
- [A look around](#a-look-around)
- [Works with](#works-with)
- [Requirements](#requirements)
- [Install and first run](#install-and-first-run)
- [Documentation](#documentation)
- [FAQ](#faq)
- [Getting help](#getting-help)
- [Privacy](#privacy)
- [Changelog](CHANGELOG.md)

## Features

| | |
|---|---|
| **Type `///`, get a comment** | Summary, parameters, return value and the exceptions the code throws. AI writes it in seconds, or your templates at once. |
| **Claude or GitHub Copilot, or neither** | It uses the sign-in you already have. No keys, no extra account. Everything but the AI commands works with AI off. |
| **Examples that compile** | AI writes an example, ShinyDoc compiles it for your project, and one that doesn't compile never gets in. |
| **Health** | How much is documented, what is missing and what no longer fits, each problem with its fix. |
| **Review before it lands** | Batch runs and improvements wait as proposals: old beside new, with the reason. Accept them one by one or a thousand at once. |
| **Outdated comments show themselves** | Rename a parameter and the comment that still has the old name is marked, with the fix in the light bulb. |
| **Whole solutions in one run** | A file, a project, the solution, or only the files you changed in Git or Subversion. |
| **Ask your docs** | Questions about your API, answered from your own comments and pages, with links to the sources. |
| **A help site, built in** | Every type and member, your own pages, search that forgives typos, light and dark. Works from disk and on any web server. |
| **Three builders, eight page styles** | ShinyDoc's own fast one, Sandcastle or DocFX. Take colours and logo from your website with one button. |
| **Word, Markdown and compiled help** | A Word document with every page, Markdown files, and with Sandcastle also `.chm`. |
| **Your team's way** | Templates, style guide, dictionary and help sites live in one folder beside the solution. Commit it, and everybody has them, in both editors. |
| **A site that updates itself** | One button, **Set up a build server**, and GitHub or Azure builds the site after every push, so it always matches the code. [How it works](docs/guide/howto-build-server.md). Tried on GitHub, on Linux. |
| **Themes** | Browncoat, Alliance and Classic, or blend in with the editor's own colours. |
| **No telemetry** | ShinyDoc collects nothing, and every AI answer says what was sent for it. |

## A look around

<table>
  <tr>
    <td width="50%"><img src="docs/guide/images/hub-health.png" alt="Health"><br><sub><b>Health.</b> What is documented, what isn't, and a fix for each problem.</sub></td>
    <td width="50%"><img src="docs/guide/images/hub-review-improve.png" alt="Review"><br><sub><b>Review.</b> Every change, part by part, with the reason for it.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/guide/images/vscode-review.png" alt="ShinyDoc in VS Code"><br><sub><b>The same in VS Code.</b> The windows are tabs there.</sub></td>
    <td><img src="docs/guide/images/solution-builder-portal.png" alt="Page styles"><br><sub><b>Page styles.</b> Pick one from pictures of a real site.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/guide/images/hub-ask.png" alt="Ask"><br><sub><b>Ask.</b> Answers from your own docs, with their sources.</sub></td>
    <td><img src="docs/guide/images/dialog-batch.png" alt="Batch run"><br><sub><b>Batch run.</b> Where, what to do, which code, and how.</sub></td>
  </tr>
</table>

More pictures of every screen are in the [User Guide](https://danvandervaart.github.io/ShinyDoc/), which is itself a help site
made with ShinyDoc.

## Works with

| | |
|---|---|
| **GhostDoc** | Your comments stay as they are. ShinyDoc converts a solution's help configurations, settings and dictionary, and only reads the original files. [Move from GhostDoc](docs/guide/tutorial-from-ghostdoc.md) |
| **Sandcastle** | Build with the Sandcastle Help File Builder for compiled help (`.chm`), Help Viewer packages and MAML topics. Windows only. |
| **DocFX** | Build with DocFX for the look many open source projects have. |
| **Visual Studio and VS Code** | The same comments, windows, settings and sites in both. [Side by side](docs/guide/editors.md) |
| **C# and Visual Basic** | In .NET and .NET Framework projects. |

The details: [Works with GhostDoc, Sandcastle and DocFX](docs/guide/compatibility.md).

## Requirements

| | Visual Studio | VS Code |
|---|---|---|
| **Editor** | Visual Studio 2026, 18.13 or later: Community, Professional or Enterprise | VS Code 1.106 or later |
| **System** | Windows, x64 or Arm64 | Windows, Linux or macOS, x64 or Arm64 |
| **.NET** | .NET 10, which every .NET workload installs, for help sites and GitHub Copilot | The .NET SDK |

**For AI (optional), one of:** Claude Code with your own account, or a GitHub Copilot subscription.

Linux and macOS are new. Our own tests run on Windows, and the site builder is tried on Linux, so reports from there are extra welcome.

## Install and first run

**Visual Studio**

1. Download [`ShinyDoc.vsix`](../../releases/latest/download/ShinyDoc.vsix), close Visual Studio and double-click the file.
2. Open a solution. ShinyDoc asks which AI to use; **Not now** is a fine answer.
3. Type `///` above a method, or press **Ctrl+Shift+D**.

**VS Code**

1. Download [`shinydoc-vscode.vsix`](../../releases/latest/download/shinydoc-vscode.vsix). In **Extensions**, choose **... ▸ Install
   from VSIX...**.
2. Open the folder of your solution, and trust it.
3. Type `///` above a method. The **ShinyDoc icon in the left bar** has the rest.

Each release names the SHA-256 of both files.

## Documentation

| Read it | Covers |
|---|---|
| **[User Guide (web)](https://danvandervaart.github.io/ShinyDoc/)** | The whole guide as a help site, with search. |
| **[User Guide (Markdown)](docs/guide/index.md)** | The same guide, readable right here on GitHub. |
| [Getting started in Visual Studio](docs/guide/getting-started.md) · [in VS Code](docs/guide/getting-started-vscode.md) | Installing, turning on AI or not, and your first comment. |
| **Tutorials:** [1. Your first comments](docs/guide/tutorial-first-comments.md) · [2. Document a whole solution](docs/guide/tutorial-whole-solution.md) · [3. Build and publish a help site](docs/guide/tutorial-help-site.md) · [4. Move from GhostDoc](docs/guide/tutorial-from-ghostdoc.md) | Step by step, from the first comment to a published site. |
| [How-to articles](docs/guide/index.md#how-to-articles) | One task each: style guide, templates, spelling, publishing, sharing with your team. |
| [What ShinyDoc does](docs/guide/features.md) · [Concepts](docs/guide/concepts.md) | Every feature in plain words, and the ideas behind them. |
| [The screens](docs/guide/index.md#reference-the-screens) | Every window, part by part. |
| [A site that updates itself](docs/guide/howto-build-server.md) | Let GitHub or Azure build it after every push. |
| [The command line](docs/guide/howto-command-line.md) | Building and publishing on a build server. |
| [Troubleshooting and FAQ](docs/guide/troubleshooting.md) | What each message means and what to do about it. |
| [Changelog](CHANGELOG.md) | What's new in each release. |
| [Third-party notices](THIRD-PARTY-NOTICES.md) | The open-source components in the extensions. |

## FAQ

**Do I need AI?**
No. Without it, templates write the comments, and Health, spelling and help sites all work.

**Do I need an API key?**
No. ShinyDoc uses Claude Code or GitHub Copilot with the sign-in you have there. It never sees your password or a key.

**Does AI change my code?**
It writes comments, never your code. New comments you ask for one at a time go in directly. Batch runs, and changes to what a
person wrote, wait in Review until you accept them. All of it can be undone.

**I use GhostDoc. Can I switch?**
Yes, and you can try it beside GhostDoc first. [Tutorial 4](docs/guide/tutorial-from-ghostdoc.md) walks you through it.

**Can I keep my Sandcastle or DocFX site?**
Yes. Choose that builder in Solution Settings. You can change it later; pages, colours and addresses stay.

**Half my team is on VS Code. Does that work?**
Yes. Both versions read the same `.shinydoc` folder beside the solution.

**Is the Firefly theme going to get in my way?**
No. ShinyDoc starts in your editor's own colours. Browncoat is one click away, in the **Theme** box of every window.

**Is the source here?**
No. This repository has the downloads and the documentation.

## Getting help

- **Found a bug?** [Open a bug report](../../issues/new/choose).
- **Have an idea?** [Request a feature](../../issues/new/choose).
- **Found a security problem?** Please don't open a public issue. See [SECURITY.md](SECURITY.md).

More in [SUPPORT.md](SUPPORT.md).

## Privacy

ShinyDoc collects nothing: no telemetry, no crash reports, no accounts, and no server of its own. AI requests go to the engine you
chose, under your own account, after you agreed for that solution. Files on your **Files never sent** list stay home, passwords and
keys found in the code are blanked first, and every answer says what was sent.

The full statement: [PRIVACY.md](PRIVACY.md).

---

<p align="center"><i>Document responsibly. Keep flyin'.</i></p>

<sub>ShinyDoc is an independent extension under the [MIT licence](LICENSE). It isn't made by or affiliated with Anthropic, GitHub,
Microsoft, or the makers of GhostDoc, Sandcastle or DocFX. Claude and Claude Code are trademarks of Anthropic. GitHub and GitHub
Copilot are trademarks of GitHub. Visual Studio and VS Code are trademarks of Microsoft. GhostDoc is a trademark of its owner. Firefly
is a trademark of its respective owners, and the theme here is an affectionate fan tribute.</sub>
