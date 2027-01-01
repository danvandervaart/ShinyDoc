# Works with GhostDoc, Sandcastle and DocFX

ShinyDoc gets along with the tools you already have. It reads the comments in your code whatever wrote them, converts a
solution's **GhostDoc** settings, and builds help sites with **Sandcastle**, **DocFX** or its own builder.

| You have | What ShinyDoc does with it |
|---|---|
| Comments GhostDoc, Visual Studio or a person wrote | Keeps them. They are ordinary XML comments |
| GhostDoc help configurations and solution settings | [Converts them](#ghostdoc); the original files are only read |
| A Sandcastle site, `.chm` help or Help Viewer packages | [Builds them with Sandcastle](#sandcastle), from your comments and pages |
| A liking for DocFX's look | [Builds the site with DocFX](#docfx) |
| A solution open in Visual Studio here and VS Code there | [Works in both](editors.md), with the same settings |

## GhostDoc

When a solution has GhostDoc files, **Build Help Site** asks once whether to convert them.

| From GhostDoc | Becomes |
|---|---|
| Each help configuration, with its contents, pages, tokens, snippets and images | A ShinyDoc help site. Pages can keep their names, so links keep working |
| The solution's settings and files to skip | The settings of your team, or yours only when GhostDoc's file was in `.vs` |
| The solution's dictionary | The team dictionary |
| Comments already in your code | Stay as they are. **Document This** keeps your text and adds what is missing |

What is not converted: your personal GhostDoc settings, and a help theme of your own. The report of the conversion names
everything that has no equivalent.

- The tutorial: [Move from GhostDoc](tutorial-from-ghostdoc.md)
- The reference: [Convert a solution's GhostDoc settings](howto-import-ghostdoc.md)

## Sandcastle

Choose the box **Sandcastle** in **Solution Settings ▸ Site builder**. ShinyDoc then builds with the Sandcastle Help File Builder,
which it downloads on the first build.

- **Choose it for** compiled help (`.chm`), Help Viewer packages, or declarations in C++, F# or JavaScript.
- Topics in **MAML** work with every builder, and so do topics in Markdown.
- It needs **Windows**, with Visual Studio 2026 or its Build Tools. Only `.chm` needs Microsoft's HTML Help Workshop as well.

## DocFX

Choose the box **DocFX** at the same place. ShinyDoc downloads DocFX on the first build (60 MB), hands it your comments and pages,
and runs it.

- **Choose it for** the look many open source projects have, in light and dark.
- It runs on Windows, Linux and macOS, on .NET 10 or later.

## Or ShinyDoc's own builder

New sites start with it. It is fast, downloads nothing, runs on all three systems and has
[eight page styles](solution-settings.md#page-styles).

You can change builder at any time: your pages, texts, colours and page addresses stay as they are.
[Compare the three](solution-settings.md#site-builder).

## The names

ShinyDoc is an independent product. It is not made, endorsed or supported by the makers of GhostDoc, Sandcastle or DocFX, whose names
belong to their owners. They are here to say what ShinyDoc works with.
