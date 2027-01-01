# Move comments to an external file

Long comments can crowd the code. ShinyDoc can move an element's comment into an XML file beside the project and leave
one `<include>` line in the code. The C# and Visual Basic compilers read the comment from the file, so IntelliSense and
the help site still show it. You can move it back at any time.

> **In VS Code:** the commands are under right-click ▸ **ShinyDoc ▸ Comments**.

![Moving a comment to the external file](images/n1-editor-external.png "The comment goes to the project's external file; the code keeps one include line")

## Move one comment

1. Put the caret on the documented element.
2. Choose **Move Comment to External File** in the light bulb (**Ctrl+.**) or under **Shiny Doc ▸ Comments**.

The comment's content goes into `<project name>.xml` in the project's folder (for the project `Pelican.Shipping.Rates`,
`Pelican.Shipping.Rates.xml`), under the element's documentation ID. The file is created when it does not exist. The code
keeps a line like this:

```csharp
/// <include file="Pelican.Shipping.Rates.xml" path="doc/members/member[@name='M:Pelican.Shipping.Rates.RateCalculator.Surcharge(Pelican.Shipping.ServiceLevel)']/*"/>
```

## Move all the comments of a file

**Shiny Doc ▸ Comments ▸ Move File Comments to External File** moves the comments of every namespace, type and member
of the open file (within the members setting of [Document a type or file](howto-document.md#which-members-are-included)).

## Bring comments back

- **Shiny Doc ▸ Comments ▸ Merge Comment from External File** puts the element's comment back into the code, exactly as
  it was, in place of the `<include>` line. The entry stays in the external file.
- **Merge File Comments from External File** does it for the whole file.

## Good to know

- Each command is one undo step.
- Document This on an element whose comment is in the external file updates the entry in the file and leaves the code
  line as it is.
- To write every new comment to the external file from the start, turn on **Settings ▸ Writing ▸ Write new comments to
  an external file**.
- Commit the external file with your code.
- When the external file is read-only and cannot be checked out, nothing is changed, and a message says so.
