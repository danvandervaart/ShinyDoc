# Troubleshooting and FAQ

What to do when something does not work as expected, and answers to common questions. When ShinyDoc reports an error,
its InfoBar has **Copy details** and **Open log**, and the details also go to the **ShinyDoc** pane of Visual Studio's
Output window.

## Writing comments

**Ctrl+Shift+D does nothing.** Another extension may own the shortcut. Open the command palette
(**Ctrl+Shift+Alt+D**), find **Document This** and choose **Change shortcut...**; or use **Extensions ▸ Shiny Doc ▸
Document This**.

**"Open a C# or Visual Basic file and put the caret on a type or member first."** The commands work on C# and Visual
Basic files, on the element at the caret. Put the caret on the declaration or inside its comment.

**"The solution is still loading."** Wait until Visual Studio has loaded the solution, then run the command again.

**"... is still running."** One documentation command runs at a time. Wait for the first, or cancel it.

**Document This leaves an element unchanged and says its template is switched off.** Turn the kind on in
**Solution Settings ▸ Templates**. The file header and namespaces are off by default.

**An existing comment is not updated and a warning suggests Re-Document This.** The comment is not well-formed XML.
**Shiny Doc ▸ Comments ▸ Re-Document This** or **Document with AI...** replaces it; [Health](hub-health.md) lists every one.

**A whole run went wrong.** One **Ctrl+Z** undoes a whole Document Project or Document Changed Files run. Changes applied
from Review are in **Review ▸ History**, with **Revert**.

**Sync comment with signature wrote a new text for a renamed parameter.** It keeps your text when only names changed. When you also
added or removed a parameter, it cannot tell which is which: press **Ctrl+Z**, then use Health's fix ([how](howto-stale-comments.md)).

**I want ShinyDoc to stay quiet in one solution.** Turn on **Settings ▸ Writing ▸ Pause for this solution**: no
findings in the editor, no `///` trigger and no ghost text there until you turn it off.

## AI

**ShinyDoc says Claude is not installed.** Choose **Get Claude Code** in **Extensions ▸ Shiny Doc ▸ Set Up AI...**: it
opens the official install page. Come back when it is installed, and choose **Sign in**.

