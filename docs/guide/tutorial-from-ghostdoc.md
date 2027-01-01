# Tutorial 4: Move from GhostDoc

*New ship, same cargo.* You take a solution that has GhostDoc help configurations, convert them, and build the same site with
ShinyDoc. GhostDoc's files are only read, never changed, so you can go back at any moment.

**You need** a solution with GhostDoc files, such as `Pelican.Shipping.sln.GhostDoc.xml`, and ShinyDoc installed. Both extensions can
be installed side by side.

> **Shortcut keys:** when both want **Ctrl+Shift+D**, Visual Studio gives it to one of them. Choose which in **Tools ▸ Options ▸
> Environment ▸ Keyboard**.

## 1. Your comments need nothing

GhostDoc writes ordinary XML comments, and so does ShinyDoc. Open a file, put the caret on a documented method and choose
**Document This**: your text stays, and only what is missing is added.

## 2. Convert the settings

1. Commit your code, so you can see what is added.
2. Choose **Extensions ▸ Shiny Doc ▸ Build Help Site**.
3. ShinyDoc asks whether to convert the GhostDoc settings it found. Choose **Convert**.
4. Choose **Show details** and read the report. It lists what was converted, and what has no equivalent.

Each help configuration is now a help site, with its contents, pages, tokens, snippets and images. Your settings, files to skip and
dictionary came along ([where things go](howto-import-ghostdoc.md#where-things-go)).

No question? It was answered before, or the solution has a ShinyDoc site already.
[How to be asked again](howto-import-ghostdoc.md).

## 3. Build beside the old site

The new pages can have the same names as the old ones, so the first build would replace them. To compare first:

1. On **Build**, change **Output folder**, for example to `Help-ShinyDoc`.
2. Choose **Save**, then **Build**.
3. Open both sites next to each other.

Converted sites are built with **Sandcastle**, as before, so compiled help (`.chm`) still works.

## 4. Try the fast builder

If you need no compiled help, try ShinyDoc's own:

1. Choose **Title, logo and colours...**, then **Site builder**.
2. Choose the box **ShinyDoc** and a page style.
3. Choose **Save**, and build again. The addresses of the pages stay the same.

A theme you made for GhostDoc is not converted. Set your logo and colours on **Logo and colours**, or take them from your website
with one button.

## 5. See what the comments need

Open **Docs Hub ▸ Health** and choose **Scan**. Comments that no longer match their code are at the top, whatever wrote them. Go on with
[Document a whole solution](tutorial-whole-solution.md#1-find-out-where-you-stand).

## 6. Switch over

1. Set **Output folder** back to the old one, if your readers should find the new site at the old address.
2. Tell your build server: `shinydoc build-site` replaces the old step. For GitHub and Azure, [a button](howto-build-server.md) sets
   it up; for others, see [the command line](howto-command-line.md).
3. Commit the `.shinydoc` folder.

Keep GhostDoc's files as long as somebody on the team still uses them.

## From the command line

`shinydoc import-site` converts a help configuration without an editor. Without `--replace` it shows the plan and changes nothing.

*GhostDoc is a trademark of its owner. ShinyDoc is independent of it.*
