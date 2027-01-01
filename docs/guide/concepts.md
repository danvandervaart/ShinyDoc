# Concepts

The ideas behind ShinyDoc's screens: how templates decide what is written, where settings live, how AI is used and what
it may see, how review works, what Health measures, and how help sites are organised.

## Templates and rules

A **template** is what ShinyDoc writes, without AI, for one kind of element. There is one per kind: method,
constructor, property, indexer, event, field, class, struct, interface, enum, delegate, namespace, the file header and
so on. Each can be switched on or off; by default the file header and namespaces are off.

Each template is a list of **rules**. A rule has a condition (**Is for**, for example *name starts with Is and
returns Boolean*) and the text it writes. For each element, the **first rule that applies** writes the comment; the
last rule has no condition and covers everything else.

The text of a rule turns the element's name and signature into sentences: `GetZoneAsync(Address destination)` becomes
a summary about getting the zone, a `<param>` for `destination` and a `<returns>`. **Solution Settings ▸ Comments ▸ Words**
decides how names become words: **Short forms** (`Url` reads as *URL*, `qty` as *quantity*) and **Prefixes to ignore in names**.
Your company name, which a file header writes, is with the template: **Templates ▸ File header**.

- The templates of **This solution** live in `.shinydoc\templates.json` and win for everyone who works on it. Those for **All my
  solutions** are only yours.
- Every saved change is a version; **Earlier versions** brings one back.
- AI can write a rule from a sentence (**Describe a rule...**) or a whole template from examples
  (**Teach by example...**), but the result is still a template: it writes without AI afterwards.

A comment that still reads exactly as a template wrote it counts as **template text** until someone reviews it. Health
lists such comments, and **Mark Comments as Edited** or editing the text makes them count as reviewed.

How-tos: [Customise a template](howto-customise-template.md), [Teach a template by example](howto-teach-template.md).

## Settings scopes and locks

A setting can have a value for one of these **scopes**:

| Scope | Applies to | Kept in |
|---|---|---|
| **All my solutions** | You, in every solution you open | Your user settings (`%APPDATA%\ShinyDoc`) |
| **This solution** | Everyone who opens this solution | `.shinydoc\settings.json` beside the solution, committed |

The solution's value wins over yours; without either, ShinyDoc's default counts. For ghost text and for what is sent to an
AI engine, a solution's value counts only where it is stricter than yours: a team can never make them looser for you. **Applies to**, at the top of
[Settings](settings.md) and [Solution Settings](solution-settings.md), chooses the one you change. A line under a setting says
when its value comes from the other one.

A value can also be yours in one solution only: an account or a name that is not for the team, or something an import brought.
It says *Only you, in this solution*, is kept in the solution's `.vs` folder, never committed, and wins over the other two.
What decides what is sent to an AI engine is kept outside the solution instead, in `%LOCALAPPDATA%\ShinyDoc\solutions`: a
`.vs` folder that came from somebody else can only make it stricter, as a team can.

A **lock** in the team file (the `"locks"` list of `.shinydoc\settings.json`) keeps a setting at the team's value. A
setting that has a stricter direction, as the privacy settings do, can still be made stricter by anyone, never looser; a looser
value is refused. The team's patterns in **Files never sent** and your own always count together.

A change to a setting counts when you choose **Save**. Every saved version is kept under **Earlier versions**, where
you can bring it back.

How-to: [Share settings with your team](howto-share-settings.md).

## How AI is used

ShinyDoc does not contain an AI model and holds no keys. It talks to an engine you already have, with your own sign-in:

- **Claude**, through your own Claude Code installation, started as a separate process;
- **GitHub Copilot**, through a ShinyDoc helper process that uses your own Copilot sign-in (it needs the .NET 10
  runtime).

