# Add a code example with AI

Let your AI engine write a short example of how to call a member. ShinyDoc compiles it against each target framework
of the project before it goes into the comment, and an example that does not compile is never inserted.

> **In VS Code:** **Add Example** is under right-click ▸ **ShinyDoc**, and in the light bulb.

You need an AI engine ([Getting started](getting-started.md#choosing-an-ai-engine-or-none)).

![Adding an example in the Comment tab](images/hub-comment-edit.png "The example compiles for every target and is inserted as one undo step")

## Steps

1. Put the caret on the member, for example `ShipmentBuilder.Build()`.
2. Right-click and choose **Shiny Doc ▸ Add Example**, or **Add Example** in the light bulb
   (**Ctrl+.**). There is nothing to fill in: ShinyDoc writes a short, typical call, compiles it for the project's target
   frameworks and, when needed, repairs it and compiles it again.
3. **When it compiles**, it is inserted into the comment's `<example>` at once, as one undo step.
4. **When it does not compile** after the repair rounds, nothing is inserted and you are told.

To write the comment and the example together, choose **Document with AI...** and tick **Include an example**
([how](howto-document.md#with-ai)).

**Add example** in the Docs hub's **Comment** tab does the same for the member it shows. It also shows the example, the
frameworks it compiled for and what was checked; when the example does not compile, it shows the compiler's errors and
**Try again**.

## Good to know

- Examples for many members at once: [Batch Run...](batch-run.md) with the task **Add examples to public methods and types**.
  A list shows which get one, and you can untick any of them; the results wait in [Review](howto-review-proposals.md).
- **Health** counts the public methods and types without an example, and lists them. It counts only
  [those whose signature does not show how to call them](batch-run.md#what-gets-an-example).
- What was sent for the example (the member's code and its context) shows in the trust strip at the bottom of the Docs
  hub ([See what was sent](howto-request-log.md)).
