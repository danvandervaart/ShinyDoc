# Choose what is and isn't published

On the Help site's **What to include** tab you choose which parts of your code appear in the site, without changing the code.

> **In VS Code:** **Build Help Site** is behind the **ShinyDoc icon in the left bar**.

**For example:** customers read your site, so leave **Internal types and members** unticked: your `internal` classes get no
page. In a second site for your own team, tick it.

Each site has its own choice, so a public reference and an internal handbook can publish different things from the same
solution.

![What to include](images/helpsite-api.png "The projects, and what the site shows")

## Steps

1. Open **Extensions ▸ Shiny Doc ▸ Build Help Site** and choose the **What to include** tab. When the solution has several sites,
   pick one in **Help site** at the top first.
2. **Projects:** tick the projects to document. Test projects are left out until you tick them.
3. **What the site shows:** your public types and members are always there. Tick what else you want, for example **Protected
   members** when other developers extend your classes. Point at a box to read what it means.
4. To leave out one type or member, choose the inner tab **Single types and members** and untick it
   ([more](help-site.md#single-types-and-members)).
5. Choose **Build** ([Build a help site](howto-build-site.md)). It saves your choices first.

Obsolete code and code with a tag stay out of the site until you tick them under **Code with these tags**.

## Mark code in its comment

A tag in the comment says who the code is for:

```csharp
/// <summary>Writes the raw carrier response to the log.</summary>
/// <internal/>
public void DumpResponse()

/// <summary>Clears the rate cache between two tests.</summary>
/// <exclude/>
public void ResetForTests()
```

- `<exclude/>` is never on a site.
- Every other tag has a box under **Code with these tags**, and so has an attribute such as `[Obsolete]`. Tick it, and the site
  includes that code: for example `<internal/>` for your own team's handbook.
- `<developer/>` and `[Obsolete]` are there from the start. **Edit tags...** opens the
  [Tags](solution-settings.md#tags) of the solution, where you add your own, such as `internal` or `[Beta]`.

![Code with these tags](images/helpsite-api-tags.png "A box for each tag: this site includes the code marked internal")

A tag on a class counts for its members too. Code with more than one tag is on the site when one of them is ticked.
GhostDoc's `<tags>Internal</tags>` means the same as `<internal/>`. The tags never show on a page.

After a build, the **Log** says how much code each tag left out.

## Namespace summaries

The inner tab **Namespaces** shows each namespace's summary. **Draft missing summaries** (AI) puts a proposal under each
namespace without one, with **Accept** and **Reject**. Choose **Save** to keep them. The summaries are kept in `.shinydoc\namespaces.json`; commit it
with your code.

![Namespaces](images/helpsite-api-namespaces.png "Namespace summaries, drafted with AI where missing")