The first AI command you use asks which engine to use. **Settings ▸ AI ▸ AI engine** has the choice too, and **Model** under it the models that engine has for you ([more](welcome.md#the-model)). **None (AI is off)** turns AI off; everything without AI keeps working.

**When a model is called.** Only for an action you start: Document with AI, Add Example, Improve, a batch run with
AI, Ask, Does it still fit?, a page draft, Improve readability and the like. Scanning, hovering,
opening the light bulb and building a site never call a model. The one exception is ghost text, which is off by default: while it is on,
typing `///` sends that element's code.

**The consent question.** The first time an engine would receive something from a solution, ShinyDoc asks first. When you
turn AI on, the screen says that the open solution's code is sent to the AI you choose, so that solution is not asked
again. There are four kinds of data, from the least to the most:

| Kind | What it is |
|---|---|
| Settings and rules | What you typed, with the settings, rules or templates it is about; nothing from the solution's files |
| Names | Names of help pages, namespaces, types and files |
| Documentation | Comments, signatures and help pages; no method bodies |
| Code | Declarations and method bodies with their comments |

**Yes** allows that kind and those above it, for that engine in that solution. A request that sends more asks again.
**No** refuses that kind and those below it. Your answers are kept for you only, on this computer, and listed in **Settings ▸ AI**,
with **Forget**. A solution that you moved or renamed is asked about again.

**The privacy guarantees.**

- Requests go only to the engine you chose, or to the one your team named while you have chosen none or when the team locks it;
  ShinyDoc then always asks you first. **None (AI is off)** stays off, whatever a team says.
- Files on the list **Files never sent** are never sent, not even as context; `**/Secrets/**` is on it by default.
- Secrets found in the code are blanked before sending (on by default).
- For a comment, the engine gets the element's code and, by default, its type's member signatures and your style guide.
  Ask sends documentation only unless you include code for the session.
- Every result says **what was sent**; the optional request log keeps every request on your computer.
- A team can make all of this stricter for a solution, in the team settings and in `.shinydoc\shinydoc.json`, never looser:
  ShinyDoc applies the stricter value of yours and the team's.
- No telemetry, no accounts. Usage is counted in requests and tokens on your computer, never as money.

How-tos: [Keep code away from AI](howto-never-send.md), [See and clear what was sent](howto-request-log.md).

## The review queue

ShinyDoc writes directly only when the change is small and yours to undo: Document This, a light bulb action, Document
with AI on one element, an example that compiles. Everything else is **proposed**: batch runs, improvements and
consistency passes (they change text a person wrote), Health fixes, and changes to the style guide, templates and
settings.

A **proposal** belongs to one element and has **parts**, one per tag of the comment. Each part can be accepted or
rejected on its own, and says why it is there. Proposals come in **queues**: one per batch, improvement or Health fix,
kept until you decide, also when you close the editor.

Each accept is one undo step. Every applied change goes to **History** for 90 days, with **Revert** while the text is
still what was written; a batch can be undone as a whole.

How-to: [Review and accept AI proposals](howto-review-proposals.md).

## Health

**Health** measures the documentation of what you choose to scan (a project, the whole solution, the open documents, the
current document, or the changed files). A scan reads your code, changes nothing and sends nothing:

- **coverage:** how much of the public API is documented, and how that changed since an earlier scan of the same project
  or solution;
- **outdated comments:** comments that no longer match the code (parameters, return value, thrown exceptions), and malformed ones;
- **template text** nobody has reviewed;
- **public methods and types without an example**, where [the signature does not show how to call
  them](batch-run.md#what-gets-an-example), **namespaces without a summary**;
- **possible misspellings**;
- **help-site issues** from the last build.

Problems are ranked, most important first, each with how many elements it affects and its fixes: without AI where a fix
is certain, with AI (through Review) where it is not. **Solution Settings ▸ Comments ▸ What needs a comment** decides what counts
as a problem, for example which members need a comment and whether AI may be asked if a comment still fits.

How-to: [Fix comments that no longer match the code](howto-stale-comments.md).

## Help-site profiles

A **site profile** is one help website: what it publishes from your code, your own pages, its look, and how
and where it is built. A solution can have several, for example a public API reference and an internal handbook that
also shows internal types. Add the second one in Solution Settings, with **Add another help site to
this solution**. With more than one site, a **Help site** list at the top of the Help site window switches between them.

Profiles are saved in `.shinydoc\sites\` beside the solution, so your team builds the same sites, and the command line
(`shinydoc.exe`) builds them [on a build server](howto-build-server.md). The title, version, header and footer text, builder, page style, logo, fonts and colours are in
[Solution Settings](solution-settings.md). The rest has its own tab in the Help site window:

- **What to include:** the projects, and which of their namespaces, types and members are published;
- **Pages:** the pages you write yourself (Markdown or MAML) and the table of contents, tokens, images and snippets. The
  files of the pages stay where they are in your repository;
- **Build:** the output folder, the place **Publish** copies the site to, the formats and the build options.

The last tab, **Log**, shows the lines of the running or the last build.

The site is built from the profile by [the builder you choose](solution-settings.md#site-builder): ShinyDoc itself, Sandcastle
or DocFX. What the builder reads is kept in the solution's `.vs` folder and made again on every build, so the profile is the
only thing to keep. ShinyDoc's own builder, DocFX and the command line run on .NET 10 or later, which every .NET workload of Visual
Studio 2026 installs.

How-tos: [Build a help site](howto-build-site.md), [Publish it](howto-publish-site.md),
[Choose what is and isn't published](howto-choose-published.md).