**An AI command says that I am not signed in.** Choose **Sign in** in the message ([how](welcome.md#sign-in)). ShinyDoc then
goes on with what you asked for. **Settings ▸ AI ▸ Account** shows who is signed in, and has the same button.

**ShinyDoc says that my AI does not offer the model I chose.** Your account does not have it, or not any more. The comment is
written with the recommended model. Pick another one in **Settings ▸ AI ▸ Model** ([how](welcome.md#the-model)).

**The model I want is not in the list.** Type its name or id into the box. The list is what the AI names for your account; when it does not
answer, you see the last list ShinyDoc got.

**The sign-in window closed and I am still not signed in.** The sign-in was not finished. Choose **Sign in** again, and
finish it in the browser page that opens before you close the window.

**It says that I am signed in, but the AI did not accept it.** A sign-in can expire. Choose **Sign in** in the message once
more: the same account is fine.

**GitHub Copilot has no Sign in button.** The program that signs you in, GitHub Copilot CLI, is not installed. **Get GitHub Copilot
CLI** opens its official install page; the button is there once it is installed.

**It says "Cannot be used now".** The AI's program gave no clear answer. Choose **Try again**. With GitHub Copilot, the
.NET runtime may be missing: see "GitHub Copilot says .NET must be installed" below.

**I am signed in with the wrong account.** Choose **Settings ▸ AI ▸ Account ▸ Reauthorize...**.

**GitHub Copilot says .NET must be installed.** Its helper needs the .NET 10 runtime, which every .NET workload of
Visual Studio 2026 installs. On an Arm64 computer it needs the x64 runtime. The first time it runs, it downloads the
runtime it needs, after asking you.

**I answered No to the consent question by mistake.** Open **Settings ▸ AI**: your answers for this solution are listed
by engine and kind of data. **Forget** forgets them, and the next request asks again.

**A batch paused by itself.** Your engine's usage limit was reached, or nobody is signed in to it. The batch says when it
can resume, or has a **Sign in** button; its proposals so far stay in Review.

**An AI command asks which AI to use.** AI is still off. Choose Claude or GitHub Copilot there, or in **Settings ▸ AI**.

**Document with AI says "Put the caret on a declaration first."** Put the caret on a type or a member, then choose the
command again.

**Ask shows "Choose an AI engine" instead of questions.** No engine is chosen for Ask. Until one is, Ask reads nothing.

**A file was sent that should not have been.** Add it to **Files never sent** ([how](howto-never-send.md)). Files to skip
keep files out of documentation runs, not away from AI.

## Help sites

**The build failed and I don't know why.** Open **Help site ▸ Log**. Choose **Only warnings and errors** first, then
**Everything** when that is not enough. **Copy** copies the lines shown; **Open as a file** opens the log in a file.

**The site was not published, because a file of it cannot be replaced.** Another program has a page of the old site open, or you
may not write there. Close the program, or set another **Output folder** in **Help site ▸ Build**, and build again. The old
site is as it was.

**The site was not written, because a file there is not ShinyDoc's.** The output folder, or the folder you publish to, has a
file of yours with the name of a page, such as `index.html`. ShinyDoc never replaces it. Move the file away, or set another
folder in **Help site ▸ Build**.

**The site was not written, because the help site of another solution is there.** Two sites cannot share a folder. Set another
folder for one of them in **Help site ▸ Build**. When you no longer need the old one, empty its folder.

**The site is not published because the disk is full.** The message says how much room it needs. Make room, or set another **Output
folder** in **Help site ▸ Build**, and build again. The old site is as it was.

**"This help site is already being built."** Another window or a script builds the same site. Wait until it is done. Two
different sites can be built at the same time.

**"... is not documented: it writes no XML documentation file."** The comments reach the site through that file. The project's
build setting **Documentation file** is off, as in every new project, and ShinyDoc then makes the file itself. When it does not,
the message says why:

- **The build is not allowed to build your projects** (`--build-projects never`, or `"buildFirst": "never"` in the site's file).
  Leave that out, or turn on **Documentation file** in the project and build it yourself.
- **ShinyDoc could not make the file.** The message has the first error, and **Help site ▸ Log** has all of them. Turn on
  **Documentation file** in the project for the configuration the site uses (Release, unless you changed it) and build again.

**The build says MSBuild was not found.** Visual Studio 2026 has it: add the workload **.NET desktop development** in the
Visual Studio Installer and build again. On a computer without Visual Studio, such as a build server, the .NET SDK is enough for
sites built with ShinyDoc or DocFX ([what the command line needs](howto-command-line.md#what-it-needs)).

**The build says "It is a project of the old style".** The computer has the .NET SDK, but no Visual Studio, and many older projects,
such as an ASP.NET Web Forms application, need Visual Studio to build. Install Visual Studio 2026 or its Build Tools there, or take
the project out of the site in **What to include**.

**The first build is slow or fails without internet.** Sandcastle and DocFX are downloaded on the first build with them.
Without internet, choose the box **ShinyDoc** in **Solution Settings ▸ Site builder**: it downloads nothing.
To stay with the other one, put its package in a folder and name that folder in the site's file in
`.shinydoc\sites\`, under `build`: `"packageSource": "\\\\server\\packages"`. The address of your own NuGet server works there
too; ShinyDoc uses the sign-in NuGet has for it.

**The build says it needs .NET 10, or ASP.NET Core 10.** ShinyDoc's own builder and DocFX run on .NET 10 or later, which every .NET
workload of Visual Studio 2026 installs; DocFX also needs ASP.NET Core. The message has the address of the download: the .NET SDK
there has both. Install it and build again. Sandcastle needs neither.

**The build says that `global.json` asks for a .NET SDK this computer does not have.** That file in your solution's folder, or in one
above it, names the version of the .NET SDK that builds the projects. Install that version, or change the version in the file.

**Sandcastle stops with "An error occurred while parsing EntityName".** The folder of your solution has `&` in its path, such as
`C:\R & D`, and Sandcastle cannot work there. Move the solution, or choose the box **ShinyDoc** or **DocFX** in
**Solution Settings ▸ Site builder**.

**Sandcastle stops with BE0073 or BE0070.** ShinyDoc 0.1.13 and older could not build a site of .NET or .NET Standard projects with
Sandcastle. Update ShinyDoc and build again, or choose the box **ShinyDoc** in **Solution Settings ▸ Site builder**.

**The build says that the reference assemblies of .NET were not found.** The site is there, but in a site built with Sandcastle some
members can be without their comments. Install the [.NET SDK](https://dotnet.microsoft.com/download) of the version your project is for,
build the project in Visual Studio, and build the site again.

**`shinydoc.exe` says "You must install or update .NET to run this application."** It runs on .NET 10 or later, whatever builds the
site. Install the [.NET SDK](https://dotnet.microsoft.com/download).

**On Linux or macOS the build says that Sandcastle runs on Windows only.** Add `--builder shinydoc`, or choose **ShinyDoc** or
**DocFX** for the site ([what is different there](howto-command-line.md#on-linux-and-macos)).

**I can't tick compiled help or Help Viewer.** Only Sandcastle makes them. In **Help site ▸ Build**, choose **Change**
beside **Built with**.

**After I changed the builder, there are files in the output folder I don't know.** They belong to the look of the builder you had
before. Tick **Delete the old pages first** in **Help site ▸ Build** and build again.

**The table of contents of my Word document has no page numbers.** Word works them out: right-click the table of contents and
choose **Update Field**.

**The search finds nothing, or the menu is empty.** Copy the whole folder of the site, not only its pages: the menu and the search
are files of their own.

**A project is missing from my site.** Open **Help site ▸ What to include** and tick it. Test projects are left out
unless you tick them. If it is ticked, the **Log** says why it is not on the site.

**My site's menu shows only one section at a time.** The site is built with Sandcastle in the classic page style. Choose
**Modern** in **Solution Settings ▸ Site builder**, in the box **Sandcastle**, and build again. Compiled help and Help Viewer packages always use
the classic style.

**The build shows many warnings.** Often these are links in your comments to members your types inherit from a
third-party library, which has no page in your site. They do not stop the build.

**I converted my GhostDoc help configuration. What happens to my old site?** The first build replaces it: the pages have the same
names. To compare the two, set another **Output folder** in **Help site ▸ Build** first.

**A bar says my site "is made with a newer ShinyDoc".** A teammate saved it with a newer version. Update yours
([more](help-site.md#a-site-made-with-a-newer-shinydoc)).

**Publish did nothing.** Publish copies the last *successful* build. Build first; a failed build never replaces what was
published.

## Spelling

**A correct word is flagged.** Add it in the light bulb: to your dictionary, this solution's, or the team's
([how](howto-spelling.md#add-a-word)).

**Nothing is checked.** Choose **Shiny Doc ▸ Spelling ▸ Turn Spell Checking On or Off**: it may be off for you. If that is
not it, look in **Solution Settings ▸ Comments**: under **Spelling**, **Spell checker** must not be **No spell checking**.

## VS Code

**ShinyDoc does nothing in a new folder.** It works only in folders you trust, because a project can run programs while it
loads. Choose **Restricted Mode** in the status bar, then **Trust**.

**It works with the wrong solution.** Choose **Choose Solution...** in ShinyDoc's list in the left bar. For the whole team, set
`shinydoc.solution` in the folder's settings.

**The status bar names something that is missing,** such as the .NET SDK or packages that were never restored. Click it: it says what
to do, and often does it.

**Changes in a ShinyDoc tab are gone after closing VS Code.** VS Code gives an extension no chance to ask when the whole window closes.
Press **Save** before. Closing only the tab asks first.

**Document Project went too far.** Choose **Undo all** in the message at the end; a message that has gone is behind the bell. Up to 20
files are also one normal Undo.

**What happened?** **View ▸ Output**, then *ShinyDoc* in the list, has the log.

## Frequently asked questions

**Do I need AI?** No. Templates, Health, Review, spelling, help sites, and the command line work
without it.

**Does ShinyDoc send my code anywhere?** Only to the AI engine you choose, only after you agreed for that solution and
kind of data, and only for actions you start. The one exception is ghost text, which is off by default: while it is on,
typing `///` sends that element's code. Nothing else leaves your computer: no telemetry, no accounts. See
[How AI is used](concepts.md#how-ai-is-used).

**What does the AI cost?** ShinyDoc charges nothing for AI: it uses your own Claude or GitHub Copilot subscription. **Review ▸
Usage** shows the requests and tokens.

**Which builder should my help site use?** ShinyDoc's own, unless you need compiled help or the look of DocFX
([which builder?](solution-settings.md#site-builder)). You can change it any time; your pages, colours and page addresses stay.

**Do my old help sites change?** No. A site you had before, or converted from GhostDoc, stays with Sandcastle until you choose
another builder.

**Which .NET do I need?** .NET 10 or later for help sites built with ShinyDoc or DocFX and for `shinydoc.exe`; GitHub Copilot needs
.NET 10 itself. Every .NET workload of Visual Studio 2026 installs it. The code you document can be for any .NET, also for .NET
Framework.

**Do my readers need a web server?** No. A site also works opened from disk, except Sandcastle's **Classic** and **Default 2022**
pages.

**Which languages does ShinyDoc document?** C# and Visual Basic. The spell checker also checks help pages.

**Which Visual Studio?** Visual Studio 2026, version 18.13 or later.

**Can my team use different engines?** Yes: each person chooses their own. A team can limit the engines allowed for a
solution in `.shinydoc\shinydoc.json` ([how](howto-share-settings.md#the-solutions-ai-policy)).

**Where does ShinyDoc keep things?**

| What | Where |
|---|---|
| Your settings | `%APPDATA%\ShinyDoc` |
| The team's settings, templates, style guide, dictionary, site profiles | `.shinydoc\` beside the solution (commit it) |
| Your settings for one solution, History, the request log, Ask's index | `.vs\ShinyDoc\` beside the solution (never committed) |
| Your answers to the consent question, and your AI settings for one solution | `%LOCALAPPDATA%\ShinyDoc\solutions` |
| ShinyDoc's own log of what it did and what failed (14 days) | `%LOCALAPPDATA%\ShinyDoc\logs` |
| DocFX, once you built a site with it | `%LOCALAPPDATA%\ShinyDoc\DocFx` |

**My solution has a `.dockit` folder.** It was the team folder's name in earlier ShinyDoc builds. When you open the
solution, ShinyDoc copies it once to `.shinydoc` and uses that from then on. The old folder stays until your team
deletes it; commit the new one.

**How do I uninstall?** **Extensions ▸ Manage Extensions ▸ Installed ▸ ShinyDoc ▸ Uninstall**, then restart Visual
Studio. Your settings and the `.shinydoc` folders stay; delete them if you no longer want them.
