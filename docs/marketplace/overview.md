*ShinyDoc is an independent, free extension. Claude and Claude Code are trademarks of Anthropic; GitHub Copilot is a
trademark of GitHub; GhostDoc is a trademark of its owner. It is not affiliated with the makers of Sandcastle or DocFX.*

![ShinyDoc](images/lockup-shinydoc-on-light@2x.png)

# ShinyDoc: AI documentation for .NET

Write, keep and publish the documentation of your C# and Visual Basic code without leaving Visual Studio 2026.
ShinyDoc writes XML documentation comments from templates or with AI, checks your examples by compiling them, shows
what is missing or out of date with a fix for each problem, and builds and publishes your help website from your
comments and topics. Everything except the AI features works with AI switched off. With AI on, improvements to text a
person wrote wait in Review until you accept them, and every change can be undone.

**Works with GhostDoc, Sandcastle and DocFX.** It keeps the comments you have, converts a solution's GhostDoc settings and help
configurations, and builds with Sandcastle, DocFX or its own fast builder. **There is a version for VS Code too**, on Windows, Linux
and macOS: the two share their settings and help sites, so a team can use both.

![The Docs hub: documentation health of a solution, problems ranked with their fixes](images/hub-health.browncoat.png)

## What it does

- **Document as you write.** Document This (**Ctrl+Shift+D**), a comment written as you type `///`, and the actions
  for the element at the caret in Visual Studio's light bulb (**Ctrl+.**): document, sync with the signature, copy
  from the base member, exclude, move to an external file, and with AI improve and add an example.
- **Document with AI...** writes the comment of the element at the caret, with an example if you tick it. The first
  time, the same small popup asks which AI to use and how to phrase your docs.
- **See what needs doing.** **Health** says how much is documented and lists what is missing or outdated, most important
  first, each with its fix, with or without AI.
- **Decide on every proposal.** **Review** shows each proposed change as a diff per part, with the reason for it. Accept
  or reject per part (**Enter**, **Delete**), regenerate a proposal with an instruction, and revert later from History.

![Review: an improvement, part by part, with the reasons](images/hub-review-improve.browncoat.png)

- **Edit comments as fields.** The **Comment** tab shows the comment at the caret the way your help site will, with
  C# and Visual Basic syntax tabs, and lets you edit summary, parameters, returns, exceptions, remarks and example as
  fields; each change is one undo step.
- **Build and publish a help website.** The **Build Help Site** window has four tabs. **What to include** picks the projects, types and members.
  **Pages** holds the topics, their table of contents, media and tokens. **Build** builds the site,
  lists broken links, missing images and hidden drafts, and copies it to a folder,
  a file share or a local IIS folder. **Log** shows what the build did. A solution can have more than one site.
- **Three builders to choose from.** ShinyDoc's own is fast, and its pages work opened from disk and on any web server.
  Sandcastle also makes compiled help and Help Viewer packages. DocFX has the look of many open source projects.
  **Solution Settings ▸ Site builder** has a box for each: it says what the builder is good for and shows its page styles.
- **Eight page styles, in your colours.** From a compact datasheet to a book, with light and dark mode. ShinyDoc takes the
  colours and the logo from your website when you ask it to. A Word document with every page is one more tick.
- **A site that is easy to find your way in.** Every page has a menu of the whole site with the current page marked,
  breadcrumbs, and search. Guide pages have Previous and Next. The search of new sites shows types and guide pages first and
  forgives typing errors.

![Build Help Site, the Build tab: the last build, the problems on the site and Publish](images/helpsite-overview.browncoat.png)

- **One window for the solution.** **Solution Settings** has the title, logo and colours of your help site with a live
  preview, the templates, and how your comments read. It is kept with your code, so the whole team gets it.
- **Your own settings** are on one searchable page, with a tooltip that explains each one.
- **Coming from GhostDoc?** When a solution has GhostDoc help configurations, Build Help Site offers to convert them. The
  original files are only read.
- **Find anything** with the command palette (**Ctrl+Shift+Alt+D**): commands, every setting, the help site's tabs
  and Health categories.

## AI features

ShinyDoc works with **Claude** (through your own Claude Code) and **GitHub Copilot** (through your own Copilot
sign-in). It holds no keys and runs no AI inside Visual Studio.

- **Comments from facts in your code**: what a method calls, returns and throws, and how it is used.
- **Improve with AI** and a **consistency pass** over a type's members, each change with its reason (grammar, clarity,
  consistency, terminology, accuracy), always through Review.
- **Compile-checked examples**: written, compiled against each target framework of your project, repaired when they
  do not compile, and only then inserted.
