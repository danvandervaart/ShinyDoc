# Contributing

Thanks for helping make ShinyDoc better. The extensions' source isn't in this repository, but there's plenty you can do here.

## Report bugs

A good bug report is the most useful contribution there is. Use the
[bug report form](../../issues/new?template=bug_report.yml) and include:

- which editor you use, and the versions of it and of ShinyDoc,
- the steps that make it happen,
- what ShinyDoc's log says (**View ▸ Output**, then *ShinyDoc*), read over first.

Search the [open issues](../../issues) first. If yours is already there, add a 👍 and any details that differ instead of opening a
duplicate. Reports from **Linux and macOS** are extra welcome.

## Suggest features

Use the [feature request form](../../issues/new?template=feature_request.yml). Describe the job you're trying to get done. The best
fix is sometimes different from the first idea, and knowing the goal helps find it.

## Improve the docs

The user guide is the Markdown in [`docs/guide`](docs/guide/index.md), and pull requests are welcome: typos, clearer wording, missing
steps.

- Edit the `.md` files only. The website (`docs/index.html`, `docs/html` and the folders beside them) is built from them, by ShinyDoc
  itself, when a release goes out.
- A picture on its own line becomes a figure, and the text in quotes is its caption: `![alt](images/name.png "Caption")`.
- A quote starting with **Tip:** is a tip, and one starting with **In VS Code:** says what differs there.
- Names of buttons and menus are bold and written exactly as on the screen.
- Examples use the made-up Pelican Parcel SDK. Please don't put real code of yours or your company in.

## Be kind

Be patient and respectful with everyone here. Shiny.
