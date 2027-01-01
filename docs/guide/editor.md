# Editor: light bulb, findings and the comment trigger

The code editor is where you document most of the time. ShinyDoc adds three things to it: its actions in Visual
Studio's light bulb, documentation and spelling findings underlined in the code, and a comment written for you when you
type `///` (or `'''` in Visual Basic).

> **In VS Code:** the light bulb and the findings are the same. Findings are listed in the **Problems** panel.

![The editor with an outdated comment, the light bulb and ghost text](images/n1-editor.png "An outdated comment, its light bulb, a spelling fix and ghost text")

## The light bulb

Put the caret on a declaration, inside its comment, or on a flagged word, and press **Ctrl+.** (or click the light
bulb). ShinyDoc's actions are grouped; only those that can change something here are listed:

| Group | Actions | Shown when |
|---|---|---|
| **Fix** | Sync comment with signature · Document This · Copy the comment from the base member | "Document This" while AI is off; "Sync" when parameters, type parameters, the return value or a thrown exception are not documented as declared; "Copy" when the member overrides or implements a documented one |
| **AI** | Document with AI... · Does it still fit? · Add Example · Improve with AI · Make member comments consistent | AI is set up; "Does it still fit?" on an outdated comment; "Make member comments consistent" on a type |
| **Document** | Re-Document This · Document Type | While AI is off; "Re-Document This" where there is a comment, "Document Type" on a type |
| **Organise** | Exclude from Documentation · Mark as Developer Docs · Move Comment to External File | "Move" where there is a comment |
| **Spelling** | Change to a suggestion · Add to my dictionary, this solution's or the team's · Ignore in this file | On a flagged word |

The actions outside the AI group write from your templates and work with AI switched off. They are the same commands as in
the code window's **Shiny Doc** submenu, which also has Document File, the file header, and moving a comment back from the
external file. While AI is on, **Document with AI...** takes the place of **Document This**: a small popup with **Use AI**
ticked and a tick for an example ([how](howto-document.md#with-ai)).

**The preview** of a template action shows the lines that go (`-`) and the lines that come (`+`). The preview of an AI
action says what it will do: apply directly, open in Review, or change nothing.

> **Note:** **Sync comment with signature** keeps your text for every parameter that is still there, also for one you
> renamed. When you also added or removed a parameter, the new name gets new text. The fix in [Health](hub-health.md)
> carries the text over and lets you review it first.

**What happens when you pick an AI action:**

- **Document with AI...** opens the same small popup as the menu command. The comment of this one element is written
  directly, as one undo step (so is **Update outdated comment with Claude**, which starts at once). It is
  listed in Review ▸ History, where you can revert it.
- **Improve with AI** and **Make member comments consistent** open in [Review](hub-review.md): nothing changes until
  you accept, because they change text a person wrote.
- **Does it still fit?** asks the fast model whether the comment still describes the code and shows the answer in the
  [Comment](hub-comment.md#does-it-still-fit) tab. It changes nothing.

![The light bulb's "Does it still fit?" on an outdated comment](images/n1-editor-fit.png "On an outdated comment: Does it still fit? changes nothing")

![The light bulb on a type](images/n1-editor-type.png "On a type: make the members' comments consistent; opens in Review")

## Findings in the code

ShinyDoc underlines what needs a look, about two seconds after you stop typing:

- **A comment that no longer matches the code** (a renamed parameter, a new parameter, a return value not documented):
  on the declaration. Hover it to read what does not fit. By default it is a subtle hint (three dots under the name);
  **Show findings in the editor** (**Solution Settings ▸ Comments ▸ What needs a comment**) makes it a warning squiggle or turns it off.
- **A possible misspelling** in a comment: a squiggle, also listed in the Error List. Hover it or
  press **Ctrl+.** for suggestions.

Elements without a comment are not underlined; [Health](hub-health.md) lists them.

## The comment trigger and ghost text

Type `///` (or `'''`) on the line above a declaration and the comment is written for you.

- **While AI is on**, AI writes it. The empty comment stands there meanwhile, with a grey note beside it, for example *Claude is
  writing the comment...  Esc stops it.* **Esc**, or typing in the comment, stops it, and nothing you typed is written over.
  You can go on elsewhere in the file.
- **While AI is off**, your templates write it at once.

One Undo takes the comment back. ShinyDoc never opens a question while you type: in a solution where AI may not read your code
yet, a message offers **Document with AI...**, which asks. When a [rule of the solution](settings.md) keeps this file from AI, your
templates write the comment.

To type every comment yourself, switch off **Settings ▸ Writing ▸ Write the comment when typing `///` or `'''`**.

**Ghost text** (off by default; **Settings ▸ Writing ▸ Ghost text suggestions**) shows the comment before it is written: with it
on, `///` inserts the empty comment skeleton and shows the template's text in grey straight away. When the AI suggestion for the summary,
parameters and return value arrives, it replaces the grey text.

- **Tab** accepts what is shown, as one undo step.
- **Esc**, or simply typing, dismisses it and keeps the skeleton.
- Ghost text never appears while another inline suggestion is showing.

Ghost text never asks anything while you type. Turning it on asks for what is missing: which AI engine to use, and your
consent for the open solution. In another solution it stays quiet until you have given consent there, for example with
**Document with AI...**.

> **Note:** While AI is on, typing `///` above an element sends the element's code (a method with its body, a type with the
> signatures of its members) to your AI engine, with or without ghost text, and no other code.
