# Convert a solution's GhostDoc settings

When a solution has GhostDoc files (`<solution>.GhostDoc.xml` or its dictionary), the [Help site](help-site.md) asks once
whether to convert them, the first time you open it. It does not ask when the solution has a ShinyDoc help site already,
or when nothing in the files would convert.

> **In VS Code:** the same question comes when you open **Build Help Site**, behind the **ShinyDoc icon in the left
> bar**. The converted site is built with Sandcastle, which needs Windows; choose another builder to build it on Linux
> or macOS.

- **Convert** converts them and says when it is done; **Show details** opens the report of what changed or has no equivalent.
- **Don't convert** leaves everything as it is, and the question does not come back. To be asked again: **Settings ▸ Team and
  files ▸ Messages you chose not to see again ▸ Reset**.

GhostDoc's files are only read, never changed.

## Where things go

- Each help configuration becomes a [help site](concepts.md#help-site-profiles) with its table of contents, pages,
  tokens, snippets and images. The page files stay where they are, and the site can keep its page names, so links to
  it keep working.
- The site is built with Sandcastle, as before, so it can still make compiled help. For ShinyDoc's own, faster builder,
  choose its box in **Solution Settings ▸ Site builder** ([which builder?](solution-settings.md#site-builder)).
- The site gets the **Modern** page style, whose menu shows the whole site. A configuration with GhostDoc's Classic theme
  that builds compiled help or a Help Viewer package gets **Classic**, which those formats need. Change it in
  **Solution Settings ▸ Site builder**, under **Page style** in the box **Sandcastle**. A theme of your own is not converted: set its logo and
  colours on **Logo and colours**, and put its own CSS on **[CSS and JavaScript](solution-settings.md#css-and-javascript)**.
- The solution's settings and files to skip count for your whole team when GhostDoc's file sits beside the solution, and only
  for you, in this solution, when it is in `.vs`. What your team has already set in ShinyDoc is not replaced.
- The solution's dictionary becomes the team dictionary.

Your personal GhostDoc settings are not touched.

## Afterwards

The first build replaces the old site: ShinyDoc's pages have the same names as GhostDoc's. To compare the two, set another
output folder first.

A help configuration can also be converted from the command line: `shinydoc import-site`
([command line](howto-command-line.md)).
