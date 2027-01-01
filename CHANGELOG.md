# Changelog

All notable changes to ShinyDoc. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
versions are `major.minor.build`: 0.x for the previews, 1.0.10 for the first release in the Marketplace.

## [1.0.10] - 2027-01-01

The first release. What the previews before it brought is below.

### Added

- **Build Help Site ▸ Build has a button Set up a build server.** It puts ShinyDoc's command line into your repository and writes the file for GitHub Actions or Azure Pipelines, which then build the site after every push and check its links. You see what is added first, no file of yours is overwritten, and you commit and push yourself. The card says so when the ShinyDoc in the repository is older than yours, and **Update it** replaces it.
- **A guide for it:** *Let GitHub or Azure build your site*.

### Changed

- **The command line has the version of the extension it comes with.** It said 0.1.0.
- **The preview marks are gone.**

### Fixed

- **The guide to the command line said to use `publish-site` after a build with `--output`.** That does not find the site; the guide now says what does.

## [0.1.27] - 2026-12-31

### Added

- **Ask has a Stop button.** It ends an answer that takes too long and puts your question back in the box.
- **Settings ▸ Team and files shows this solution's own rules for AI.** They come from `.shinydoc\shinydoc.json` and were applied without being shown. **Open** opens the file, and creates it when there is none.

### Changed

- **Sync comment with signature keeps your text when a parameter is renamed.** It wrote a new text before.
- **A batch sends nothing for a file that cannot be changed.** It says so, and **Retry failed** works once the file can be changed.
- **An import is one version in the settings' history**, not one for each setting.

### Fixed

- **Health ▸ Help site only lists what is on your site.** It counted namespaces and types of every project, also of those you did not tick.
- **Undo in Review ▸ History never takes the same comment of yours from another place in the file.**
- **Comments in an external file:** a folder with `#` in its name works, a read-only file is checked first and nothing is changed then, and when the code could not be changed the external file is put back as it was.
- **A solution in a folder below one named `bin` or `obj` is no longer taken for generated code.**
- **Settings:** a change made by somebody else in the same moment is kept, an entry of **Files to skip** without a pattern is refused instead of switching the list off, and an empty settings file counts as none.
- **Cancel during a site build returns at once.** The window could stand still for up to 15 seconds.
- **Retry failed, pressed at the very end of a batch, always runs.**

## [0.1.26] - 2026-12-31

### Changed

- **Build Help Site: the button beside a broken link or a missing image opens the topic it is in.** It only opened the Pages tab. When the link comes from a comment in your code, the log opens and names every page and link.
- **Delete the old pages first also deletes the pages of the Sandcastle site that was in the folder before.** They stayed there. Your own files still stay.

### Fixed

- **Every ticked project is on your help site.** A project without an XML documentation file was left out of older sites, and a warning told you to untick it and tick it again. ShinyDoc now makes that file itself in every site.
- **Problems on the site no longer lists broken links and missing images of an old site.** Only the pages of the last build are looked at.

## [0.1.25] - 2026-12-31

### Changed

- **Page styles Shiny Doc and Portal: more room beside the logo.** The menus in the header start further from the name of the site, and as many of them fit as before. Build your help site again to get it.

## [0.1.24] - 2026-12-30

### Added

- **Docs Hub ▸ Health: Fix and save all.** One button fixes everything the list shows and saves the files. What needs words, your AI writes, or the template when you have none. You can undo it.
- **Health: Word is right.** A word that is not misspelled goes into your dictionary, and every finding about it leaves the list. Tick several to do them at once; **Undo** is in the message.
- **Malformed comments can be fixed.** A comment the compiler cannot read, such as one without `</summary>`, says which tag is missing, and is deleted and written again with AI or from the template. **Document with AI** does that too; it did nothing before.

### Changed

- **Solution Settings: the sample page looks like your page style.** Shiny Doc and Portal show their start page and another page, Explorer its columns, Side by side its dark code panel.
- **Page styles Shiny Doc and Portal: All topics instead of More.** The header shows as many topics as fit, and **All topics** lists every one with its pages. **More** did not say what was in it. Build your help site again to get it.
- **An empty title says what your site shows instead:** the name of the solution.

### Fixed

- **Health: what you fixed leaves the list at once,** also what waits in Review. It stayed there until the next scan.
- **Health no longer says "The member has 0 parameters"** about an override whose comment names its parameters. Nothing was wrong with it, and no fix could end it.
- **Health: the AI buttons are no longer grey without a reason.** They stayed grey when you chose your AI after the scan, and on some outdated comments. One that is grey now says why.

## [0.1.23] - 2026-12-30

### Changed

- **Page styles Shiny Doc and Portal: a cleaner menu in the header.** The menu you are in has a line under it in your main colour instead of a filled button, a small arrow shows which menus open, and the search box is lighter and round. Build your help site again to get it.
- **Code boxes and cards take a soft tint of your main colour.** Every page style kept its own green or beige there, whatever your colours were.

### Fixed

- **Match your website gives the same result with every builder and page style.** With Sandcastle or DocFX chosen it left out your main colour, so the page style you chose later kept its own green or gold.
- **VS Code: Match your website works with every logo.** It took nothing at all from a website with a PNG, JPG, GIF or ICO picture, which nearly every website has.
- **A website without a header of its own** no longer leaves the page style's dark header in place: the header gets the website's page colour, and its links give the main colour. In dark mode the header is dark, unless your logo needs the light one.
- **Page styles Shiny Doc and Portal: the API has its own menu again** on help sites that keep their page addresses. It was hidden in **Guide**. The page style Explorer shows the right icons there.
- **Visual Studio and VS Code side by side: settings and help sites no longer vanish for a moment.** While one of them saved, the other could find no file and show the standard settings, or a solution without its help site.
- **Text on your main colour is white or black**, no longer a pale green.

