# ShinyDoc privacy statement

ShinyDoc collects nothing about you, has no accounts and sends nothing on its own. Its AI features are opt-in and run
through your own Claude Code or GitHub Copilot.

> This statement is reviewed with every release.

## No telemetry

- ShinyDoc has no telemetry, no usage reporting, no crash reporting, no licensing or activation and no accounts.
- It never contacts a server of its own: there is none.
- When ShinyDoc starts Claude Code or the GitHub Copilot bridge, it switches off those tools' own telemetry and error
  reporting for the processes it starts. It does the same for the .NET SDK and for MSBuild, also Visual Studio's,
  which build a help site's projects; the first run of the .NET SDK changes neither your `PATH` nor your certificates.

## AI is opt-in

- Every ShinyDoc function works with AI switched off.
- Nothing is sent to an AI provider until an AI engine is chosen and, for each solution, you agree. Your consent is stored
  for you only, on this computer, in `%LOCALAPPDATA%\ShinyDoc\solutions\`, outside the solution: a folder you got from
  somebody else cannot answer for you. A solution that was moved or renamed is asked about again. Up to version 0.1.13 the
  answers were in the solution's `.vs\ShinyDoc\` folder. A "yes" there no longer counts, so ShinyDoc asks once more for each
  solution; a "no" there still counts.
- You choose the engine in Settings > AI. A team can name one for its solution. It counts for people who have chosen none,
  and for everyone when the team locks it, but never for you when you chose "None (AI is off)".
- You can switch the consent question off (Settings > AI, "Ask me before the first request from a solution"). That is your
  agreement for every solution, for the engines you choose yourself. A team cannot switch it off. Before anything goes to an
  engine that only your team or the solution's folder names, ShinyDoc asks you, also when you switched the question off.
- Consent is kept per provider and per kind of data: settings and rule text, names, documentation, code. Agreeing to
  send documentation (for example for a docs chat question, a readability review or "Improve readability" on a help
  page) does not let ShinyDoc send code: the first feature that sends code asks again. A "no" also covers every
  feature that would send more.
- A model is called only for an action you start (documenting an element, a batch run, a review, a chat question and
  so on). Scans, hovers and the light bulb's list of actions never call a model.
- The one exception is ghost text, which is off by default. While Settings > Writing > "Ghost text suggestions" is on,
  typing `///` above an element sends that element's code (a method with its body, a type with the signatures of its
  members) and no other code, in solutions where you agreed to send code. A team can switch ghost text off for its
  solution, but not on.

## What is sent

- For a comment or an example: the code of the element being documented and its context within the context scope (the
  containing type by default), and the solution's style guide. Every other AI feature sends only the kinds of data its
  consent question names: settings and rule text, names, documentation, code.
- Every AI result says what it sent. The trust strip of ShinyDoc's windows ("what was sent") lists the provider and
  model, the kind of data, the files and elements, the size, and how many secrets were blanked; an action in the code
  editor puts the short form in Visual Studio's status bar. The secrets themselves are never shown or kept.
