# What ShinyDoc does

ShinyDoc writes, checks and publishes the documentation of your C# and Visual Basic code, in Visual Studio 2026 and in VS Code.
This page lists every feature in plain words. Each section links to the how-to articles that show you the steps, and to
the reference page of the screen.

> **Tip:** Everything on this page except the AI features works with AI switched off. The AI features use the engine
> you choose (Claude or GitHub Copilot) with your own sign-in, and nothing reaches it before you agree.

## Writing comments with templates

ShinyDoc writes XML documentation comments (`///` in C#, `'''` in Visual Basic) from **templates**: one per kind of
element (method, property, class, event and so on), with rules for special cases such as Boolean properties or methods
whose name starts with `Try`. The templates turn names into readable sentences, so `CalculateAsync(Parcel parcel)`
gets a summary, a `<param>` for `parcel`, a `<returns>` and the exceptions the code throws.

This is how ShinyDoc writes while AI is off. While it is on, [AI writes](#ai-comments-and-examples) in the same places.

- **Typing `///`** (or `'''`) above a declaration writes the whole comment at once.
- **Document This** (**Ctrl+Shift+D**) writes or completes the comment of the element at the caret. It keeps the
  text you already wrote and adds what is missing.
- **Document Type**, **Document File**, **Document Project** and **Document Changed Files** write many comments in one
  go; one Undo takes a whole run back.
- **Re-Document This** writes the comment again from scratch, ignoring the old text.
- **Document File Header** writes the comment block at the top of a file.
- **The light bulb** (**Ctrl+.**) offers the actions that make sense where the caret is: Sync comment with signature,
  Document This, Copy the comment from the base member, Re-Document This, Document Type, Exclude from Documentation,
  Mark as Developer Docs, Move Comment to External File. Each shows a preview of the lines that change.

How-tos: [Document a member, a type, a file or a project](howto-document.md) ·
[Document only the files you changed](howto-changed-files.md) · [Customise a template](howto-customise-template.md) ·
[Teach a template by example](howto-teach-template.md). Reference: [Editor](editor.md),
[Solution Settings](solution-settings.md#templates).

## AI comments and examples

With an AI engine chosen, ShinyDoc can write and improve comments from facts in your code.

- **Typing `///`** (or `'''`) above a declaration has AI write the whole comment, in a few seconds. Type on, or press **Esc**,
  to write it yourself.
- **Document with AI...** (**Ctrl+Shift+D** while AI is on) writes the comment of the element at the caret directly, as one undo
  step. In its small popup **Use AI** is ticked; without the tick your templates write. Tick **Include an example** if you want
  one, and press **Enter**. While AI is off, the same popup turns it on. Larger jobs go through [Review](hub-review.md) first.
- **Add Example** writes a code example for a member, compiles it against each target framework of the project,
  repairs it when it does not compile, and inserts it into `<example>`. An example that does not compile is never
  inserted.
- **Improve with AI** proposes changes to text a person wrote, each with its reason (clarity, grammar, consistency,
  terminology, accuracy). They always open in Review.
- **Make member comments consistent** (on a type) aligns the wording of the type's members.
- **Batch Run...** documents many elements at once with the templates or with AI: a file, a project, the solution, a
  namespace, or the files you changed.
- **Ghost text** (off by default) shows the comment in grey after you type `///`, before it is written; **Tab** accepts it.

How-tos: [Add a code example with AI](howto-add-example.md) · [Improve a comment](howto-improve-comment.md) ·
[Review and accept AI proposals](howto-review-proposals.md). Reference: [Comment](hub-comment.md),
[Batch run](batch-run.md).

## Keeping comments current

Code changes; comments should follow. ShinyDoc notices when they don't.

- **Outdated comments:** a renamed or new parameter, a return value or a thrown exception that the comment does not
  describe. ShinyDoc marks the declaration in the editor and lists it in Health. A comment you accepted or marked reviewed is not
  outdated before its code changes, and a rewrite with AI keeps what is still right word for word.
- **Health** (in the Docs hub) shows how much is documented and what needs work: outdated and missing comments, comments still as the template
  wrote them, namespaces without a summary, misspellings and help-site issues, most important first, each with a fix. Computing health sends nothing anywhere.
- **Does it still fit?** asks the fast AI model whether a comment still describes the code. It changes nothing.
- **Template text:** **Find Default Comments**, **Remove Default Comments** and **Mark Comments as Edited**
  (**Shiny Doc ▸ Comments**), and Health's **Mark reviewed**, deal with comments that still hold template text nobody has
  reviewed.

How-tos: [Fix comments that no longer match the code](howto-stale-comments.md) ·
[Leave code out, or mark it as developer docs](howto-exclude.md). Reference: [Health](hub-health.md), [Editor](editor.md).

## Review

Every change ShinyDoc proposes, rather than writes directly, waits in **Review** (in the Docs hub): batch runs with AI,
improvements, examples, summaries, Health fixes, and changes to the style guide, templates and settings. You accept or
reject each part of each proposal; each accept is one undo step. **History** lists every applied change for 90 days,
with **Revert**.

How-to: [Review and accept AI proposals](howto-review-proposals.md). Reference: [Review](hub-review.md).

## Ask your docs

**Ask** (in the Docs hub) answers questions about your API from your own documentation: the comments in your code and
the pages of your help site. Every answer cites its sources as links. When your docs do not support an answer, Ask
says so instead of guessing. By default it sends documentation only; code is sent only when you turn on **Include
code** for the session.

How-to: [Ask a question about your docs](howto-ask.md). Reference: [Ask](hub-ask.md).

## Spelling

ShinyDoc checks the spelling of comments and help pages as you type, with squiggles, suggestions in the light bulb, and
the words in the Error List. You have three dictionaries: yours, this solution's and the team's,
and you can add a language from a Hunspell dictionary you have.

How-to: [Check spelling and add words](howto-spelling.md). Reference: [Editor](editor.md#findings-in-the-code),
[Solution Settings](solution-settings.md#comments).

## Help sites: build and publish

The **Build Help Site** window turns your XML comments and the pages you write yourself into a help website.

- **Three builders:** ShinyDoc's own is fast and downloads nothing. Sandcastle also makes compiled help and Help Viewer
  packages, and DocFX has the look of many open source projects. Your pages, texts and colours go with each
  ([which one?](solution-settings.md#site-builder)).
- **Eight page styles** with ShinyDoc's builder, from a compact datasheet to a book, all in your own colours and in light and
  dark ([see them](solution-settings.md#page-styles)).
- **A Word document** with every page, without Word on your computer.

- **Site profiles:** one or more sites per solution, saved in the solution's `.shinydoc\sites\` folder so your team
  shares them.
- **Title, logo and colours**, in Solution Settings: title, version, copyright, header and footer text, builder, language,
  fonts, logo, favicon, colours for light and dark mode, and a sample page that shows where each
  one goes. **Match your website** takes the colours and the logo from your website's address.
- **CSS and JavaScript**, in Solution Settings: your own, added to every page.
- **What to include:** the projects of the solution and a short list of what the site shows besides your public code, each
  a tick; a tree with a tick per namespace, type and member; and namespace summaries. `<exclude/>` in a comment keeps code
  off every site.
- **Pages:** the table of contents, your pages (Markdown or MAML), tokens, images and snippets; **Draft with AI** writes a
  page from an outline you approve, with compile-checked samples.
- **Build:** build into an output folder, then **Publish** copies the site to a folder, a file share or a local IIS
  folder. **Problems on the site** lists broken links, missing images, hidden drafts and build warnings.
- **Log:** the lines of the running or the last build, with a filter for warnings and errors.
- **The website:** every page has a menu of the whole site with the current page marked, breadcrumbs, search, and a title
  that links to the home page. Guide pages have **Previous** and **Next**. The search of ShinyDoc's and DocFX's pages shows types and
  guide pages first, finds `Type.Member`, forgives typing errors and understands questions.
- **A build server:** **Set up a build server** adds what GitHub or Azure needs to your repository. They then build the site after
  every push and check its links ([how](howto-build-server.md)).
- **The command line:** `shinydoc.exe` builds, checks and publishes sites on a build server, where the .NET SDK is
  [mostly all it needs](howto-command-line.md#what-it-needs).

How-tos: [Build a help site](howto-build-site.md) · [Publish it](howto-publish-site.md) ·
[Choose what is and isn't published](howto-choose-published.md) ·
[Let GitHub or Azure build it](howto-build-server.md) ·
[Use ShinyDoc from the command line](howto-command-line.md). Reference: [Help site](help-site.md),
[Solution Settings](solution-settings.md).

## Visual Studio and VS Code

ShinyDoc comes in two versions that write the same comments and have the same windows: for Visual Studio 2026, and for VS Code on
Windows, Linux and macOS. They share their settings, so a team can use both on one solution.

More: [Getting started in VS Code](getting-started-vscode.md) · [Visual Studio and VS Code side by side](editors.md).

## Coming from GhostDoc

When a solution has GhostDoc files, the Help site asks once whether to convert them: help configurations become site
profiles, and the solution's settings, files to skip and dictionary come along. GhostDoc's files are only read.

Tutorial: [Move from GhostDoc](tutorial-from-ghostdoc.md). How-to:
[Convert a solution's GhostDoc settings](howto-import-ghostdoc.md). What ShinyDoc works with:
[GhostDoc, Sandcastle and DocFX](compatibility.md).

## Settings and teams

- **Solution Settings** holds what belongs to the solution, on seven pages: the help site's texts, its builder and page style, its look, your CSS and JavaScript,
  the templates, how comments read, and the tags that mark code. Commit its folder, and your team has the same.
- **Settings** holds what is yours: your AI, the theme and the editor. Its search finds every setting, wherever it is.
- **The team folder** `.shinydoc\` beside the solution holds the team's settings, templates, style guide, dictionary,
  namespace summaries and site profiles. A team can lock settings so nobody loosens them.
- **The style guide:** say in a sentence how your docs should read; ShinyDoc turns it into rules every AI action follows.
- **Settings bundles:** export chosen settings to a file and import them elsewhere.
- **Nothing changes until you choose Save**, and **Earlier versions** brings back what was saved before.
- **Help where you need it:** point at a button or a box to read what it does, with an example. **How this works**, beside the
  **Theme** box of every window, opens this guide at the page about that window.

How-tos: [Set your team's style guide](howto-style-guide.md) ·
[Share settings with your team](howto-share-settings.md). Reference: [Solution Settings](solution-settings.md),
[Settings](settings.md), [Style guide assistant](style-guide.md).

## Themes and accessibility

- **Four themes** for ShinyDoc's windows: **Browncoat** (warm dark), **Alliance** (light), **Classic**
  (Visual Studio dark) and **Blend in** (the default: follows Visual Studio's own theme). The **Theme** box at the
  right end of every ShinyDoc window's top row changes it at once. High-contrast themes are always followed.
- **Keyboard:** everything can be reached with **Tab** in reading order, with a visible focus outline; the command
  palette (**Ctrl+Shift+Alt+D**) finds every command and setting by name.
- **Screen readers:** every control has a name. **Contrast** meets WCAG ratios in every theme. Icons stay sharp at
  every display scale.

How-to: [Change the theme](howto-theme.md). Reference: [Settings](settings.md), [Command palette](palette.md).

## Privacy

- No telemetry and no accounts. ShinyDoc holds no AI keys and runs no AI inside Visual Studio.
- AI requests go only to the engine you choose, and each solution asks once per kind of data before anything is sent.
- Files on the list **Files never sent** are never sent; `**/Secrets/**` is on it by default. Secrets
  found in the code are blanked before sending.
- Every AI result says **what was sent**: the kind of data, the files and elements, the size and tokens, and how many
  secrets were blanked.
- The optional **request log** keeps every request exactly as it was sent, on your computer only.

How-tos: [Keep code away from AI](howto-never-send.md) · [See and clear what was sent](howto-request-log.md).
Concepts: [How AI is used](concepts.md#how-ai-is-used).