## [0.1.22] - 2026-12-29

### Fixed

- **Page styles Shiny Doc and Portal: the title area stands out when your header is white.** With a header in the colour of the pages, the top of the start page was one white field. The area with the title and the search now has a soft tint of your main colour, with a line below it and one below the header. In dark mode it is dark, also when the header stays white for the logo.
- **The search box on the start page has an outline.**
- **VS Code: projects are read again when that stops halfway.** On a busy computer a solution could stay closed with **could not be loaded: The server disconnected unexpectedly**, or a project of it was missing. ShinyDoc now tries again by itself, up to three times.
- **VS Code: the status bar no longer stays on "Getting ready..."** when you go back to a solution whose last file you had closed.

## [0.1.21] - 2026-12-29

### Changed

- **AI looks at a comment before it writes a new one.** It judges each part against the code. What is still right stays word for word, and only what is wrong or missing is written. When everything is right, nothing goes to Review, and the comment is not offered again until its code changes.
- **Examples only where a call needs explaining.** ShinyDoc asks for one where you have to fill in an object first, pass a function, use an `out` or `ref` parameter, or give four values or more. No more examples for simple calls such as `IsValid(string)`, for methods that are there to be overridden, interface members, empty methods, and what a page calls in a postback.
- **What waits in Review is not offered again** by **Health** or **Batch Run**.
- **Page style Shiny Doc: one card for the whole API.** The start page had a card for every namespace. Now a single card, **API reference**, stands beside the cards of your guide, says how many namespaces and types there are, and leads to the list of them all. Build your help site again to get it.

### Fixed

- **Health no longer offers the same comments again and again.** A comment that ShinyDoc wrote, or that you marked reviewed, is outdated only when its code has changed. Words, values and JavaScript names in a comment are no longer reported as "does not exist"; only a member that a type of your solution really does not have is.
- **Mark reviewed ends a finding.** Some came back at the next scan.
- **Fix with AI does what each finding asks.** With missing comments, missing examples and outdated comments selected together, it rewrote the finished comments too.
- **Batch Run does what it counts.** The number behind each job is the number that is done, and a comment that two jobs cover counts once.
- **Page styles Portal and Shiny Doc:** the last card of the guide on the start page has its coloured edge again.

## [0.1.20] - 2026-12-29

### Added

- **Page style Shiny Doc**, the first in the list: the start page of **Portal** with its search box and cards, its menus across the top of every page and its type. Every other page has the menu beside it, as in **Standard**. New sites still start with **Standard**.
- **See how far a build is.** A bar over every tab of **Build Help Site** shows the step, such as **Copying the files (2,140 of 9,954)**, how far it is and how long it has been running. It reaches 100% only when everything is done; it used to stand still at 96% and 100%.

### Changed

- **Site builder shows what the page styles really look like.** The three builders are in a row, and below them are pictures of a real example site in every page style of the chosen one. The style you choose is shown large, its start page and the page of a class; click a picture for its full size.
- **Site builder is the first page of Solution Settings.**
- **The last part of a build is faster.** The files are copied and the finished site is checked several at a time.
- **The pages of your help site use the width of the window.** In a window of 1920 pixels the text of the page style **Standard** has 1,030 pixels instead of 770, and there is less empty space around it. **Compact**, **Classic**, **Portal** and **Explorer** are wider too, and the page is in the middle, in line with the bar at the top. **Side by side** has longer lines in a wide window; **Book** keeps its short lines. A page without **On this page**, such as the start page, gives that room to the text. Build your help site again to get it.

### Fixed

- **Page style Portal: the menus no longer slide under the search box.** The search box gets smaller first; menus that still have no room are in **More**. It follows the width of the window. Build your help site again to get it.

## [0.1.19] - 2026-12-29

### Added

- **A Save button in Review.** Accept writes a comment into your code; **Save 1 file** then shows beside **Accept all** until the file is saved.
- **Choose the AI model.** **Settings > AI > Model** and **Set up AI** list the models your account has with Claude or GitHub Copilot, such as Opus 5.6 and Opus 5.5. Any other one can be typed. **Newest Opus (recommended)** takes a newer version as soon as Claude has it. When your model is gone, ShinyDoc says so and goes on with the recommended one.

### Changed

- **Examples only where they make sense.** ShinyDoc asks for an example only for what other code calls: public methods with a parameter, once for all overloads, and the types you create to call them. No more examples for `OnLoad`, `Page_Load`, event handlers, `Dispose`, overrides, controllers, tests and properties.
- **You see the list before AI writes examples, and untick what needs none.** **Batch Run** shows it under **Add examples to public methods and types**; in **Health**, **Show** lists them all ticked, and **Add 34 examples with Claude** under the list starts it. Health's button started them all at once.
- **Shiny Doc is at the top of the code window's right-click menu**, directly under Shiny Claude when you have both. It was at the bottom.

## [0.1.18] - 2026-12-28

### Changed

- **Accept all in Review.** One button writes every waiting proposal into your code and saves the files, for example **Accept all 1,000 and save**. Parts you rejected stay out. You see how far it is, with **Stop**; what is not written keeps waiting. One message at the end says how many comments were written, with **Undo all**. It replaces **Accept all verified, high confidence**, which never took comments written by AI.
- **Reject all** (it was called Reject remaining) asks first when more than one proposal waits.

### Added

- **What waits in Review stays until you decide**, also when you close the editor or install a new ShinyDoc: open the solution again, and it is there to accept, reject or regenerate. It is kept on your computer only, in your own ShinyDoc folder, and deleted when nothing waits.
- **Try again** for a proposal that could not be written into the code. It is under **Failed**, with the reason.

### Fixed

