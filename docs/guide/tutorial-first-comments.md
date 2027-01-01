# Tutorial 1: Your first comments

*First time out in the black.* You document one class: first from the templates, then with AI, then with an example that
is compiled before it goes in.

**You need** ShinyDoc installed in [Visual Studio](getting-started.md) or [VS Code](getting-started-vscode.md), and a C# solution.
Steps 1 to 3 need no AI.

## 1. Pick a class without comments

Any class of yours will do. To follow along word for word, add this one:

```csharp
public class RateCalculator
{
    public decimal CalculateRate(decimal weightInKilograms, bool isExpress)
    {
        if (weightInKilograms <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(weightInKilograms));
        }
        return isExpress ? 12.50m + weightInKilograms * 2 : 4.95m + weightInKilograms;
    }
}
```

## 2. Type three slashes

On the line above `CalculateRate`, type `///`. In Visual Basic it is `'''`.

While AI is off, your templates write the comment at once. It has a summary made from the name, a line for each parameter, the
return value, and the exception the method throws. Nobody had to look that exception up: ShinyDoc read it in the code.

Press **Ctrl+Z** once. The whole comment is gone. Every ShinyDoc command undoes like that.

## 3. Let the light bulb do it

1. Put the caret on `CalculateRate` and press **Ctrl+.**.
2. Point at **Document This**: the preview shows the lines that come.
3. Press **Enter**.

![Document This in the light bulb](images/n1-editor-document.png "The preview shows the comment before it is written")

## 4. Turn on AI

Templates only know names. AI reads the method, too.

1. Choose **Extensions ▸ Shiny Doc ▸ Set Up AI...**. In VS Code, click **ShinyDoc** in the status bar.
2. Choose **Claude** or **GitHub Copilot**. If it says *Not signed in*, choose **Sign in** and finish in your browser.
3. Pick how it should phrase your docs, for example **Short and plain**, and choose **Turn on AI**.

![Turn on AI](images/dialog-welcome.png "Which AI, and how it should phrase your docs")

This also agrees to send code of the open solution to that AI. In any other solution ShinyDoc asks first
([how AI is used](concepts.md#how-ai-is-used)).

> No AI on this boat? Skip to [step 6](#6-see-what-readers-will-see). Everything else works without it.

## 5. Ask for the comment and an example

1. Delete the comment of step 3, and put the caret on `CalculateRate`.
2. Press **Ctrl+Shift+D**, or right-click and choose **Shiny Doc ▸ Document with AI...** (in VS Code: **ShinyDoc ▸ Document with
   AI...**).
3. Tick **Include an example** and press **Enter**.

![Document with AI](images/dialog-document-ai.png "Use AI is ticked; tick Include an example too")

After a few seconds the comment is there. Now it can say that express parcels cost more and that the weight must be above zero,
because that is in the code. The example follows once it compiles for your project. One that does not compile is never inserted.

## 6. See what readers will see

Choose **Extensions ▸ Shiny Doc ▸ Docs Hub** and the **Comment** tab. It shows the comment at the caret as your help site will, and
lets you edit each part as a field.

![The Comment tab](images/hub-comment.png "The comment at the caret, as your readers will see it")

## 7. Break it on purpose

Type `isPriority` over the parameter `isExpress`, in the signature and the code but not in the comment. Dots appear under the method's
name: the comment no longer fits. Press **Ctrl+.** and choose **Sync comment with signature**.

That is the point of ShinyDoc: it writes the comment, and it notices when the code moves on without it.

## Shiny. What now?

- The other 400 methods: [Document a whole solution](tutorial-whole-solution.md).
- Other words from the templates: [Customise a template](howto-customise-template.md).
- Files AI must never see: [Keep code away from AI](howto-never-send.md).
