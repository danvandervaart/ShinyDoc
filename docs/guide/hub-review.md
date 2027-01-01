# Docs hub: Review

Review is the one place where every proposed change waits for your decision: comments written with AI, improvements,
examples, summaries, batch results, and also changes to the style guide, templates and settings. Nothing is written
into your code before you accept it, and each accept is one undo step.

> **In VS Code:** **Docs Hub** is behind the **ShinyDoc icon in the left bar**.

![Review in VS Code](images/vscode-review.png "Three proposals wait for a yes, in VS Code")

**For example:** a batch run with AI wrote comments for 12 methods. They wait here. Select one and choose **Accept**: the comment goes
into your code. Choose **Reject**, and your code stays as it is.

Open it from the **Review** tab of the Docs hub (the number on the tab is how many proposals wait), the palette's
**Review proposals**, or the InfoBar that tells you proposals are ready.

![Review with the proposals of a batch](images/hub-review.png "Review: proposals by file, each part accepted or rejected")

## The queue

- **On the left**, the proposals, grouped by file, with filters **Ready**, **Applied** and **Failed**. Each shows the
  element, what kind of change it is (new comment, update outdated comment, improve comment, code sample), how many parts
  it has, and how confident the engine is.
- **On the right**, the selected proposal: one diff per part (per tag for a comment), each with **Accept** and
  **Reject**. The badge on a part says why it is there: *missing*, *from the code*, *clarity: ...*, *accuracy (fact
  F2: ...)*. A part that would overwrite text a person wrote is marked *suggestion only*.
- **Why** lists the facts from the code the proposal rests on and any notes, for example a change that was dropped
  because it named no fact.
- **Regenerate** writes the proposal again, with an optional instruction ("shorter", "mention thread safety").

When AI corrects a comment that is there, only the parts that change are in the proposal. A comment that is still right makes no
proposal at all.

## Accept all, or reject all

**Accept all ... and save**, under the list, takes every proposal that waits: ShinyDoc writes them into your code and saves
the files. Its label says how many there are, for example **Accept all 1,000 and save**.

- A part you rejected stays out, and so does a proposal you rejected. Everything you did not decide on is accepted.
- You see how far it is (*Writing 312 of 1,000*), and you can go on working. **Stop** ends it after the file it is writing;
  the rest keeps waiting.
- It takes what is ready now. While the batch still runs, the comments that come later wait for the next time you press it.
- One message at the end says how many comments were written, in how many files. **Undo all** takes them all back and saves
  the files again. Each file is also one undo step in the editor (**Ctrl+Z**).
- A comment your code already has, word for word, is not written again. The message counts it as *already there*.
- What could not be written, for example because you changed that comment meanwhile, is under **Failed**, with the reason.
  **Try again** writes it again; **Regenerate** makes a new proposal.

**Reject all** turns down everything that waits. Your code stays as it is. For more than one proposal it asks first.

**Keyboard:** **Up** and **Down** move between proposals, **Space** toggles a part, **Enter** accepts, **Del** rejects.

When you accept one proposal, an InfoBar says so with **Undo** and **View in History**. The comment is in your code then, but
its file isn't saved yet: **Save 1 file** shows beside **Accept all**, and stays until you choose it.

## Improvements go through Review

**Improve with AI** (light bulb), **Improve** (Comment tab) and **Make member comments consistent** (on a type) always
open here, even for a single element: they change text a person wrote, so you see each change and its reason first.

![An improvement in Review](images/hub-review-improve.png "Improve with AI: each change with its reason; an accuracy change names its fact")

## The session's queues

Every queue has a chip in a row above the list, newest first: a batch, the improvement of one element, a consistency
pass, a Health fix. Click a chip to switch; each queue keeps its own selection and the parts you already decided.

- **A proposal stays until you decide.** Close Visual Studio or VS Code, or install a new ShinyDoc: open the Docs hub with
  the same solution again, and what was waiting is in Review, to accept, reject or regenerate. A proposal whose code
  changed meanwhile is refused, as always; regenerate it.
- Closing the editor ends a running batch: what it had finished waits in Review, the rest is not written. Parts you
  ticked or unticked without accepting the proposal start as proposed again.
- Of the queues with nothing left to decide, only the latest stay: beyond **five** queues the oldest of them goes.
- The waiting proposals are on your computer only, in your own ShinyDoc folder, never beside the solution. When all of
  a queue is decided, its file is deleted.
- A running batch shows its progress on its chip **and in the Docs hub's header**, whichever tab or queue you are
  looking at. Click the header chip to come back to it.
- **×** removes a queue from the list (not while its batch runs); its proposals are deleted, not applied.

![The session's queues](images/hub-review-queues.png "The queues of the session; the running batch keeps its progress chip")

## The job bar

A batch's queue has a job bar: progress, the element being written, time and usage so far, and **Pause**, **Resume**,
**Cancel** (what is finished stays for review) and **Retry failed**. When the engine's usage limit is reached, the
batch pauses and says when it can resume, instead of failing. **Undo the whole job** reverts every change of the job
that was applied, as long as the text is still what was written.

## History

**History** lists every applied change, newest first: when, what, where, which job, AI or templates. Filter by member,
job or source, and by kind (comments, examples, shared state, reverts). **Revert** is offered while the text is still
what was written; otherwise the row says it changed since. History is kept for 90 days, on this computer only.

![History](images/hub-history.png "History: every applied change, with Revert")

## Usage

**Usage** shows the requests and tokens per engine this month and today, and per feature (comments, examples, style
guide and settings, Ask). The engines run on your own subscriptions, so usage is counted in requests and tokens, not
money.

![Usage](images/hub-usage.png "Usage per engine and per feature")

### The request log

To read exactly what was sent, turn on Settings ▸ AI ▸ **Keep a log of what was sent** (off by default). From then on
every request is kept as it went to the engine, after secrets were blanked: when, engine and model, what it was for, the
files and elements, the tokens and the full text; not the answers. **Open folder**, beside the switch, shows the files, one per
day, and **Clear...** deletes them. They stay on this computer, in the solution's `.vs\ShinyDoc\requests`
folder, for 30 days and 50 MB at most.

While the log is on, [Ask](hub-ask.md) also keeps your questions and its answers, in `.vs\ShinyDoc\chat`. **Clear...**
deletes them too, and so does turning the log off (in another solution, the next time you use the Docs
window or AI there).

A team can forbid the log in `.shinydoc\shinydoc.json` (`"allowRequestLog": false`).