- **A proposal whose text is already in your code no longer waits for ever.** Accepting it did nothing, and it stayed in the list.
- **Accepting several proposals of one file quickly, one after the other, no longer fails** with "The file changed and the code model has not caught up yet".

## [0.1.17] - 2026-12-28

### Changed

- **What builds the site and its page style are on one page: Solution Settings ▸ Site builder.** Choose the box of ShinyDoc, Sandcastle or DocFX: each says in full what it means, the chosen one has another colour, and its page styles are in it. The sample page beside them follows at once. The **Site builder** tab of Build Help Site is gone, and **Logo and colours** no longer has the page styles.

## [0.1.16] - 2026-12-26

### Added

- **ShinyDoc for VS Code has all the windows**: Docs Hub, Build Help Site, Solution Settings, Settings, Batch Run, Command Palette, Set Up AI and what opens from them, the same as in Visual Studio. What is new there is in `vscode\CHANGELOG.md`.
- **Six more page styles for sites built with ShinyDoc:** Compact, Classic, Book, Side by side, Portal and Explorer, beside the look they have now, which is called **Standard** and stays the default. **Solution Settings ▸ Logo and colours ▸ Page style** shows a small picture of each in your own colours. All have light and dark mode, and all take your colours and the ones of your website. Page addresses stay the same in every style.
- **A Word document from ShinyDoc's own builder, and with DocFX.** Tick **Word document** in **Build Help Site ▸ Build**, alone or beside a website. It has every page, with a title page, a table of contents, page numbers and links. Microsoft Word is not needed to make it. In Word, choose **Update Field** on the table of contents to see its page numbers.

### Changed

- The page styles of Sandcastle are chosen from pictures, too.
- **A new question in Ask, and its answer, scroll into view.** Scroll up, and what you read stays where it is.

### Removed

- **Collapse and Expand documentation comments** in the Command Palette. They only said that they were not available yet; Visual Studio's own outlining does it.

### Fixed

- **Settings ▸ About shows the version you have.** It always said 0.1.0 (preview).
- **A proposal in Review no longer stays "running" for ever** when AI had it ready while Review was opening.
- **Regenerate in Review was off although it could run.**
- **You can type a font's name** in **Solution Settings ▸ Logo and colours**. The boxes only let you pick from the list.
- **In a narrow Docs window** the running batch, the queues, the reasons of a change and the names in History, Usage and Ask are no longer cut off.
- Text in a box starts where its grey example starts, and the boxes have room for more of it.
- In high contrast, the name of the queue that shows in Review can be read.
- **Tab goes through Files to skip, Dictionaries and Settings bundle from top to bottom**, and nothing of their last row is cut off.
- **Tab goes on to the next box in Words to use and avoid** and the other word lists. After a changed word it led nowhere, and what you typed next was lost.

## [0.1.15] - 2026-12-26

### Added

- **Site builder has a tab of its own** in **Build Help Site**: one list with ShinyDoc, Sandcastle and DocFX, and under it, for each of them, when to choose it, what you get, how your readers open it, what has to be installed and what it cannot do.
- **ShinyDoc for VS Code runs on Linux and macOS too**, and so do ShinyDoc's own help builder, DocFX and the command line (`dotnet shinydoc.dll`). Our tests ran on Windows only so far. What is new in VS Code is in `vscode\CHANGELOG.md`.
- **Public types and members** is in the list of what the site shows, ticked and locked. Public code was always on the site, and the list did not say so.

### Changed

- **AI on means that AI writes.** While AI is on, typing `///` or `'''` has AI write the comment, and **Document This** is **Document with AI**; the menus show only that one. A small note at the comment says that AI is writing. Type on, or press **Escape**, and it stops. The popup has **Use AI**, already ticked: untick it for a comment from the templates. While AI is off, everything is as before.
- **Commands without a form with AI ask first.** Re-Document This, Document Type, Document File, Document Project and Document Changed Files write from the templates; while AI is on they say so before they start.
- **Typing never opens a question.** When AI still needs your OK for a solution, a typed `///` sends nothing and offers **Document with AI**.
- **Help Site is now called Build Help Site**, in the menus and on the window. Opening it still builds nothing.
- **New help pages are Markdown, whatever builds the site.** Pages for Sandcastle started in MAML before. **Blank MAML page** is still there for sites built with Sandcastle and sites that have such pages.

### Fixed

- **A comment that was only begun no longer leaves its `///` behind** under the comment that AI writes.
- **A Markdown page now works the same with Sandcastle as with the other builders.** Links to other pages' files, `xref:` links and tokens such as `{@product}` were not resolved, a link to a hidden page led nowhere, and links inside code samples were changed.
- Search and links to headings treat the capital ẞ like ß.
- **Misspelled words could stay unmarked after start-up** until the next edit: a file that was checked in the moment a language finished loading was not checked again.

## [0.1.14] - 2026-12-26

### Added

- **ShinyDoc for VS Code**, a first beta, for Windows on x64. It has the same comments, AI engines, checks, settings files and help sites as ShinyDoc for Visual Studio. What it does, and what it does not do yet, is in its own changelog, `vscode\CHANGELOG.md`.
- **A help site needs no project setting any more.** A project whose **Documentation file** setting is off, as in every new project, is documented like the others: ShinyDoc makes that file itself, in a folder of its own. Your projects, their build and their output stay as they are, and the log says for which projects it was done.

### Changed

