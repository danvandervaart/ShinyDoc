# Settings

In **Settings** you set what is yours: your AI, the theme and how the editor behaves. Nothing changes until you choose
[**Save**](#save-or-discard-your-changes).

> **In VS Code:** **Settings** is behind the **ShinyDoc icon in the left bar**.

**For example:** you don't want a comment to appear when you type `///`. Search for *typing*, switch off **Write the comment
when typing `///` or `'''`** and choose **Save**.

What belongs to the solution is in [Solution Settings](solution-settings.md): the help site's title, logo and colours, the
templates, and how comments read. What is built and published is in the [Help site](help-site.md) window.

Open it from **Extensions ▸ Shiny Doc ▸ Settings**, **Tools ▸ Options ▸ ShinyDoc**, or any setting in the
[command palette](palette.md).

![Settings](images/n14-settings.png "The categories on the left, and at the top whom a change applies to")

## Save or discard your changes

Change as many settings as you like, then choose **Save** at the top right (or press **Ctrl+S**). Until then ShinyDoc works
with the saved settings.

- **Discard changes** puts everything back to what was saved last. It shows only while something is not saved.
- **Closing the page with unsaved changes** asks *Save the changes to ShinyDoc's settings?* first: **Save**, **Don't save** or
  **Cancel**. Closing the solution or Visual Studio asks too.
- **Earlier versions**, beside **Save**, lists every saved version; **Restore** brings one back.

The **Theme** box at the top right changes the [theme](howto-theme.md) at once, without **Save**.

## Finding a setting

**Search** looks in names, descriptions and values ("ghost text", "password", "model"); results are grouped by category. It
finds what is in Solution Settings too, under **In Solution Settings**; **Open** takes you there.

## Applies to: All my solutions, This solution

Beside the search box you choose what your changes apply to:

- **All my solutions**: you, in every solution you open.
- **This solution**: everyone who works on it. It is kept in the `.shinydoc` folder beside the solution; commit it with your
  code. What is always personal, such as your account, stays on your computer.

Point at a setting to read what it does. **The arrow** beside a changed setting puts the standard back.

A line under a setting tells you when its value comes from somewhere else:

| The line | What it means |
|---|---|
| *Set by your team* | Everyone who works on this solution has it |
| *Locked by your team* | You cannot change it here; a locked privacy setting can still be made stricter ([more](concepts.md#settings-scopes-and-locks)) |
| *Only you, in this solution* | It is on this computer only |
| *Your team has another value. It has no effect...* | Your own value, or ShinyDoc's, is the more private one, so it counts ([more](concepts.md#settings-scopes-and-locks)) |

## Categories

| Category | What it holds |
|---|---|
| **Writing** | The comment trigger, ghost text, what Document This writes for inherited members, and which members a whole type or file includes |
| **AI** | The **AI engine**, its **Model** ([more](welcome.md#the-model)), your **Account** (**Sign in...** or **Reauthorize...**, [more](welcome.md#sign-in)), **What is sent with a request**, **Files never sent**, **Hide passwords and keys before sending**, **Ask me before the first request from a solution** (with your answers for this solution and **Forget**, [more](notifications.md#the-consent-question)), and **Keep a log of what was sent** ([more](howto-request-log.md)). The engine **None (AI is off)** turns AI off |
| **Team and files** | The team file (the solution's `.shinydoc\` folder), this solution's own rules for AI ([more](howto-share-settings.md#the-solutions-ai-policy)), exporting and importing a [settings bundle](import-and-share.md), and the messages you chose not to see again |
| **About** | Version, licence, third-party notices, the privacy statement |

A few rarely needed settings are not on the screen. Values already saved for them keep working.

## Moved to Solution Settings

- How comments read, words, spelling, what needs a comment and files to skip are on the page
  [Comments](solution-settings.md#comments).
- **Templates** has [its own page](solution-settings.md#templates).
