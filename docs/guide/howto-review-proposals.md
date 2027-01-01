# Review and accept AI proposals

Batch runs with AI, improvements, Health fixes and the help site's summaries don't write into your code directly: they wait in
**Review**, in the Docs hub, until you decide. Each accept is one undo step, and every applied change stays in History.

> **In VS Code:** **Docs Hub** is behind the **ShinyDoc icon in the left bar**, and opens as a tab.

![Review with the proposals of a batch](images/hub-review.png "Proposals by file; each part has Accept and Reject")

## Steps

1. Open the Docs hub's **Review** tab. The number on the tab is how many proposals wait. An InfoBar also tells you when
   new proposals are ready, with **Open Review**.
2. On the left, pick a proposal. They are grouped by file and filtered by **Ready**, **Applied** and **Failed**; each
   shows the element, the kind of change, how many parts it has, and how confident the engine is.
3. On the right, read each part: the old text, the new text, and a badge that says why it is there (*missing*, *from
   the code*, *clarity: ...*). **Why** lists the facts from the code the proposal rests on.
4. Decide:
   - **Accept** or **Reject** a part, or **Space** to include or leave out the selected part;
   - **Enter** accepts the proposal, **Delete** rejects it, **Up** and **Down** move to the next one;
   - **Save 1 file** shows once you accepted something, and saves the files it went into;
   - **Accept all ... and save** writes every waiting proposal into your code and saves the files. Parts you rejected stay
     out. **Reject all** turns down everything that waits, and asks first.
5. An InfoBar confirms what you accepted, with **Undo** and **View in History**. After **Accept all** it is one message for
   everything, with **Undo all**.

## When a proposal could not be written

It is under **Failed**, with the reason, for example that you changed the comment meanwhile. Select it and choose **Try
again**, or **Regenerate** for a new proposal.

## Regenerate a proposal

Type an instruction in the box under the proposal ("shorter", "mention thread safety") and choose **Regenerate**. The
new proposal replaces the old one; nothing was written yet.

## Several queues

Each batch, improvement or Health fix is a **queue**: a chip above the list. Click a chip to switch; each queue keeps
its decisions. What waits stays until you decide, also when you close the editor and open the solution again. A
running batch shows its progress on its chip and in the Docs hub's header, with **Pause**, **Resume**, **Cancel** and
**Retry failed** in its job bar.

## Take something back

- **Undo all**, in the message after **Accept all**, takes back everything it wrote.
- **Ctrl+Z** in the editor undoes the last applied change.
- **Review ▸ History** lists every applied change for 90 days. **Revert** takes one back while the text is still what
  ShinyDoc wrote.
- **Undo the whole job** (in a batch's job bar) reverts every applied change of that batch.

See [Review](hub-review.md) for every part of the screen, and [the review queue](concepts.md#the-review-queue) for how
it works.