- **Your existing sites get no more projects by themselves.** A site from before this version still leaves out the projects without a documentation file. To add one, untick and tick it again in **Help Site ▸ What to include**, or choose **All**. A site of which no project had that file could not be built at all; now it has all its ticked projects.
- The build says more clearly why a project is not documented, and what to do about it.
- **Document Changed Files** and **Document Project** ask one short question, "Document the 3 changed files?", and count only your files: generated files and your files to skip are neither counted nor listed. When nothing changed, ShinyDoc says so and asks nothing. A project you just chose is not asked about again.
- **A command over several files that has to leave one out** ends as done, says how many comments were written, and gives the reason for the file it left out. It ended as failed.
- **The mark at a comment that no longer fits** says only what is wrong, for example "The parameter truck is now called harbour." Health and Review use the same words.
- **One name for one thing.** The light bulb's actions are called what the menu calls them: **Re-Document This**, **Document Type**, **Exclude from Documentation**, **Mark as Developer Docs**, **Move Comment to External File**, **Improve with AI**, **Add Example**. The AI engines are **Claude** and **GitHub Copilot** everywhere, also in the menu's first line.
- **Set Up AI** no longer says **Turn on AI** when AI is already on, and its button is then **Save**.
- **The question about a solution's GhostDoc settings** has the buttons **Convert** and **Don't convert** instead of Yes and No.
- A message names a help site once: "The help site did not build", or, for a site with a name of its own, "The help site "Public API" did not build".
- **A solution's settings never loosen your privacy choices.** What a repository brings along in `.shinydoc\settings.json` can only
  make them stricter: the consent question, what is sent with a request, files never sent, hidden passwords and keys, the log
  of what was sent, the size from which a batch asks, and ghost text. Your own "None (AI is off)" always stays off. Where a team's
  value has no effect, Settings says so.
- **Files never sent:** your team's patterns and your own now count together. Before, a team's list took the place of yours.
- **A team can still name the AI engine** for colleagues who have chosen none. ShinyDoc then always asks before anything is sent,
  also when you switched that question off for your own engine.
- **A folder from somebody else cannot answer for you.** Your answers to the consent question, and what you set for yourself in one
  solution about AI, are now kept in `%LOCALAPPDATA%\ShinyDoc\solutions`, no longer in the solution's `.vs` folder. **ShinyDoc
  therefore asks once more for each solution.** A "no" from before still counts; what is in `.vs` can only make things stricter.
- **Settings ▸ AI with "Applies to: This solution":** a choice that is less private than what applies is kept for you only and is not
  written to the team's file.

### Fixed

- **Sandcastle builds the sites of .NET projects.** A site with a .NET project, such as one for .NET 10, or with .NET Standard projects only, stopped with BE0073 or BE0070. So did a project for several frameworks when the first of them was not .NET Framework. Now all of them are documented, with the same pages as with ShinyDoc's own builder. Sites that could be built before stay as they are.
- **A help build never replaces a file of yours or another site.** When the output folder, or the folder you publish to, has a page that ShinyDoc did not write, such as your own `index.html`, or the help site of another solution, the build stops before it changes anything, names the folder and says what to do. Sites of earlier versions, and the old site of a solution converted from GhostDoc, are replaced as before.
- **The spell checker no longer marks the names of your code.** In the comment of an element, its own name, its parameters, its type parameters and the types in its declaration are right, also a part of such a name.
- **A folder with a percent sign in its name**, such as `My%20Shop`, no longer hides a solution and its comments from a help build. The .NET SDK and Sandcastle themselves cannot build in such a folder; the build now says so, with the name of the folder.
- A second build of the same help site no longer blames "another Visual Studio" when it is another window.
- **Document Changed Files** in a Git repository no longer starts a program that the repository's own settings name (`core.fsmonitor`).
- **Open site** opens only a page or a folder, never a program that a site's file names as its output folder.
- **Comments in `#if` blocks:** a new comment for a class or member inside an `#if` is now written inside, directly above it. It was
  written above the `#if`, and in the other configuration (such as Release) it belonged to the next member. Only when the `#if`
  holds nothing but attributes or modifiers does the comment go above it. The same goes for `#else`, `#elif`, Visual Basic and what AI writes.
- **Visual Basic:** typing `'''` above a class or member in the first three lines of a file now writes the comment, too.

## [0.1.13] - 2026-12-26

### Changed

- **Help sites built with ShinyDoc need .NET 10 or later**, as those built with DocFX do. Every .NET workload of Visual Studio 2026 installs it. Without it, the build says so, with the address of the download; Sandcastle needs none. The sites and the addresses of their pages stay the same.
- **`shinydoc.exe` runs on .NET 10 or later.** Its commands and exit codes stay the same. If you use a copy of the `Cli` folder, copy the whole folder again.
- **A build server needs less.** With the .NET SDK alone, `shinydoc.exe` builds sites with ShinyDoc and DocFX. Visual Studio's MSBuild is needed only for projects that only it can build, and for Sandcastle.
- **What a help build starts sends nothing to its maker.** The .NET SDK and MSBuild run without their telemetry, also Visual Studio's, and their first run changes nothing of yours.
- **Clearer messages when a help site is not built:** the .NET SDK that a `global.json` asks for is not on the computer; a folder has a name that Windows does not allow; the path of the solution is too long.

### Fixed

- Visual Studio could stop responding after typing `///` when ShinyDoc wrote to its log at the same moment.
- Each line of a help build has its own line in the Output window's ShinyDoc pane.

## [0.1.12] - 2026-12-25

### Added