- **"Does it still fit?"**: asks whether a comment still describes the code, tag by tag; changes nothing.
- **Batch runs** over a project, a namespace, the files you changed or what Health lists, from the templates or
  with AI. You see how many comments it is and about how long it takes. What AI writes waits in Review.
- **Ask your docs**: questions about your API answered from your comments and help topics, with the sources each
  answer used; documentation only unless you include code.

![Ask: an answer with its sources](images/hub-ask.browncoat.png)

- **Build Help Site**: topic drafts (outline first, links checked, samples compiled), namespace summaries, and
  clearer wording for your pages.
- **Style guide** in plain words, and **templates taught by example**.

Usage is shown in requests and tokens; the engines run on your own subscriptions.

## Privacy

ShinyDoc collects nothing: no telemetry, no usage or crash reports, no accounts, and no server of its own to contact.
When it starts Claude Code or its Copilot helper, it switches those tools' own telemetry off for the processes it
starts.

- **AI is opt-in.** Nothing is sent until you pick an engine and, for each solution, agree. ShinyDoc asks once per kind
  of data: settings and rule text, names, documentation, code. The answer is yours alone and never goes into the
  repository.
- **Only the actions you start call a model.** Scans, hovers and the light bulb's list never do. Ghost text, off by
  default, asks when you type `///`.
- **What is sent** is what the action needs: for a comment, the element's code with its context (the containing type by
  default) and your style guide. Ask sends documentation only, unless you include code. Secrets found in the code are
  blanked first; this is on by default, and a team can enforce it.
- **You can check it.** Every AI result says what was sent for it: the kind of data, how many files and elements, the
  size, and how many secrets were blanked. An optional log on your computer keeps each request as it was sent.
- **Your team can set limits** for everyone: which engines are allowed, and which files are never sent.
- **Requests go only to the engine you chose**, through your own Claude Code or Copilot sign-in. History (90 days),
  usage and caches stay on your computer.

The only other network use is started by you or asked about first: the Copilot runtime download, the help builder's
packages on the first help build, and the check of external links. The full statement:
[PRIVACY](https://github.com/danvandervaart/ShinyDoc/blob/main/PRIVACY.md).

## Themes and accessibility

ShinyDoc's windows come in four themes. The **Theme** box at the top left of every ShinyDoc window changes the theme at
once. Visual Studio's own chrome and editor keep Visual Studio's theme.

| Theme | |
|---|---|
| **Browncoat (Warm dark)** | Leather, brass and rust — Serenity's cockpit at night |
| **Alliance (Light)** | Clean, cold and clinical |
| **Classic (VS dark)** | The original Visual Studio dark look |
| **Blend in (Follow Visual Studio)**, the default | Visual Studio's own colours, changing when its theme does |

![The Comment tab in Browncoat, Alliance, Classic and high contrast](images/themes.png)

When Windows or Visual Studio runs a high-contrast theme, ShinyDoc follows it, whatever theme you picked. Every screen
is built for the keyboard and for screen readers (each control has a name, Tab follows the reading order, focus is
always visible); text keeps at least 4.5:1 contrast in every theme, and the windows stay sharp from 100% to 200%
display scale.

## Requirements

- Visual Studio 2026 (18.13 or later), Community, Professional or Enterprise, on x64 or Arm64.
- For AI (optional), one of:
  - Claude: Claude Code, installed; you can sign in from ShinyDoc.
  - GitHub Copilot: a Copilot subscription (signing in from ShinyDoc needs the GitHub Copilot CLI), and the .NET 10
    runtime, which every .NET workload of Visual Studio 2026 installs
    (on Arm64: the x64 .NET 10 runtime). ShinyDoc downloads the Copilot runtime on first use, after asking.
- For the help website: .NET 10 or later for ShinyDoc's own builder and DocFX; every .NET workload of Visual Studio 2026 installs
  it. Sandcastle and DocFX are downloaded from nuget.org on the first build with them, or from a package source you set for
  machines without internet.
- For the command line on a build server: the .NET SDK, version 10 or later. Visual Studio 2026 or its Build Tools only for
  Sandcastle and for projects that nothing else can build.

## Learn more

The [user guide](https://danvandervaart.github.io/ShinyDoc/) describes every screen, and its
[tutorials](https://danvandervaart.github.io/ShinyDoc/html/tutorials.htm) go from the first comment to a published site. The guide is also in
the extension (**Extensions ▸ Shiny Doc ▸ Documentation**). The version for VS Code:
[downloads](https://github.com/danvandervaart/ShinyDoc/releases/latest). Questions and problems:
[issues](https://github.com/danvandervaart/ShinyDoc/issues).
