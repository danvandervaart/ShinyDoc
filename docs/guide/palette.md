# Command palette

The command palette finds anything in ShinyDoc by name: commands (with their keys), settings, Help site sections,
Health categories and recent items. It is the answer to "where was that?".

> **In VS Code:** the same palette opens with **Ctrl+Shift+Alt+D**, on a Mac with **Cmd+Shift+Alt+D**.

**For example:** type *logo* and choose **Solution Settings › Logo and colours**. The page opens.

Open it with **Ctrl+Shift+Alt+D**, or **Extensions ▸ Shiny Doc ▸ Command palette**.

![The command palette](images/n17-palette.png "Recent items first, then commands, settings and sections")

- **Type** part of a name, a word from a description, or a value ("acronym", "theme", "zpl"). Results are grouped:
  Recent, Commands, Settings, Help site, Health.
- **Up** and **Down** move, **Enter** runs, **Esc** closes.
- A **setting** opens Settings, or [Solution Settings](solution-settings.md), at that setting; a **Help site section** opens it; a **Health category** opens Health
  filtered to it.
- Commands that use AI are marked **AI**. While no engine is chosen, **Set up AI...** takes their place.
- **Ask: ...**: type a question and choose **Ask**; the answer shows in the [Ask](hub-ask.md) tab.
- The palette closes first, then your choice runs.
- **Change shortcut...** opens Visual Studio's keyboard options, where every ShinyDoc command can be bound.