- **Three builders for a help site.** **Solution Settings ▸ Logo and colours ▸ Build the site with** chooses ShinyDoc's own builder, Sandcastle or DocFX for each site. New sites start with ShinyDoc's; existing sites, and those converted from GhostDoc, stay with Sandcastle until you change them. Your pages, texts, colours and page addresses stay. What only another builder can do, such as compiled help or a page style, is kept and comes back with it.
- **ShinyDoc's own builder** is fast, downloads nothing, and its sites work opened from disk and on any web server: a menu of the whole site, light and dark, for wide windows, phones and paper. ShinyDoc's own site of 4,400 pages takes half a minute.
- **The search of such a site** finds what you mean: types and guide pages first, `Type.Member`, words with a typing error (it says which word it took instead), and whole questions such as *how do I add a rule*. **Ctrl+K** goes to it.
- **More on the pages:** an interface lists the classes that implement it, a type lists all its interfaces, a member says what it overrides, and a click shows a picture in its full size.
- **DocFX** gives a site the look of many open source projects. ShinyDoc prepares the pages, so they say the same at the same addresses as with the other builders, and the site works opened from disk, too. The first build with it downloads DocFX (60 MB); it runs on .NET 10, which every .NET workload of Visual Studio 2026 installs.
- **Help Site ▸ Build** says what the site is built with, with **Change**, and offers only the formats that builder can make. With ShinyDoc and DocFX, the website, IntelliSense files and Markdown files can be built together.
- `shinydoc build-site --builder shinydoc|sandcastle|docfx` builds with another builder this one time; `shinydoc list-sites` names the builder of each site.
- The build log and report say which builder ran, which chosen formats it does not make, and when a setting has no effect.

### Changed

- New pages are Markdown; they start in MAML only when the site is built with Sandcastle. **Blank MAML page** is there only for such sites and for sites that already have MAML pages.
- The sample page, the colours and **Match your website** follow the builder. ShinyDoc's pages have an eighth colour, **Marks**.
- The page style list shows only with Sandcastle, the only builder with several.
- `shinydoc check-site` and the review after a build are much faster on large sites (4,400 pages: 4 seconds instead of 52, and 13 instead of 71).
- **Health ▸ Help site** counts thin pages much the same with every builder and leaves out pages that only lead to another one. **Problems on the site** shows build warnings in words.
- **Cancel build** works until the finished pages are copied into the output folder; then the build finishes.
- `shinydoc build-site` says when a solution has no saved help site, and with which builder the standard one is built.
- **New link** is gone from **Help Site ▸ Pages**: no builder ever put such a line on the site. Write the link on a page instead.
- Links in new Markdown pages have one form, `[text](@T:Id)` and `[text](@topic-id)`, which all three builders read, so changing the builder never breaks a page. `xref:` links in your own pages work with ShinyDoc and DocFX.
- ShinyDoc is a larger download: 24 MB instead of 16, because it brings its own builder.

### Fixed

- A page of the old site that is open in another program, or a full disk, no longer leaves a mix of old and new pages: ShinyDoc looks first, changes nothing, and names the file or the disk. **Cancel** cannot leave a mix either.
- A help site with pages whose path is longer than 260 characters is published, checked and reviewed.
- The programs of a help build end with Visual Studio. Before, they went on after it was closed.
- The same site cannot be built twice at the same time, in two Visual Studios or by `shinydoc.exe`; the second build says so.
- The **Log** shows umlauts and other letters in file names and in MSBuild's messages. When a project does not build, the reason is its first error.
- A page whose name changed only its capitals gets the new name, so web servers that know the difference find it.
- Commands before and after a build run in the right folder when the solution is on a network path, and one that ends with a negative exit code counts as failed.
- A wrong MSBuild path in a site's file is a warning; before, Visual Studio's own MSBuild was used without a word.
- `shinydoc build-site` returns 1 when the build fails and 3 only when there is nothing to build. When no site file can be read, it builds nothing.
- A build whose log cannot be written, for example because the disk is full, fails with that sentence.

## [0.1.11] - 2026-12-25

### Added

- **Extensions ▸ Shiny Doc** says at the top whether AI is on, with a coloured dot: green when it is on, amber when the AI
  needs a sign-in or is not installed, grey when it is off. Choose the line to set up AI.
