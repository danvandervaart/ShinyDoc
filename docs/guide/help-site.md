# Build Help Site

The **Build Help Site** window is where you build your help website: what is in it, your own pages, the build and
publishing. The site is made of your XML comments and your pages. Its title, logo and colours, and [what builds it](solution-settings.md#site-builder), are in
[Solution Settings](solution-settings.md).

> **In VS Code:** **Build Help Site** is behind the **ShinyDoc icon in the left bar**.

![Build Help Site in VS Code](images/vscode-help-site.png "A help site, just built in VS Code")

**For example:** tick your project in **What to include**, choose **Build**, then **Open site**. Your browser shows a page for
every public class, with the comments from your code.

Open it from **Extensions ▸ Shiny Doc ▸ Build Help Site**, the palette's **Open the help site**, or a link in Health or Ask.

Opening it builds nothing: that is what the **Build** button is for. The window has one row of four tabs:

| Tab | What you do there |
|---|---|
| [What to include](#what-to-include) | The projects, types and members in the site |
| [Pages](#pages) | The pages you write yourself |
| [Build](#build) | Build the site, publish it and check it |
| [Log](#log) | What the build did, line by line |

**Save**, **Open site** and **Build** are always at the right end of that row. **Save** keeps your changes
([below](#save-or-discard-your-changes)). **Open site** opens the built site in your browser. While a build runs, **Build**
becomes **Cancel build**. At the left of them, **Title, logo and colours...** opens
[Solution Settings](solution-settings.md#title-header-and-footer).

The **Theme** list after them changes how ShinyDoc's own windows look ([themes](howto-theme.md)). It does not change your
site.

## Your first site

A solution without a site shows one button, **Add a help site**. Choose it, type a name, for example *Public API*, and press
**Enter**. The site is saved in a file beside the solution (`.shinydoc\sites\`), so your team shares it.

### More than one site

A solution can have several sites, for example a public API reference and an internal handbook. To add one, open
**Title, logo and colours...** and choose **Add another help site to this solution** at the bottom of the page.

With more than one site, **Help site** at the top of the window chooses the one every tab shows. Each site has its own title,
look and pages. The buttons beside it add, duplicate, rename and delete a site. After a delete, **Undo** brings the site
back; its pages stay on disk either way.

### A site made with a newer ShinyDoc

A teammate can have a newer ShinyDoc than you. A bar then says that the site *is made with a newer ShinyDoc*. You can look at
it, but not change, build or delete it. Update ShinyDoc, and it is an ordinary site again. Your other sites work as before.

## Save or discard your changes

What you change on any tab, and the site's title and look in Solution Settings, is not saved until you choose **Save** (or press
**Ctrl+S** in the window).

- **Save** keeps your changes. They show in the site after the next build.
- **Discard changes** puts the site back to what was saved last. A bar at the top offers **Undo**. The button shows only
  while something is not saved.
- **Build** saves your changes first, so the site is always what you see.
- **Each site** keeps its own unsaved changes when you switch to another one.
- **Solution Settings** shows the same unsaved changes, and its **Save** saves them too.
- **Closing the editor:** Visual Studio asks what to do with unsaved changes. VS Code cannot ask when its whole window closes: your
  changes are there again the next time, still not saved.
- **Closing the window** loses nothing: your changes are still there when you open it again.
- **Closing the solution or Visual Studio** asks *Save the changes to the help site?* first: **Save**, **Don't save** or
  **Cancel**.

If someone else's change to the site arrives while you have unsaved changes, for example after you get the latest version,
both are kept and a bar tells you. If you both changed the same setting, the bar says so before anything is saved: **Save**
keeps yours, **Discard changes** takes theirs.

These happen at once: adding, renaming, duplicating and deleting a site, and adding, moving and deleting a page. Deleting offers
**Undo**.

## What to include

Here you choose what of your code is on the site. For example, tick **Protected members** when other developers extend your
classes, then choose **Build**.

It has three inner tabs. The tree and the namespaces come from the last build, so build the site once to fill them.

### Projects and members

![What to include: projects and members](images/helpsite-api.png "The projects, and what the site shows")

- **Projects:** tick the projects to document. **All** ticks every project except the test projects; **None** clears the
  ticks. Test projects are left out until you tick them. A project needs no special setting: when its **Documentation file** is
  off, ShinyDoc makes that file in a folder of its own, and the project stays as it is.
- **What the site shows:** your public types and members are always there, so their tick is locked. To leave one out, untick it
  in the [API tree](#single-types-and-members) or [exclude it](howto-exclude.md). Tick what else the site shows. The boxes stand two in
  a row, in groups. Point at a box, or move to it with **Tab**, to read what it means.

| Tick | The site also shows |
|---|---|
| **Members** | |
| **Public types and members** | Always ticked: they are what a help site is about |
| **Protected members** | What a class that inherits from yours can use |
| **Internal types and members** | Code marked `internal`, for a site your own team reads |
| **Private members** | What only the class itself can use |
| **Explicit interface implementations** | Members reached only through the interface, such as `void IDisposable.Dispose()` |
| **Hidden types and members** | Code hidden from IntelliSense with `[EditorBrowsable(EditorBrowsableState.Never)]`, or from the Properties window with `[Browsable(false)]` |
| **Types and members without a comment** | Code nobody has described yet |
| **Code with these tags (left out unless ticked)** | |
| `<developer/>` | Code whose comment has `<developer/>` |
| `[Obsolete]` | Code marked `[Obsolete]` |
| **Inherited** | |
| **Members inherited from your own classes** | On the page of a class, what it gets from your other classes |
| **Members inherited from .NET and other libraries** | On the page of a class, members such as `ToString()` |
| **On the pages** | |
| **Extension methods, on the types they extend** | On the page of a type, the extension methods made for it |
| **Attributes, in the code at the top of a page** | Attributes such as `[Serializable]` |
| **A note where documentation is missing** | "Missing `<summary>` documentation" where a comment lacks a part |

The tags are those of your solution. **Edit tags...** opens [the list](solution-settings.md#tags), where you add your own; each
gets a box here. Code whose comment has `<exclude/>` is never on a site
([mark code in its comment](howto-choose-published.md#mark-code-in-its-comment)).

A converted GhostDoc site that published only certain tags also has the box **Show only code tagged API or Internal** (with
your tags). Untick it to show the whole site.

### Single types and members

![Single types and members](images/helpsite-api-tree.png "Untick what you don't want; greyed items say what leaves them out")

A tree of your namespaces, types and members. Untick an item to leave it out, or tick it to publish it. A greyed item is
left out by something else; select it to read by what. Your choices are listed under **Changed by you**.

### Namespaces

![Namespaces](images/helpsite-api-namespaces.png "Namespace summaries, drafted with AI where missing")

The summary of each namespace, which you can edit here. **Draft missing summaries** (AI) puts a proposal under each
namespace without one, with **Accept** and **Reject**. **Save** keeps what you wrote and accepted. The summaries are kept in
`.shinydoc\namespaces.json`; commit it with your code.

- **Group namespaces by their first words** puts `Shop.Orders` and `Shop.Orders.Export` together in the contents list.
- **One page that lists all namespaces** gives the contents list one entry **Namespaces** that holds all of them.

## Pages

The pages you write yourself, and the table of contents. For example, choose **New page ▸ Blank Markdown page** for a page
*Getting started*, write it with **Edit text**, tick **Published** and build.

![Pages](images/helpsite-content.png "The table of contents, the page's details and how it looks")

- **The list** is the table of contents: pages (Markdown and MAML), folders and the place of the generated API
  reference. The buttons above it add, move and delete; the keys are **Alt+Up**, **Alt+Down**, **Alt+Right** (under the page above), **Alt+Left** (out one level) and **Del**. Hidden pages are dimmed and not in the site. The file of a deleted page
  goes to the Recycle Bin, and a bar offers **Undo**.
- **The page you select** shows its title, file, keywords (found by the site search), **Published**, **Start page** and
  its ID. **Edit text** opens it in Visual Studio's editor.
- **Preview** shows the whole page as its file has it now, in your site's colours: text, lists, tables, code, notes and
  pictures, with the tokens and snippets filled in. Save the file and the preview shows the new text. A link to another
  page selects that page in the list; a link to a website opens your browser; a link to your code shows the member's name.
  When the file is missing or cannot be read, one line says so. **Change the site's title and look** opens
  [Solution Settings](solution-settings.md).
- **New page:** **Blank Markdown page** or **Draft with AI...** (below). **Blank MAML page** is there too when the site is
  built with Sandcastle or has such pages: MAML is Sandcastle's own XML format. A new page is hidden; tick **Published**
  when it is ready.
- **Improve readability** (AI) suggests clearer wording for the selected page (below).
- **Tokens:** a name replaced by its value on every page. Change a product name once.
- **Media:** the images, their alternate text and the ID pages use to show them. Missing files and missing alternate
  text are marked. **Media folder** is the folder the image files are relative to.
- **Snippets:** pieces of Markdown or MAML for the page editor's Insert menu.

### Improve readability

Select a page and press **Improve readability**. The AI reads the page's text; **Cancel** stops it. Then the suggestions
take the place of the preview: each shows the text now, the new text with the changed words marked, and why it reads
better.

![Suggestions for a page](images/helpsite-content-improve.png "Improve readability: what changes and why, with Apply and Discard")

1. All suggestions are ticked. Untick what you don't want.
2. Press **Apply 7 changes** (the button counts the ticks). ShinyDoc writes them into the page's file and saves it, and
   the preview shows the new text. **Discard** drops them all.
3. **Undo** in the message above puts the page back, as long as nobody changed the file since. **History** in the Docs
   window has the change too.

Nothing on the page changes before you press **Apply**.

- Only the wording of paragraphs, list items and table cells changes. Headings, code, links, images, tokens and numbers
  stay; a suggestion that would change one of them is left out, and ShinyDoc says how many were.
- A page that reads well gets no suggestions, and a message says so.
- A very long page is read in parts. If something was not read, a line says from where on.
- If the page is open in the editor with unsaved changes, save it first; ShinyDoc does not touch unsaved text. If the file
  changed after it was read, nothing is written and **Read the page again** starts over. A read-only file is checked out
  the way Visual Studio does it.
- A page on the never-send list is not read. A paragraph that looks like it holds a password or a key is not sent.
- While AI is off, the button opens the set-up.

### Draft a page with AI

1. **What it is for:** the kind of page (how-to, overview, walkthrough, glossary), its format, title, what the reader
   should be able to do afterwards, the audience, the API it covers, and whether samples are compile-checked and
   existing pages linked. New pages are **Markdown**. When the site is built with Sandcastle or has such pages, you
   can choose **MAML**, Sandcastle's own format, instead.
2. **Outline:** a proposed outline you can edit in place, reorder, extend, or change with an instruction ("add a
   section on customs forms"). Changing direction here is cheap.
3. **Draft:** the page is written, its links checked and its samples compiled, and it is added to the table of
   contents **hidden** until you publish it.

![Drafting a page](images/helpsite-content-draft.png "The outline comes first")

The draft's review shows how many links resolve, and **each sample**: compiled at the first try, compiled after a
repair round, or left out (with the compiler's reason, and a comment in the page where it stood). It also lists
sentences flagged as unsure and what the draft took. **Open the text**, **Review the draft** or **Publish**, then
**Done**.

![The draft's review](images/helpsite-content-draft-review.png "Links, each sample, unsure sentences and what the draft took")

## Build

Build the site, check it and publish it. For example, type `\\server\share\docs` in **Publish to** and choose **Save**. After
a build, **Publish** copies the site there.

![Build](images/helpsite-build.png "The last build, the problems on the site, Publish, and where the site goes")

- **While a build runs**, a bar over every tab shows the step, such as **Copying the files (2,140 of 9,954)**, how far it is
  and how long it has been running. It is at 100% when everything is done, the check of the site too. You can close the
  window: the build goes on.
- **The status card** shows the last build: when, how long, how many pages and warnings, and where the site is. **Open output folder** shows
  the files; **Show the log** opens its lines. After a failed build, **Copy details** copies what went wrong. A failed or
  cancelled build leaves the site as it was. In the last moments, while the new pages are copied into the output folder, a build
  can't be cancelled any more, so you never get half a site.

![A failed build](images/helpsite-overview-failed.png "A failed build leaves the published site untouched")

- **Problems on the site** lists what is wrong with the last build: broken links, missing images, hidden drafts and build
  warnings. **Open page** beside a broken link or a missing image opens the topic it is in. When it comes from a comment in
  your code, **Show** opens the log, which names every page and link. Correct it and build again. Nothing wrong: there is no list.
- **Check external links** contacts every website the pages link to, once, and says how many do not answer.
- **Publish** copies the last built site to the folder in **Publish to**, below. **Cancel** stops between files; what was
  copied stays. The card then says how many files went where, or why it stopped. After you change **Publish to**, save
  first. Other unsaved changes are not in the published site; build to put them in.

![Published](images/helpsite-overview-published.png "Publish copies the last built site to the publish location")

- **Build server** lets GitHub or Azure build the site after every push. **Set up a build server** first shows which files go into your
  repository; **Add these files** writes them, and you commit and push them. Later the card says who builds the site, and offers
  **Update it** when the ShinyDoc in your repository is older than yours ([step by step](howto-build-server.md)).

Below the cards are the choices for the build. Point at one to read more about it.

- **Output folder:** where the built site goes. Only a successful build changes it. Give each site a folder of its own: the build
  stops before it would replace another site or a file of yours.
- **Publish to:** a folder, a file share (`\\server\share\docs`) or a local IIS folder. Empty: the site stays in the
  output folder.
- **Delete the old pages first** and **Delete the old pages there first**: delete the pages ShinyDoc wrote there last time, so
  pages of code that is gone go too, and the pages of a Sandcastle site that was there before. Your own files always stay.
- **Built with:** what makes the pages. **Change** opens [Site builder](solution-settings.md#site-builder) in Solution Settings.
- **Formats:** tick what you want; only what the builder can make is there. **Website**, **IntelliSense files**,
  **Markdown files** and **Word document** go together. The Markdown files then are in the site's folder `markdown`.
- **Word document:** one `.docx` with every page, to print or to send. It has a title page with your logo and texts, a table of
  contents, and page numbers. You don't need Word to make it. In Word, right-click the table of contents and choose
  **Update Field** to see its page numbers.
- **Formats of Sandcastle:** it also makes **Compiled help (.chm)** and **Help Viewer package**, in the **Classic** page style. It builds **Markdown files** and **Word document** each on their own: ticking one unticks the other
  formats. For a website too, add a second help site.
- **Build configuration:** which build of your projects the site describes, Release by default.
- **Languages in code samples:** every page shows how to call a member in these languages.
- **Links to .NET documentation:** where a click on a .NET type such as `string` goes.
- **After a build:** **Open the site** in your browser, and **Check external links**. These two are yours, for all your
  solutions.
- **Run before the build** and **Run after the build:** commands of your own, one per line. They run in `cmd.exe`; when the site is built
  [on Linux or macOS](howto-command-line.md#on-linux-and-macos), in `/bin/sh`.

## Log

![Log](images/helpsite-log.png "The steps, warnings and errors of the last build")

What the build did, line by line. For example, after a build with warnings choose **Only warnings and errors** to see just
those.

While a build runs, its lines appear here as they come. After that, the log of the last build stays.

- **Show** chooses **Steps, warnings and errors**, **Only warnings and errors** or **Everything**. The number of warnings
  and errors stands beside it.
- **Copy** copies the lines shown. **Open as a file** opens the whole log.
- The end of the log lists the settings of the build and how much code each tag left out.

## Build from the command line

`shinydoc.exe` builds the same site without Visual Studio's window, also on Linux and macOS
([what it needs, and more](howto-command-line.md)). For GitHub and Azure, [a button](howto-build-server.md) sets it up.

| Command | What it does |
|---|---|
| `shinydoc build-site --solution <sln> --profile <name>` | Builds a site profile (without `--profile`, the first one); `--builder`, `--configuration`, `--platform`, `--output` and `--msbuild` override the profile, `--no-publish` builds but leaves the output folder as it is, `--generate-only` writes only what the builder reads |
| `shinydoc publish-site --profile <name>` | Copies the last built site to the profile's publish location, or to `--to <folder>` |
| `shinydoc check-site --profile <name>` | Checks the links of the built site |
| `shinydoc list-sites` | Lists the solution's site profiles, with the builder of each |

Exit codes: 0 success, 1 the build failed or `check-site` found a broken link, 2 wrong arguments, 3 nothing to build or publish.
