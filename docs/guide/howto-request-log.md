# See and clear what was sent

ShinyDoc tells you what every AI action sent, right where you used it. If you want every request word for word, turn on
the request log: it stays on your computer, and you can open or clear it at any time.

> **In VS Code:** **Settings** is behind the **ShinyDoc icon in the left bar**. What was sent is also a line in **View ▸
> Output ▸ ShinyDoc**.

![What was sent, in the trust strip](images/hub-comment-sent.png "After Document This: the kind of data, files, elements, size and tokens, and secrets blanked")

## What was sent, after each action

At the bottom of the Docs hub, the Help site and the AI dialogs, the **trust strip** names your engine and model and,
after an AI action, a line such as *Sent code: 1 file, 3 elements, 3,590 tokens · 2 secrets blanked*.

1. Click the line to open the details: the kind of data (settings and rules, names, documentation or code), the engine
   and the model that answered, the files, the elements, the size in characters and tokens, how many secrets were
   blanked, and every request.
2. Each tab of the Docs hub shows its own last action. An action that sent nothing says **Nothing was sent**.

Actions in the code editor (**Document with AI...**, **Add Example**, the light bulb) show the short form in Visual
Studio's status bar.

> **Tip:** Secrets are only counted. Their values are blanked before sending and are never shown or kept.

## Keep every request: the request log

1. Open **Settings ▸ AI** and turn on **Keep a log of what was sent** (off by default), then
   choose **Save**.
2. From then on every request is kept as it went to the engine, after secrets were blanked: when, engine and model,
   what it was for, the kind of data, the files and elements, the tokens and the full text; not the answers.
3. **Open folder**, beside the switch, shows the files: one per day, in the solution's `.vs\ShinyDoc\requests` folder, kept
   30 days and 50 MB at most.

While the log is on, Ask also keeps your questions and its answers, in `.vs\ShinyDoc\chat`.

## Clear it

- **Clear...**, beside the same switch, deletes this solution's logged requests and the questions and answers Ask
  kept with them.
- Turning the log off deletes Ask's history too.

A team can forbid the log for a solution in `.shinydoc\shinydoc.json` (`"allowRequestLog": false`).

## Usage

**Docs hub ▸ Review ▸ Usage** counts requests and tokens per engine (this month and today) and per feature. The
engines run on your own subscriptions, so usage is never shown as money.
