# Docs hub: Comment

The **Comment** tab shows the documentation comment of the element at the caret, rendered the way your help site shows
it, and lets you edit it as fields instead of XML. It follows the caret as you move through the code.

> **In VS Code:** **Docs Hub** is behind the **ShinyDoc icon in the left bar**.

![Comment in VS Code](images/vscode-docs-hub.png "The comment beside the code, in VS Code")

**For example:** put the caret on `CalculateWeight`. The tab shows its summary, *Calculates the weight.* Choose **Edit**, change
the text in **Summary** and click somewhere else: the `///` comment in your code has the new text.

Open it from the **Comment** tab of the Docs hub, **Edit Comment** in the code window's **Shiny Doc** submenu, or the palette's
**Edit the comment at the caret**.

![The Comment tab](images/hub-comment.png "The comment at the caret, rendered like the help site")

## Preview, Edit, XML

- **Preview** renders the comment like a page of your help site: the summary, the signature, labelled per language
  (C# and Visual Basic), parameters, return value, exceptions, remarks, example and see-also links.
- **Edit** shows the comment as fields: Summary, one field per parameter and type parameter (names from the
  signature), Returns (or Value for a property), one per exception, Remarks and See also, and the example. When a field
  loses focus, the change is written into the code as **one undo step**.
- **XML** shows the comment as it is in the file; **Open in editor** jumps there.

**Pin** (the pin button) keeps the current element while you move the caret elsewhere; click it again to follow the
caret again.

An exception the code throws is marked under its field ("From the code: thrown on line 58").

## Actions

| Action | What it does |
|---|---|
| **From template** | Writes the comment again from the template. No AI |
| **Document with Claude** (or GitHub Copilot; the button names your engine) | Writes the comment with AI from facts in the code, directly, as one undo step, with **Undo** in an InfoBar |
| **Improve** | Proposes changes to the comment, each with its reason (grammar, clarity, consistency, terminology, accuracy); opens in [Review](hub-review.md) |
| **Does it still fit?** | Checks the comment against the code; changes nothing (below) |
| **Make member comments consistent** | On a class, struct, interface, record or enum: the type's documented members are sent together, and wording that should match is proposed in Review |
| **Add example** | Writes an example, compiles it and inserts it (below) |
| **Copy from base** | Copies the comment of the member this one overrides or implements |
| **Leave out of the site** | Writes `<exclude/>` in the comment. The code is then on no help site. Undo with **Ctrl+Z** |

AI actions need an engine; with AI off they are greyed. **Set up...** at the bottom of the window asks which one to
use (Claude or GitHub Copilot) and how it should phrase your docs. **Improve** and **Does it still fit?** need a comment to work on.

![The Comment tab on a type](images/hub-comment-type.png "On a type, the Comment tab offers the consistency pass")

## Does it still fit?

**Does it still fit?** asks the fast model whether the comment still describes the code. The card above the preview
shows the verdict, **Still fits**, **Partly outdated** or **Wrong**, and every tag of the comment as *ok*, *outdated*
or *wrong*, with what no longer fits. The last line says which engine and model answered and the requests and tokens
it took. Nothing is changed.

When something no longer fits, **Improve with Claude (opens in Review)** sends the problems as the instruction of an
improvement.

![Does it still fit?](images/hub-comment-fit.png "The verdict per tag and what the check took")

## Add example

**Add example** starts at once; there is nothing to fill in. The example is a short, typical call, compiled against the
project's target frameworks and repaired when it does not compile; **Cancel** stops it.

- **When it compiles**, it goes into the comment's `<example>` at once, as one undo step, with **Undo** in an InfoBar.
  The card shows **Compiles**, the targets and what was checked (uses the member; as a consumer; repair rounds).
- **When it does not compile** after the repair rounds, nothing is inserted: the card shows the compiler's errors, with
  **Try again**.

![Editing fields and adding an example](images/hub-comment-edit.png "Fields, and an example that compiles for every target")

## What was sent

After an AI action, the trust strip at the bottom of the Docs hub says what left the machine for it, for example
"Sent code: 1 file, 3 elements, 3,590 tokens · 2 secrets blanked". Click the line to see:

- **Kind of data**: settings and rules, names, documentation, or code, with what that kind holds;
- **Sent to**: the engine and the model that answered;
- **Files** and **Elements**: the files whose content was sent and the elements whose code or documentation was sent;
- **Size**: characters, and the tokens in and out;
- **Secrets**: how many were blanked before sending. Only the count is kept; the values are never shown or stored;
- every **request**, with its tokens.

An action that sent nothing says **Nothing was sent**, for example a check of a file on the never-send list. Each tab
shows its own last action: Review shows what the open queue sent, Ask what the last answer sent. The AI dialogs
(**Describe a rule...**, the style guide assistant, **Teach by example...**, **Draft with AI...** for a page) show the same line in their footer,
and the Help site editor in its own strip.

An action you start in the code (**Document with AI...**, the light bulb, ghost text) says it in Visual Studio's status
bar. For a comment or an example written that way, the Comment tab has the details too while the Docs hub is open.

To keep every request as it was sent, turn on [the request log](hub-review.md#the-request-log).

![What was sent](images/hub-comment-sent.png "The trust strip after Document with Claude, opened")
