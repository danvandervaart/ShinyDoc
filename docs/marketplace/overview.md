*ShinyDoc is an independent, free extension. Claude and Claude Code are trademarks of Anthropic; GitHub Copilot is a
trademark of GitHub; GhostDoc is a trademark of its owner. It is not affiliated with the makers of Sandcastle or DocFX.*

![ShinyDoc](images/lockup-shinydoc-on-light@2x.png)

# ShinyDoc: AI documentation for .NET

**Nobody became a developer to write `<param name="id">The id.</param>`.** ShinyDoc writes your XML comments, tells you when one
has stopped being true, and turns the lot into a help website you'd be happy to send to a customer. All without leaving Visual
Studio 2026, for C# and Visual Basic.

It writes from templates, or with your own **Claude** or **GitHub Copilot**. No keys, no extra account, no telemetry. And it's free.

![The Docs hub: documentation health of a solution, problems ranked with their fixes](images/hub-health.browncoat.png)

## Same shipyard as ShinyClaude

ShinyDoc is the sister ship of [ShinyClaude](https://marketplace.visualstudio.com/items?itemName=Keep-Flying.ShinyClaudeVS), and
it has the same *Firefly* heart. Take the helm in **Browncoat**, all leather, brass and rust. Or go **Alliance**: clean, cold and
clinical, and we won't tell anyone. Not a fan? It starts in Visual Studio's own colours, so your boss never has to know.

## Type `///`. That's the tutorial.

- **A comment appears.** Summary, parameters, return value, and the exceptions your code throws. Or press **Ctrl+Shift+D**.
- **Examples that compile.** AI writes the example, ShinyDoc compiles it against your project, and one that doesn't compile never
  gets in.
- **Comments that fib get caught.** Rename a parameter and the comment that still has the old name is marked, with the fix in the
  light bulb (**Ctrl+.**).
- **Your words stay yours.** What AI wants to change in text a person wrote waits in Review until you say yes. Every change can be
  undone.

## A thousand undocumented methods? Put the kettle on.

- **Health** says how much is documented, what's missing and what no longer fits. Worst first, each with its fix.
- **Batch runs** take on a project, a namespace, or only the files you changed. You see how many comments it is, and about how long
  it takes, before it starts.
- **Review** shows old beside new, with the reason. Accept them one at a time, or all at once if you're feeling lucky. History takes
  them back if you weren't.

![Review: an improvement, part by part, with the reasons](images/hub-review-improve.browncoat.png)

## A help site people will actually read

- **Press Build, get a website.** Every type and member, your own guide pages, a menu of the whole site, light and dark mode, and a
  search that forgives typos. It works opened from disk and on any web server.
- **Eight page styles**, from a compact datasheet to a book. ShinyDoc can take the colours and the logo from your website, so it
  looks like somebody planned it.
- **A site that updates itself.** **Set up a build server** adds what GitHub or Azure needs to your repository. The site is then
  built and checked after every push, while you do something more fun.
- **Three builders.** ShinyDoc's own fast one, **Sandcastle** for compiled help, or **DocFX** for the look many open source projects
  have. Change your mind later; your pages stay.
- **Broken links and missing images are listed** before your readers find them. Then publish to a folder, a file share or IIS.
- **Word, too.** One tick makes a Word document with every page, for whoever still asks for one.

![Build Help Site, the Build tab: the last build, the problems on the site and Publish](images/helpsite-overview.browncoat.png)

## Ask your docs

"How do I cancel an order?" ShinyDoc answers from your own comments and help pages, and shows the sources. If the answer is bad,
you've just found out which comment to fix.

![Ask: an answer with its sources](images/hub-ask.browncoat.png)

AI can also draft guide pages and namespace summaries, check whether a comment still fits its code, and even out the wording of a whole
type. Show it your style guide in plain words, and it writes the way you do. AI off? Everything but the AI commands still works.

## Bring your crew

- **Coming from GhostDoc?** Your comments stay as they are. ShinyDoc converts a solution's settings and help configurations, and
  only reads the original files.
- **Half the team on VS Code?** There's a version for it, on Windows, Linux and macOS. Both share the same settings and help sites.
- **One way of writing.** Templates, style guide, dictionary and sites live in a folder beside your solution. Commit it, and
  everybody has them.

## Privacy: we don't want your code

The jokes stop here. ShinyDoc collects nothing: no telemetry, no usage or crash reports, no accounts, and no server of its own.

- **AI is opt-in.** Nothing is sent until you pick an engine and, for each solution, agree, for each kind of data. The answer is yours alone
  and never goes into the repository.
- **Requests go only to the engine you chose**, through your own Claude Code or Copilot sign-in. They count towards your own
  subscription.
- **What is sent** is what the action needs: for a comment, the element's code with its context and your style guide. Ask sends
  documentation only, unless you include code. Secrets found in the code are blanked first; this is on by default.
- **You can check it.** Every AI result says what was sent for it, and an optional log on your computer keeps each request.
- **Your team can set limits** for everyone: which engines are allowed, and which files are never sent.

The only other network use is started by you or asked about first: the Copilot runtime, the help builders' packages, the colours and
logo of your website, and the check of external links. The full statement:
[PRIVACY](https://github.com/danvandervaart/ShinyDoc/blob/main/PRIVACY.md).

## Themes and accessibility

| Theme | |
|---|---|
| **Browncoat (Warm dark)** | Leather, brass and rust — Serenity's cockpit at night |
| **Alliance (Light)** | Clean, cold and clinical |
| **Classic (VS dark)** | The original Visual Studio dark look |
| **Blend in (Follow Visual Studio)**, the default | Visual Studio's own colours, changing when its theme does |

![The Comment tab in Browncoat, Alliance, Classic and high contrast](images/themes.png)

The **Theme** box at the right end of every ShinyDoc window's top row changes it at once. In high contrast, ShinyDoc follows Windows
or Visual Studio, whatever theme you picked. Every screen works by keyboard and with screen readers.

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

- **User guide:** [danvandervaart.github.io/ShinyDoc](https://danvandervaart.github.io/ShinyDoc/), made with ShinyDoc, naturally.
  It's also in the extension (**Extensions ▸ Shiny Doc ▸ Documentation**).
- **Tutorials:** [from the first comment to a published site](https://danvandervaart.github.io/ShinyDoc/html/tutorials.htm)
- **The version for VS Code:** [downloads](https://github.com/danvandervaart/ShinyDoc/releases/latest)
- **Questions and problems:** [issues](https://github.com/danvandervaart/ShinyDoc/issues)

*Document responsibly. Keep flyin'.*

*Firefly is a trademark of its owners; the theme is an affectionate fan tribute.*