- Secrets found in the code are blanked before anything is sent. This is on by default (Settings > AI, "Hide passwords
  and keys before sending"), and a team can make it mandatory.
- Files matching the never-send patterns are never sent, not even as context. `**/Secrets/**` is on that list by
  default, even before any settings file exists. The patterns work like the files to skip: `*.key` matches in every
  folder, `Secrets/` is every file in any folder named Secrets, `src/Internal` is that folder of the solution and
  everything below it, and a full path such as `C:\Keys\signing.pfx` is that one file.
- A team can tighten all of this for everyone who works on its solution, and never loosen it. There are two places:
  - the solution's committed `.shinydoc\settings.json`, which Settings > AI writes with "Applies to: This solution";
  - the solution's committed `.shinydoc\shinydoc.json`, which can also limit which providers are allowed.

  ShinyDoc applies the stricter value of yours and the team's; where you have set nothing, ShinyDoc's default counts as
  yours:
  - the never-send lists are combined;
  - the narrower context is used;
  - consent is asked when either asks for it;
  - the smaller batch size triggers the batch confirmation;
  - secrets are blanked when either says so;
  - the log of what was sent is kept only when you switched it on and the team does not forbid it.

  Only you can loosen a value, for all your solutions or for yourself in one solution (Settings then says "Only you, in
  this solution"). For one solution that also counts against a value in the team's `.shinydoc\settings.json`, unless the
  team locked it there. It never counts against `.shinydoc\shinydoc.json`. Such a value of yours is stored where your consent
  is. One that is in the solution's own `.vs\ShinyDoc\settings.json` counts like a team's, because the folder can have come
  from somebody else: it can make things stricter, never looser.
- Requests go only to the engine chosen in Settings > AI (or the one you name in a command). Nothing is sent before one
  is chosen.
- Docs chat sends documentation only; it sends code only when you tick "include code" for that chat session. In
  documentation-only mode, declarations are sent without their values (no field or property initializers, constant
  values or constructor arguments).
- Generated files, and files your team's files-to-skip list hides from every feature, are not sent as context.

## Where it goes

| You pick | Requests go to | Through | Sign-in |
|---|---|---|---|
| Claude | Anthropic | Your own installed Claude Code, started as a child process | Your own, in Claude Code. **Sign in** opens Claude Code's own sign-in window; ShinyDoc never asks for, sees, stores or logs a key, token or password |
| GitHub Copilot | GitHub | ShinyDoc's Copilot bridge process, using your own Copilot sign-in | Your own Copilot account. **Sign in** opens the GitHub Copilot CLI's own sign-in window, with the same rule |

To show who is signed in, ShinyDoc asks Claude Code or the Copilot bridge for the account name when you open a window that
shows it (**Turn on AI**, **Settings**) and after a sign-in; that program may contact Anthropic or GitHub to answer. For
the line in the **Shiny Doc** menu that says whether AI is on, it also asks when Visual Studio starts, when another solution
opens, after you answer or forget the consent question, after a request that needs a sign-in, and when you open that menu.
It asks only the engine that is chosen for you or by you, and none while AI is off. No code is sent for it.
ShinyDoc shows the name on your screen; it does not store, log or send it.

How Anthropic or GitHub handle the data is governed by your own account with them. ShinyDoc holds no keys and loads no
AI SDK into Visual Studio.

## What stays on your machine

AI history (kept 90 days), usage figures, caches, the docs chat index and consent records stay on your computer, in
`.vs\ShinyDoc\` beside the solution and in `%LOCALAPPDATA%\ShinyDoc\`. History older than 90 days is deleted the next time
you use ShinyDoc's Docs window or AI in the solution.

The proposals that wait in Review are kept until you decide, so that closing the editor does not lose them: the old and new
comment text, an example's code, the names and files they are for, and what the summary under a proposal shows, in the folder
`review` of the solution's folder under `%LOCALAPPDATA%\ShinyDoc\solutions\`. They are never sent or put beside the
solution. When every proposal of a queue is accepted or rejected, or you remove the queue with ×, its file is deleted.

VS Code can close without asking. What you changed in Settings, Solution Settings or Build Help Site and did not save is therefore kept in
`unsaved.json` in the same folder of the solution under `%LOCALAPPDATA%\ShinyDoc\solutions\`, never beside the solution and never sent. It
is deleted when you save or discard the changes.

**Set up a build server**, in Build Help Site, writes ShinyDoc's command line, a file for GitHub Actions or Azure Pipelines and, when it has none yet,
the settings file of your site into your repository, after it has shown you the list. They hold the names of your solution, site and branch, and nothing
about you. ShinyDoc sends nothing to GitHub or Azure: you commit and push yourself.

Comment fingerprints are kept in `.vs\ShinyDoc\fingerprints\` beside the solution (those an earlier beta kept in
`.vs\DocKit\` are moved there): element names and hashes of their
comments, signatures and bodies, no code; never committed.

The docs chat (Ask) reads your documentation only while an AI engine is chosen; with AI off nothing is read and its
index is deleted. Its index (`.vs\ShinyDoc\index\docs.json`) holds the signatures and documentation comments it
searches, never method bodies: when you ask a question that includes code, the bodies are read from your source files
at that moment. Ask keeps no chat history on disk unless "Keep a log of what was sent" is on (and the solution allows
it, as for the request log); then the questions and answers are kept in `.vs\ShinyDoc\chat\history.jsonl`. Turning
the log off deletes that history, and turning AI off deletes the index: at once in the open solution, and in another
solution the next time you use ShinyDoc's Docs window or AI there. When a solution's `.shinydoc\shinydoc.json` starts to
forbid the log, the history goes with your next question to Ask. Older index files that held method bodies, and a
history kept without that setting, are deleted in the same way.

The request log is off by default. When you turn on Settings > AI, "Keep a log of what was sent", and your team does not
switch it off for the solution (there, or with `allowRequestLog: false` in `.shinydoc\shinydoc.json`), every request is
written exactly as it went to the provider, after secrets were blanked: when, the provider, engine and model, what it
was for, the kind of data, the files and elements, the token counts, the full prompt and system prompt, and the answer
format asked for. It does not contain the answers. It lives in `.vs\ShinyDoc\requests\` beside the solution (one
`yyyy-MM-dd.jsonl` file per day), is never committed, and keeps 30 days and at most 50 MB: older and the oldest files
are deleted, also once the log is off (then the next time you use ShinyDoc's Docs window or AI in the solution).
Clearing the log deletes it all, and what Ask kept with it.

ShinyDoc's own log of what it did and what failed is in `%LOCALAPPDATA%\ShinyDoc\logs\`, kept 14 days. It can name your
files and elements; ShinyDoc writes no prompts and no code to it. Your settings are in `%APPDATA%\ShinyDoc\`. Those for one
solution only are in its `.vs\ShinyDoc\` folder, or, when they decide what is sent to an AI provider, with your consent in
`%LOCALAPPDATA%\ShinyDoc\solutions\`.
ShinyDoc writes nothing to the registry.

The names of the models your AI offers are kept in `%LOCALAPPDATA%\ShinyDoc\models.json`, so that the list is there the next time.
The file says nothing about you or your account.

## Other network use

Each of these is started by you or asked about first:

| What | When |
|---|---|
| The GitHub Copilot runtime download (from GitHub, checked against the release's published checksums; kept in `%LOCALAPPDATA%\ShinyDoc\CopilotRuntime\`) | The first time you use Copilot, after a yes/no question |
| The list of models your account has, through the program of the AI you chose (Claude Code, or Copilot with GitHub). No code and no prompt is sent | You open **Settings > AI** or **Set up AI**, choose another AI there, or sign in there |
| The Sandcastle Help File Builder packages (from nuget.org, or from the package source the site names) | The first build of a help site that is built with Sandcastle |
| DocFX (from nuget.org, or from the package source the site names) | The first build of a help site that is built with DocFX |
| The external link check (asks each linked site whether the page exists) | When you press its button in the Build Help Site, and after each help site build while "Check external links", beside "After a build" in Build Help Site > Build, is ticked (off by default) |
| The website you enter for the help site's colours and logo: its page, and the few style sheets and images that page names, which can be on other servers. As with any web request, those servers see your internet address. Nothing about you, your solution or your code is sent | When you press "Use its colours and logo" in Solution Settings |
