# Settings bundles

A settings bundle is one file with the settings you choose, to hand to a colleague or keep as a backup.

**For example:** a new colleague wants ShinyDoc set up as you have it. Export your settings, send the file, and your colleague
imports it.

Both are in **Settings ▸ Team and files ▸ Settings bundle ▸ Export or import...**. What your whole team shares needs no bundle:
[share it with Save](howto-share-settings.md). Coming from GhostDoc? See
[Convert a solution's GhostDoc settings](howto-import-ghostdoc.md).

## Export a settings bundle

Here you choose what goes into the file. For example, leave only **Writing** ticked to hand over just how you write comments.

1. **Categories:** each says how many of its settings you changed.
2. **Scopes:** **You** is what you set for all your solutions, **Only me, in this solution** what is on this computer only.
   **Team** is off to begin with: your team has those settings already, through source control. The list shows what goes in.
3. **Export...** asks where to save the file (`<name>.shinydoc-settings.json`). Exporting never changes your settings.

![Exporting a settings bundle](images/dialog-bundle-export.png "Choose categories and scopes; see what goes in")

## Import a settings bundle

Here you choose what to take from the file. For example, the line width is 120 here and 100 in the file: **Reject** keeps your
120, **Accept** takes the 100.

1. Each setting that differs shows your value and the new one. What you leave undecided is taken.
2. Choose **Apply**. It is one change; **Review ▸ History** can take it back.

![Importing a settings bundle](images/dialog-bundle.png "Your value and the new one, with Reject and Accept")
