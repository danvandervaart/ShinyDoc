# Leave code out, or mark it as developer docs

One line in an element's comment says who its page is for. Put the caret on the element and choose the command in the
light bulb (**Ctrl+.**) or under **Shiny Doc ▸ Comments**. It adds the line at the end of the comment and keeps the rest.

> **In VS Code:** **Exclude from Documentation** and **Mark as Developer Docs** are under right-click ▸ **ShinyDoc ▸
> Comments**.

## Leave code out of the help

**Exclude from Documentation** adds `<exclude/>`:

```csharp
/// <summary>Empties the cache between two tests.</summary>
/// <exclude/>
public void ResetForTests()
```

The help site leaves the element out, and Health and the editor's hints ignore it. In Health and on the Docs hub's **Comment**
tab, **Leave out of the site** does the same. To bring the element back, delete the line.

## Mark developer docs

**Mark as Developer Docs** adds `<developer/>`, for pages that only the people who work on the code need:

```csharp
/// <summary>Writes the cache to disk.</summary>
/// <developer/>
public class CacheWriter
```

- The help site leaves it out, unless its box, `<developer/>`, is ticked in **Build Help Site ▸ What to include**, under **Code with these
  tags**.
- On a class it counts for everything in it.
- You document it like any other code: ShinyDoc's commands, the AI and Health treat it as usual and keep the line.
- GhostDoc's `<tags>Developer</tags>` counts the same. `<tags>API;Developer</tags>` stays on the site: it is for everybody.
  So does `<developer/>` beside `<tags>API</tags>`; the command tells you when it finds that.

Obsolete code needs no line: the box `[Obsolete]`, next to `<developer/>`, decides about it. More about these boxes:
[Choose what is and isn't published](howto-choose-published.md).

## Keep files out of batch runs

Here you list files ShinyDoc leaves alone. For example, add `Legacy/`, and no run writes comments into your old code. Open the
list with **Edit** beside **Files to skip** in **Solution Settings ▸ Comments**.

| Pattern | Matches |
|---|---|
| `*.Designer.cs` | That file name in every folder |
| `Legacy/` | Every file in any folder named Legacy |
| `src/Old` | That folder of the solution and everything below it |
| `C:\Shared\Imported.cs` | That one file |

Three ticks beside each pattern say who skips the files: **Documenting**, **Spelling** and **Health**. **Matches** counts the
files it finds now.

Generated code is left out by itself. To keep a file away from AI, use **Never send** instead
([Keep code away from AI](howto-never-send.md)).

To leave out whole projects or single types without touching the code, see
[Choose what is and isn't published](howto-choose-published.md), too.
