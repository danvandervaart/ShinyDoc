# Getting help with ShinyDoc

## First, check the guide

Most questions are answered in the [User Guide](https://danvandervaart.github.io/ShinyDoc/), especially:

- [Troubleshooting and FAQ](docs/guide/troubleshooting.md): what each message means and what to do. VS Code has
  [a section of its own](docs/guide/troubleshooting.md#vs-code).
- [Set up AI](docs/guide/welcome.md): signing in, and choosing the model.
- [Visual Studio and VS Code side by side](docs/guide/editors.md): where a command is.

Every ShinyDoc window also has **How this works**, which opens the guide at the page about that window.

## Quick fixes

| Problem | Try |
|---|---|
| Nothing happens in VS Code | Trust the folder: **Restricted Mode** in the status bar, then **Trust** |
| `///` writes template text, and you expected AI | The first line of ShinyDoc's menu says whether AI is on. **Set Up AI...** turns it on |
| AI says you are not signed in | **Set Up AI...**, then **Sign in** or **Reauthorize** |
| **Ctrl+Shift+D** does something else | Another extension has the key. Bind **Document This** in the editor's keyboard options |
| A run changed too much | **Ctrl+Z**, or **Undo all** in the message at the end |
| The help site did not build | **Build Help Site ▸ Log**, with **Show** at **Only warnings and errors** |

## Still stuck?

[Open a bug report](../../issues/new?template=bug_report.yml) with what you did and what you expected, and the log:

1. Soon after the problem, choose **View ▸ Output** and pick *ShinyDoc* in the list.
2. Copy the lines around the problem into the report.

The log can have folder, file and member names. **Read it over before you post it**, because issues here are public.

## Ideas and requests

[Request a feature](../../issues/new?template=feature_request.yml). Say what you're trying to get done, not only the feature you
picture. It helps find the best fix.