- **Tags.** Mark code in its comment, for example with `<internal/>`, or with an attribute such as `[Beta]`, and choose for each help site whether it includes that code. **Solution Settings ▸ Tags** has the list for the whole team; it starts with `<developer/>` and `[Obsolete]`. **Help Site ▸ What to include** has a checkbox for each. GhostDoc's `<tags>Internal</tags>` means the same as `<internal/>`. The build log says how many types and members each tag left out.
- **How this works**, a link beside the **Theme** box or at the top of every ShinyDoc window and dialog, opens the guide at the page about what you are looking at. Each of those pages starts with what the window is for and one example.
- Buttons, boxes and lists in ShinyDoc's windows have a tooltip in plain words, many with an example. It shows with the mouse and with the keyboard, also on a button that is off, and screen readers read it.
- **Solution Settings ▸ Templates**: each sentence has an example under it, and its tooltip says which code it is for.
- **Batch Run**, opened with a project selected in Solution Explorer, starts with that project chosen.
- **Help Site ▸ Build ▸ After a build**: open the site in your browser, and check the external links.
- **Mark as Developer Docs**, beside **Exclude from Documentation** in **Shiny Doc ▸ Comments**, the light bulb and the command palette. It adds `<developer/>` to the comment: documentation for the people who work on the code. The help site leaves it out unless the box `<developer/>` is ticked in **Help Site ▸ What to include**, under **Code with these tags**. GhostDoc's `<tags>Developer</tags>` counts the same. When the comment also has another name in `<tags>`, such as API, a message says that the page can still be on the site.
- Everything that writes a comment keeps the tags that leave code out of a help site: `<exclude/>`, `<developer/>`, GhostDoc's `<tags>A;B</tags>` and your own, such as `<internal/>`. That is Document This, Re-Document This (also when the old comment was broken), Document with AI, the comment panel and the removal of default comments. None is copied from a base member or a template, and an `<exclude/>` in a code sample (CDATA) stays as you wrote it.
- **Exclude from Documentation** and **Mark as Developer Docs** are in the command palette.
- **Solution Settings ▸ CSS and JavaScript**: your own CSS and JavaScript, added to every page of the help site when you build it. The CSS comes after ShinyDoc's own styles, so your rules win; the JavaScript runs in the reader's browser after the page has loaded. Both are files in `.shinydoc\sites\`, beside the help site they belong to, and **Open in the editor** opens them in Visual Studio.

### Changed

- **Help Site ▸ What to include** is one plain list of checkboxes, in two columns that line up through all groups, and in one column in a narrow window. The presets, the detailed switches, **Leave out by attribute** and the tab **Comment rules** are gone.
- Code marked `[Obsolete]` or `<developer/>` is left out of a site until you tick it. This also holds, once, for sites saved by an earlier version; a site that left out other attributes, but not `[Obsolete]`, keeps showing obsolete code. Those other attributes go into the list of tags when you save the site.
- `<exclude/>` in a comment always keeps that code off the site; there is no switch for it any more. The button that writes it in Health and in the Comment tab is now called **Leave out of the site**.
- **Help Site ▸ Build** shows its options directly, without **More build options** and **Advanced**. Options that left the screen keep the value a site has.
- **Markdown files** and **Word document** are each built on their own: ticking one unticks the other formats. For a website too, add a second help site.
- **Problems on the site**, under the result of a build, lists broken links, missing images, hidden drafts and build warnings, each with a button to the place to fix it. Without problems there is no list. How each setting was applied now stands at the end of the **Log**.
- **Pages** and the namespace summaries wait for **Save**, like the other tabs. Adding, moving and deleting a page still happen at once.
- **Settings** has one choice, **Applies to**: **All my solutions** or **This solution**. **History** is now called **Earlier versions**. Fewer rows, no **More** and no **Show advanced**; values already saved for settings that left the screen still work. The theme is chosen in the **Theme** box at the top of every window.
- **Solution Settings ▸ Comments** has four short parts. Acronyms and abbreviations are together under **Short forms**, and spelling follows the **Language** of the comments. The user name, the company and your named values are now with the **File header** template.
- **Solution Settings ▸ Templates** switches between **Sentences** and **Whole template**.
- **Health** says in one line how much is documented and lists the problems in plain words, each with its fix, for example **Fix 23** or **Rewrite 15 with Claude**. The tooltip of each says whether it uses AI and whether you review the result first. Comments that no longer match the code are called outdated. **Scan history and export** is a link.
- The **Comment** tab says **From template** instead of **Regenerate** and shows Remarks and See also without folding.
- **Batch Run** is one page: where, what to do, which code, and how. It counts as you choose and says how many comments it is and about how long it takes. **Type summaries** and **Namespace summaries**, which were always grey, are gone; namespace summaries are written in **Help Site ▸ What to include ▸ Namespaces**.
- The style guide assistant shows what your comments look like today without folding.
- A site converted from GhostDoc opens with its scopes and tags already ticked, and its tags are in the list. With private members on, private fields are on the site too.
- One menu item per window: **Build Help Site** and **Documentation Health** are gone from the menus. **Help Site** has the Build button and is now in the solution's right-click menu, too; **Docs Hub** has the Health tab. No menu starts a build. In the command palette, "build" finds the help site.
- **Exclude from Documentation** says so when the element is excluded already.
- The spelling check leaves the names in `<tags>` alone.
- **Custom style sheet** is no longer on **Logo and colours**. A site that has one shows it on **CSS and JavaScript**, and Save writes the same file. When that file is gone, a line says so, and **Forget this file** takes its name out of the site.
- The build log says in one line when your CSS or JavaScript is not in one of the formats you build.

### Removed

- The batch filters **skip test projects** and **skip excluded elements**.
- **What to document next**, the readability review of the whole site and **Page addresses** on the **Build** tab. **Improve readability** on a page stays, and a site keeps the addresses it has.
- The page **Theme** in Settings, and **Change theme...** in the command palette. The **Theme** box is at the top of the windows.

### Fixed

- The menu in Extensions was still called ShinyDoc and had no icon. It is **Shiny Doc** now, with the icon, and so is the
  submenu in the code window. The submenus are called **Comments** and **Spelling**.
- **Health**: a fix for outdated comments also took the comments of the other row. It now takes only its own.
- **Solution Settings ▸ Logo and colours**: texts on the sample page were cut off in a narrow window.
- Text you are typing in Solution Settings or Help Site stays when the site's files change outside, or when **Match your website** finishes meanwhile.
- When a file of a help site is read-only or in use, saving, renaming and deleting change nothing, and the message names the file.
- A help site made with a newer ShinyDoc no longer disappears from the list. You can open it and look at it; ShinyDoc says that it needs an update to change or build it, and leaves its files as they are. `shinydoc build-site` says the same.
- A site file that cannot be read is now named in the Help Site window. Before, the site was just missing.
- When a help site cannot be deleted, or its deletion cannot be undone, the Help Site window now says why. Undo can then be tried again, and the site comes back with its pages.
- **Solution Settings ▸ Templates**: the example for tests shows the brackets that the comment really gets.
- **Settings bundle**: after an import, ShinyDoc said History could bring the old settings back. It is **Earlier versions** in Settings, and it now says so.
- **Docs Hub ▸ Review ▸ Usage** said that the log also keeps the answers. It keeps the requests.
- **Help Site ▸ Pages**: the page's title is no longer cut off in a narrow window.
- A file header template keeps an `<auto-generated/>` tag.
- **Help Site ▸ Build** could say that MSBuild was not found while the computer was busy.

## [0.1.10] - 2026-12-24

### Added

- **Solution Settings ▸ Title, header and footer** has a **sample page** beside the fields that follows what you type. Each
  field has a number, and the same number stands where the pages show it.
- **Show "Built with ShinyDoc"** under **Footer text**: clear it to leave that line out of your pages. The page source always
  names ShinyDoc.
- `{Version}` in the header or footer text shows the site's version.
- **Extensions ▸ Shiny Doc** has the ShinyDoc icon, and so has the submenu in the code window.

### Changed

- The menu in Extensions and the submenu in the code window are now called **Shiny Doc**, with a space.
- **Match your website** and the colours in Solution Settings now work with every page style. The Classic and Default 2022
  styles show your seven colours, too, and matching a website no longer changes the page style. A site in one of these styles
  that already had colours saved shows them after the next build; clear the boxes to keep the style's own.
- An empty **Title** with a logo shows only the logo at the top of the pages; in the Modern page style the logo
  then opens the start page. Without a logo the solution's name shows, as before.
- A logo without alternate text is read aloud as the site's name.
- The lines under the fields say where the pages show each text, as the built pages do.
- **Help site** stands before the list of sites, and its tooltip says what the list is for.

### Fixed

- **Solution Settings ▸ Comments**: the button beside a long value, for example **What is checked**, was cut off. A long
  value now takes two lines at most; point at it to read all of it. The same in Settings.
- A wrong **Feedback address** drew a red frame round the text at the top of the page. Now only its own box is red.
- An **&** in the header or footer text, or in the company's name, stopped the whole help build.
- A Help Viewer file could not be built for a solution with a dot, an **&** or a **#** in its name.
- The colours, the font and the style sheet of your own now also count for the pages of compiled help and Help Viewer files.
- A **Feedback address** that is not an e-mail address was published as a broken link. The build now leaves it out, and the
  **Log** says so.

## [0.1.9] - 2026-12-24

### Added

- **Solution Settings** (Extensions ▸ ShinyDoc, or **ShinyDoc Settings...** when you right-click the solution): one window
  with one **Save** for the help site's title, header, footer, logo and colours, the templates, and how comments read. It
  is kept with the code, so the whole team gets it.
- **Match your website**: enter your website's address and choose **Use its colours and logo**. The help site takes the
  website's colours, logo and favicon, and colours that would be hard to read are made readable. **Undo** goes back one
  website at a time.
- **Save** and **Discard changes** in Solution Settings, Help Site and Settings. Nothing is saved until you choose **Save**
  or press **Ctrl+S**; a star in the window's tab marks unsaved changes, and closing the solution or Visual Studio asks
  first. **Build** saves the help site before it builds.
- **Improve readability** (Help Site ▸ Pages) shows its suggestions on the page: the text now, the new text with the
  changed words marked, and why. Tick the ones you want and choose **Apply**; **Undo** puts the page back. Links, code,
  images and numbers stay as they are. **Improve this page...** in the site check starts the same.
- **Sign in** wherever an AI engine needs it: in **Turn on AI**, in **Settings ▸ AI ▸ Account** and beside error messages.
  Each AI shows its account and plan, with one button beside it: **Sign in**, or **Reauthorize** to change accounts. For
  Claude, choose your Claude subscription or the Anthropic Console. The sign-in is the engine's own, in its own window.
- **Edit the Template for This** in the code window opens the template that writes the comment at the caret.
- Templates show the sentences they write, with an example; the whole template is one click away.
- **Company** for a help site: `{CompanyName}` in the header or footer text is the same on every computer.
- **Use it for everyone here** gives the team a value you already have for all your solutions.

### Changed

- **Docs hub ▸ Health**: choose **What to scan** first: a project (the open file's is chosen for you), the whole solution, or
  only some files. The button names what it scans, a line says what a scan does, and **Cancel** stops it at once. The
  findings can also be read in a narrow window.
- Style guide, Templates, Words, Spelling, Health checks and Files to skip moved from Settings to Solution Settings. The
  search in Settings still finds them and opens them there.
- The Help Site window has four tabs: What to include, Pages, Build and Log. **Title, logo and colours...** opens Solution
  Settings.
- The scope "This solution" in Settings is now called **Only me, in this solution**.
- **Describe a rule** and **Teach by example** put their result on the page, where it waits for **Save**.
- Words for all your solutions give way to a style guide that has words of its own.
- While AI is off, **Improve readability** opens the set-up of AI instead of being greyed out.

### Fixed

- **Health** froze Visual Studio for minutes on a large solution. It now stays quick with tens of thousands of findings,
  and coverage is compared only with earlier scans of the same project or solution.
- A damaged site file, for example one half way through a merge, is no longer overwritten.
- **Save** no longer says it worked when ShinyDoc cannot read the settings file; it names the file and the reason.
- A teammate's change to a template or a setting is no longer overwritten without a word; it stays in **Earlier versions**.

## [0.1.8] - 2026-12-23

### Added

- **Help Site ▸ Pages**: **Preview** shows the whole page as its file has it now, MAML or Markdown, in the site's own
  colours: headings, lists, tables, code, notes and pictures, with tokens and snippets filled in. A link to another page
  selects that page; a link to a website opens the browser. After a save in the editor the preview shows the new text.

### Changed

- **Theme** stands at the right end of each window's own top row, no longer on a row of its own. In the Help Site window
  it is after **Build**; in dialogs it is beside the title or the buttons.
- **Help Site ▸ Settings ▸ Colours**: each colour has a number and a line that says where it is used, and the sample page
  has the same numbers. The sample page stays in view while you scroll.
  - An empty box shows the colour the page style really uses; these colours follow the page style you choose.
  - All colours show at once; **Show all eight colours** is gone. The **Primary** colour is no longer offered, because no
    page of the Modern style shows it. A value you set stays in the profile.
  - With **Classic** and **Default 2022**, which keep their own colours, the tab says so instead of offering boxes that
    change nothing.
- **Help Site ▸ Settings** says that changes are saved as you make them and show in the site after the next build.

### Fixed

- The menu of a built site could stay at "Loading": in a browser that refuses storage to pages opened from disk, such as
  Brave, and when the reader had chosen a code language on another site that this one does not offer.
- The **Body text** colour changed only the menu. It now changes the page, the menu and the footer.

## [0.1.7] - 2026-12-23

### Added

- **Theme** at the top left of every ShinyDoc window and dialog: the theme changes at once, in all of them.
- **Help Site ▸ Log**: the lines of the running or the last build. Show the steps, only warnings and errors, or
  everything; copy the lines, or open them as a file. The "build warnings" finding opens this tab.
- **Text font** and **Code font** for a help site (Help Site ▸ Settings).
- Help websites in the modern page style are easier to find your way in:
  - a menu of the whole site beside every page, with the current page marked; what you opened stays open from page to
    page;
  - breadcrumbs, and a title that links to the home page;
  - **Previous** and **Next** on the pages of the guide;
  - the arrow keys open and close the menu's branches, and **Skip to content** goes past it;
  - after a new build a browser shows the new menu and colours, not the ones it kept.

### Changed

- One AI command, **Document with AI...**, replaces **Document with Claude** and **Document with Copilot** in the menu,
  the code window and the command palette (`Extensions.ShinyDoc.DocumentWithAI`). A small popup names the element, has a
  tick **Include an example** that is remembered, and says which AI writes the comment and how it phrases; **Enter**
  starts it. The light bulb has the same command. While AI is off, the same popup asks both questions and turns AI on. **Add Example** stays a command of its
  own.
- The Help Site window has one row of five tabs instead of the list on the left:
  - **Settings** comes first, with the title at the top (it was Appearance);
  - **What to include** has the projects, which were in Build, and the types and members (it was API);
  - **Pages** has the topics, tokens, media and snippets (it was Content);
  - **Build** has the status, publishing, the output and the formats on one page (it was Overview and Build), with
    **More build options** and **Check the site** folded;
  - **Log** is new.
- The site switcher shows only when the solution has more than one site. The first extra site is added at the bottom of
  Settings, with **Add another help site to this solution**.
- A GhostDoc configuration with the Classic theme becomes a site in the modern page style, unless it also builds compiled
  help or a Help Viewer package, which need the classic style.
- Search results of a help website in the modern page style open in the same browser tab; **Back** returns to them.
- References that have no page on the site are one warning in the build's log, with their number. **Everything** lists
  them.
- **Show the log** in the Build tab and after a failed build; **Last build details** is **Applied settings** now.
- Another help site gets an output folder of its own. The Build tab says so when two sites are built into one folder.
- ShinyDoc starts in the look of the Visual Studio theme you use: **Blend in** is the default theme now (it was
  **Browncoat**). A theme you picked stays.

### Fixed

- Text in ShinyDoc's windows no longer draws too large at 150% display scaling.
- The help site's project list comes from the open solution, and the build uses the same list. A new site documents every
  project except the test projects.
- Closing **Document with AI** or **Turn on AI** with the window's X stops what it was doing.
- The chosen code font and code background of a help site apply to all code on its pages.
- Saving one tab of the Help Site window no longer undoes a change made in another.

## [0.1.6] - 2026-12-23

### Fixed

- The Help Site, Docs Hub and Settings windows could open blank and stay blank, for example when Visual Studio had
  opened the window by itself before ShinyDoc was ready. The screen now always appears in the window.

### Changed

- **Add example** in the Docs hub starts at once, like **Add Example** in the code window; its four options are gone.

## [0.1.5] - 2026-12-23

### Fixed

- Comments written with AI are complete: the summary, type parameters, parameters, return value and exceptions are
  always written. A style guide could switch parameters and returns off; it can now only add tags.
- They are written for someone who has not seen the code: every parameter says what it means for the caller, including
  `out` values and null, instead of repeating its name or retelling the body.
- A link to a type ShinyDoc does not know reads `System.Guid`, not `T:System.Guid`.

### Changed

- Setting up is one small screen, **Turn on AI**: which AI, and (optional) how it should phrase your docs. It replaces
  the four steps of Welcome and the question "Choose an AI engine", and the open solution is not asked for consent again.
- **How your docs should read** (Settings ▸ Style guide) is a plain text box; what you write goes with every AI request.
- GhostDoc: the Help site asks once whether to convert a solution's GhostDoc files, only when there is something to
  convert. The import wizard, its menu, palette and Settings entries, and "Take over a GhostDoc theme" are gone.

## [0.1.4] - 2026-12-23

### Changed

- Everything has one name now. The libraries (called DocKit until now), their namespaces, assemblies and tests are
  ShinyDoc.*, and so are the folders:
  - the team folder beside the solution is `.shinydoc\` with `shinydoc.json` (it was `.dockit\` with `dockit.json`);
  - personal files are only in `.vs\ShinyDoc\` (some were in `.vs\DocKit\`).
- A solution that has the earlier team folder keeps its settings: the first time ShinyDoc or `shinydoc.exe` opens it,
  `.dockit\` is copied to `.shinydoc\`, and you are told. The earlier folder stays where it is: commit the new one, and
  delete the old one when everyone on the team has this version.
- Ask says exactly what **Include code** sends: the method bodies of the members found for your question, not only of
  the ones the answer cites. The note wraps in a narrow window instead of being cut.
- Help websites in the modern style fade briefly from page to page when you follow a link, instead of jumping (served
  or opened from disk; off when Windows is set to show fewer animations). Long names in their table of contents stay on
  one line.

[1.0.10]: https://github.com/danvandervaart/ShinyDoc/releases/tag/v1.0.10
