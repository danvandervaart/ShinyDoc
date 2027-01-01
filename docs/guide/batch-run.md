# Batch run

**Batch run** documents many types and members at once, from the templates or with AI. The templates write into your code at
once. What AI writes waits in [Review](hub-review.md) until you accept it.

> **In VS Code:** **Batch Run...** is behind the **ShinyDoc icon in the left bar**.

![Batch Run in VS Code](images/vscode-batch-run.png "Batch Run in a tab of VS Code")

**For example:** a project has 42 methods without a comment. Choose the project, tick **Write missing comments**, choose
**With AI**, then **Start**. The 42 new comments wait in Review, where you accept them one by one, or all at once with
**Accept all 42 and save**. With **From the templates**, the 42 comments are in your code when the run is done;
**Ctrl+Z** takes them back.

Open it from **Extensions ▸ Shiny Doc ▸ Batch Run...**, or with **Batch Run...** on the solution or a project in Solution
Explorer.

![Batch run](images/dialog-batch.png "One page: where, what to do, which code, and how")

## Start a run

1. **Where:** the file you have open, a project, the solution, a namespace, or the files changed in Git or Subversion.
2. **What to do:** tick the jobs. The number behind each says how many there are. Grey ones have nothing to do there, or only
   AI can do them.
   An outdated comment that another job covers too is counted once in the last line. What already waits in
   [Review](hub-review.md) is not counted and not written again.
   With **Add examples to public methods and types** ticked, a list under it shows every one that would get an example. Look
   through it and untick what needs none; **All** ticks or unticks the whole list. The number and the time follow.
3. **Which code** and **Which members** narrow it down, for example to public code or to types only. **Skip generated code**
   leaves out files a tool writes, such as `Form1.Designer.cs`.
4. **How:**
   - **From the templates** writes the comments into your code at once. No AI. Undo with **Ctrl+Z**.
   - **With AI** puts proposals in [Review](hub-review.md). Nothing is written before you accept. Point at it to read what is
     sent.
5. The last line says how much it is and about how long it takes, for example *96 comments, about 10 minutes*. Choose
   **Start**.

![Batch run with its list of examples](images/dialog-batch-examples.png "Under Add examples: which methods and types get one")

## What AI does with a comment that is there

**Rewrite outdated comments**, **Replace comments still as the template wrote them** and **Improve existing comments** look at
the comment first. AI judges each part (the summary, each parameter, the return value) against the code. A part that is still
right stays word for word; only what is wrong or missing is written. When everything is right, nothing goes to Review, and
ShinyDoc does not offer that comment again until its code changes.

**Write missing comments** leaves every comment alone that is there.

## What gets an example

ShinyDoc asks for an example only where the signature does not show how to call it, and only when there is none yet. That is a
public method where you

- build an object and fill it in first, for example `ShipmentService.Book(BookingRequest)`;
- pass a function, for example `Tracker.Watch(Action<Status>)`;
- get a result from an `out` or `ref` parameter;
- or give four values or more; optional ones do not count.

A public class, struct or record that others create with `new` gets one when it has such a method. Of several overloads, the
one with the most parameters gets the example; when one of them has an example, the others need none.

A simple call such as `ZoneTable.IsValid(string)` or `Tracker.Find(int id, string language)` is not in the list, however long the
method is. Neither is what nobody writes a call to: event handlers, lifecycle methods such as `OnLoad` and `Page_Load`, what a page
calls in a postback, methods that are there to be overridden, interface members, abstract and empty methods, overrides, what
implements an interface (`Dispose`, `CompareTo`), the actions of controllers, tests, and anything marked `[Obsolete]`. You can still give any single member an example: [Add a code example with AI](howto-add-example.md).

The summaries of your namespaces are not written here but in the Help site, under [Namespaces](help-site.md#namespaces).

An AI fix in [Health](hub-health.md) and **Document the cited members** in [Ask](hub-ask.md) start a run with AI too, without
this window.

## While it runs

You see the progress, with **Cancel**, and with AI also **Pause**. You can close the window: the run goes on. The progress of
a run with AI stays in the Docs hub's top row and in Review.

- With **Save the files a batch run changed** on (**Settings ▸ Writing**), a run from the templates saves the files it
  changed, and says so when one could not be saved.
- A large run with AI asks before it starts. A team can set how large in `.shinydoc\shinydoc.json`
  ([how](howto-share-settings.md#the-solutions-ai-policy)).
- If your engine's usage limit is reached, the run pauses and says when it can resume.
