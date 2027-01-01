# Docs hub: Ask

**Ask** answers questions about your API from your own documentation: the comments in your code and the pages of your
help site. Every answer cites its sources as links, and when nothing in your docs supports an answer, it says so
instead of guessing. Ask never edits anything.

> **In VS Code:** **Docs Hub** is behind the **ShinyDoc icon in the left bar**.

**For example:** ask *How do I get a rate for an international parcel?* You get a short answer, often with a few lines of code.
Under **Sources** stand the members and pages it comes from, such as `RateCalculator.CalculateAsync`. Click one to open it.

Open it from the **Ask** tab of the Docs hub, **Ask about this** in the code window's Shiny Doc menu, or by typing a
question in the [command palette](palette.md) ("Ask: ...").

![Ask, first use](images/hub-ask-first.png "First use: suggested questions; docs only")

## Asking

Type a question and press **Enter**. The first time, a few questions about your solution are suggested. ShinyDoc reads
your comments and help pages for them, on your computer; in a large solution that takes a while the first time, and a
line shows how far it is. You can go on working, or ask right away. With no AI engine chosen for Ask, nothing is read
or suggested: the tab offers **Choose an AI engine** instead, and a question typed anyway asks which engine to use before
anything is sent.

![Ask without an AI engine](images/hub-ask-no-engine.png "No engine chosen: the tab offers to choose one")

- **Docs only** (the default): only comments, signatures and help pages are sent to your AI engine.
- **Include code**: the method bodies of the members found for your question are sent too, for this session. **New
  chat** goes back to docs only.
- **New chat** starts over; **Clear history** (the bin) clears the conversation and keeps the scope you chose.

The conversation is kept on your computer only while Settings ▸ AI ▸ **Keep a log of what was sent** is on ([the
request log](hub-review.md#the-request-log)); with it off, nothing of it is written to disk.

While an answer is on its way, **Stop** is in the place of **Ask**. It ends the answer and puts your question back in the box, so
you can ask it another way.

## Answers

![An answer with sources](images/hub-ask.png "Answers cite their sources; with nothing to cite, Ask says so")

- Members cited in the text are links; **Sources** lists every member and page the answer rests on, with what it is
  (type, method, constructor, property, event, help topic). A member opens its code; a page opens in the
  [Help site](help-site.md#pages) window. Hover a member for its full documentation ID, which tells overloads apart.
- An example put together from the cited comments is shown as code, with a note that it was not compiled.
- **Draft a how-to topic from this** starts a new page in the Help site with your question, the answer and the
  namespaces of the cited members; **Document the cited members** has AI write their comments, which wait in
  [Review](hub-review.md); **Copy** copies the answer.
- When nothing supports an answer, Ask offers **Search the code for "..."** (Visual Studio's Find in Files) and, in
  docs-only mode, **Include code and ask again**.

## What an answer took

Under each answer, a short line says what was searched ("Searched 1,240 members and 14 topics.") and what was sent:
the number of passages, and the tokens, or, when the engine looked things up while answering, the lookups and requests
("2 lookups; 2 requests, 12,148 tokens"), and whether code was included.

![An answer that took lookups](images/hub-ask-lookups.png "Constructors and overloads are cited as people read them; the cost line shows the lookups")

> **Tip:** Questions that name the member you mean ("How do I use `TrackingWebhookHandler`?") get the shortest
> answers: the engine finds the right passages without extra lookups.
