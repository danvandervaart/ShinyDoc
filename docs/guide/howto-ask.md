# Ask a question about your docs

**Ask** answers questions about your API from your own documentation: the comments in your code and your help site's
pages. Every answer cites its sources, and when your docs say nothing about something, Ask says so instead of
guessing.

> **In VS Code:** **Ask About This** is under right-click ▸ **ShinyDoc**; **Docs Hub** is behind the **ShinyDoc icon in
> the left bar**.

You need an AI engine. Without one, the Ask tab offers **Choose an AI engine** and reads nothing.

![Ask, an answer with its sources](images/hub-ask.png "Answers cite their sources; with nothing to cite, Ask says so")

## Steps

1. Open the Docs hub's **Ask** tab (code window ▸ **Shiny Doc ▸ Ask About This**, or **Extensions ▸ Shiny Doc ▸ Docs
   Hub**). In the command palette (**Ctrl+Shift+Alt+D**) you can also type the question and choose **Ask**.
2. The first time, ShinyDoc suggests a few questions about your solution; click one, or type your own and press
   **Enter**. For example: *"How do I add customs information to a shipment?"*
3. Read the answer. The cited members and pages are links: click one to open it.
4. Under the answer:
   - **Draft a how-to topic from this** starts a new page for your help site with the answer;
   - **Document the cited members** has AI write their comments; they wait in [Review](howto-review-proposals.md);
   - **Copy** copies the answer.

## Docs only, or with code

- **Docs only** (the default) sends comments, signatures and help pages; no method bodies.
- **Include code** also sends the method bodies of the members found for your question, for this session. **New chat**
  goes back to docs only. The first time code would be sent, ShinyDoc asks you, even if you already agreed to send
  documentation.

When Ask finds nothing in your docs, it offers **Search the code for "..."** and, in docs-only mode, **Include code and
ask again**.

## Good to know

- Ask never edits anything.
- **Stop** ends an answer that takes too long. Your question goes back in the box.
- **New chat** starts over; the bin clears the conversation and keeps the scope you chose.
- Your questions and answers are kept on your computer only while **Settings ▸ AI ▸ Keep a log of what was sent** is
  on ([the request log](howto-request-log.md)).
- Questions that name the member you mean ("How do I use `TrackingWebhookHandler`?") get the shortest answers.
