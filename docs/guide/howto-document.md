# Document a member, a type, a file or a whole project

Write XML documentation comments for one element or many at once. While AI is on, AI writes them; while it is off, your
templates do. Every run can be undone. [Turning AI on](welcome.md) takes one click.

> **In VS Code:** **Document This** and **Document with AI...** are under right-click ▸ **ShinyDoc**, and **Document
> Project** is behind the **ShinyDoc icon in the left bar**. There is no **Ctrl+Shift+D** until you give the command
> that key. After a run over more than 20 files, **Undo all** in the message takes it back.

**For example**, put the caret on this method and press **Ctrl+Shift+D**:

```csharp
public decimal CalculateWeight(Parcel parcel)
```

Without AI, ShinyDoc makes a comment from the names:

```csharp
/// <summary>
/// Calculates the weight.
/// </summary>
/// <param name="parcel">The parcel.</param>
/// <returns>The weight.</returns>
public decimal CalculateWeight(Parcel parcel)
```

AI reads the method too, and can write *Calculates the weight of the parcel and its packaging, in kilograms.*

Other words? Tell AI [how to phrase your docs](welcome.md), or [change the template](howto-customise-template.md).

![Document This in the light bulb](images/n1-editor-document.png "The light bulb on a method without a comment, with the preview of Document This")

## Type `///`

Type `///` (or `'''` in Visual Basic) on the line above a declaration. That is all.

- **While AI is on**, a grey note says that AI is writing the comment; it takes a few seconds. You can go on elsewhere in the
  code meanwhile. Type on in the comment, or press **Esc**, to write it yourself.
- **While AI is off**, the comment from your templates is there at once.

One Undo takes the comment back. In a solution where AI may not read your code yet, a message offers **Document with AI...**,
which asks for your OK once.

## One member

1. Put the caret on the member's declaration (or inside its comment).
2. Press **Ctrl+Shift+D**, or use the code window's **Shiny Doc** submenu, the **Extensions ▸ Shiny Doc** menu, or the light
   bulb (**Ctrl+.**). The command is called **Document with AI...** while AI is on, and **Document This** while it is off.

Both keep the parts of an existing comment that still apply and add what is missing. To write the comment again from
scratch from your templates, use **Re-Document This** (**Shiny Doc ▸ Comments**).

## A type and its members

> **While AI is on**, **Document Type**, **Document File**, **Document Project** and **Document Changed Files** open
> [Batch Run](batch-run.md) for the same code, with AI chosen: it says how many comments that is before anything is sent. The
> steps below are what they do while AI is off.

1. Put the caret anywhere in the type (on the type itself or on one of its members).
2. Choose **Document Type** (code window ▸ **Shiny Doc**, or **Extensions ▸ Shiny Doc**). On a type, the light bulb
   offers **Document Type**, too.

The type and every member in this file are written, including nested types. For a partial type, only the part in the
open file changes.

## A file

Choose **Document File** (code window ▸ **Shiny Doc**, or **Extensions ▸ Shiny Doc**). Every namespace, type and member of
the file is written, and the file header when the file header template is on.

## A whole project

**Document Project** writes the comments of every file of one project. For example, right-click `Pelican.Shipping.Rates` and
choose it: `RateCalculator.cs`, `Zone.cs` and all its other files are done in one run.

1. Select the project in Solution Explorer (or open a file of it).
2. Right-click the project and choose **Document Project**, or use **Extensions ▸ Shiny Doc ▸ Document Project**. The
   command names the project it will document.
3. When you did not start it on the project itself, a question says how many files that is: choose **Yes**. A progress
   window shows the file being documented, with **Cancel**.

At the end a summary tells you how many comments were written in how many files, and which files could not be written, for
example read-only ones. Generated files and the [files to skip](howto-exclude.md#keep-files-out-of-batch-runs) are left
out and not counted.

## Which members are included

**Settings ▸ Writing ▸ Which members Document Type and Document File cover** decides how far down these commands go: **Public
only**, **Public and protected** (the default), **Public, protected and internal** or **All, private too**. A kind of element whose template is switched off (by default the file header and namespaces) is left alone.

## Undo

Each command is one undo step, however many files it changed: press **Ctrl+Z** once to take back a whole Document
Project run. Files are not saved during a run unless you turn on **Settings ▸ Writing ▸ Save the files a batch run
changed**.

## With AI

Your AI engine writes the comment from facts in the code.

1. Put the caret on the declaration.
2. Press **Ctrl+Shift+D**, or choose **Document with AI...** in one of the menus. A small popup names the element.
3. **Use AI** is ticked. Take the tick away when you want the text of your templates this once.
4. Tick **Include an example** if you want a code example too. ShinyDoc remembers this tick for the next time.
5. One line says which AI writes the comment and how it phrases your docs. To use the other AI or another phrasing,
   choose **Change**.
6. Press **Enter** or choose **Document**. The comment is written into your code as one undo step.

The example is compiled before it goes into the comment, as its own undo step; one that does not compile is not
inserted ([more](howto-add-example.md)).

![Document with AI](images/dialog-document-ai.png "Use AI is ticked; without it your templates write the comment")

![Document with AI while AI is off](images/dialog-document-ai-off.png "While AI is off, the popup turns it on")

While AI is off, the same popup asks which AI to use and how it should phrase your docs, and its button is **Turn on AI
and document**.

The light bulb (**Ctrl+.**) has the same command. In the Docs hub's **Comment** tab the action names your engine, for
example **Document with Claude**, and writes the comment at once, without the popup.

For many elements, use [Batch Run...](batch-run.md) with **With AI** chosen under **How**; the batch's results wait in
[Review](howto-review-proposals.md).
