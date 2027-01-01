# Share settings with your team

Everything your team should agree on (the templates, the style guide, word lists, the team dictionary, the privacy
rules, the help site) can live in one folder beside the solution, **`.shinydoc\`**, committed with your code. Everyone
who opens the solution gets it, and a team can lock privacy settings so nobody loosens them.

> **In VS Code:** **Solution Settings...** and **Settings** are behind the **ShinyDoc icon in the left bar**. The files
> are the same, so a team can use both editors.

## Your docs: share them with Save

1. Open **Extensions ▸ Shiny Doc ▸ Solution Settings...**.
2. Change what you like and choose **Save**. On **Templates** and **Comments**, leave **Applies to** at **This solution**.
3. Commit the `.shinydoc` folder with your code.

That is all: the help site's look, the templates, the words and what needs a comment are now the same for everyone. More:
[Solution Settings](solution-settings.md#share-it-with-your-team).

## Other settings: AI and writing

![Settings](images/n14-settings.png "Applies to: All my solutions, or This solution for everyone who works on it")

1. Open **Extensions ▸ Shiny Doc ▸ Settings**.
2. At the top, set **Applies to** to **This solution**.
3. Change the setting and choose **Save**. The values are saved in `.shinydoc\settings.json` beside the solution.
4. Commit the `.shinydoc` folder with your code.

Your team's value wins over what a colleague has set for **All my solutions**. A line under the setting then says *Set by your
team*.

For ghost text and what is sent to an AI engine, a team's value counts only where it is stricter than your colleague's own. What
is looser stays out of the team's file: ShinyDoc keeps it for you only, or does not change it. An **AI engine** you choose for the
solution is for colleagues who have chosen none, and ShinyDoc asks each of them before anything is sent. See [scopes and locks](concepts.md#settings-scopes-and-locks).

> **Tip:** **Settings ▸ Team and files ▸ Team settings file ▸ Create...** creates the `.shinydoc` folder when the
> solution has none yet.

## What else goes in `.shinydoc\`

| File or folder | What it holds | Written by |
|---|---|---|
| `settings.json` | The team's settings and locks | Solution Settings ▸ Comments, and Settings, with **This solution** |
| `templates.json` | The team's templates and rules | Solution Settings ▸ Templates |
| `style.json` | The style guide | The [style guide assistant](howto-style-guide.md) |
| `dictionary.txt` | The team dictionary, one word per line | **Add to the team dictionary** |
| `tags.json` | The [tags](solution-settings.md#tags) that mark code | Solution Settings ▸ Tags |
| `namespaces.json` | Namespace summaries for the help site | Help site ▸ What to include ▸ Namespaces |
| `sites\`, `images\` | The help sites, their logos | Solution Settings and the [Help site](howto-build-site.md) window |
| `shinydoc.json` | The solution's AI policy | You, by hand (below) |

## Lock a setting

A lock in the team file keeps a setting at the team's value for everyone. Where a setting has a stricter direction, as the
privacy settings do, people can still make it stricter, never looser.

1. Set the value for **This solution** (above).
2. Open `.shinydoc\settings.json`. Your value is under `"values"`, by its id, for example `"ai.blankSecrets": true`.
3. Add the same id to the `"locks"` list beside `"values"` (create the list when the file has none, and leave the
   rest of the file as it is):

   ```json
     "values": { "ai.blankSecrets": true },
     "locks": [ "ai.blankSecrets" ]
   ```

4. Commit the file.

A locked value says *Locked by your team*. In Solution Settings, **Change it for everyone** stands beside it. Trying to loosen it is refused with "The team's settings
lock this value: it can be made stricter here, not looser." For the **Files never sent** list, people can add
patterns but not remove the team's, with a lock or without.

## The solution's AI policy

`.shinydoc\shinydoc.json` limits what AI may do in this solution, whatever anyone's settings say. ShinyDoc always applies
the stricter of the two. **Settings ▸ Team and files ▸ This solution's own rules for AI** shows what it says, and **Open**
opens the file:

```json
{
  "version": 1,
  "policy": {
    "allowedProviders": [ "claude" ],
    "neverSend": [ "**/Keys/**" ],
    "confirmAbove": 50,
    "blankSecrets": true,
    "allowRequestLog": false,
    "allowChatCode": false
  }
}
```

- `allowedProviders`: the engines allowed in this solution (`claude`, `copilot`);
- `neverSend`: more never-send patterns, added to everyone's list;
- `confirmAbove`: batches above this many elements ask first (the smaller of this and the setting wins);
- `blankSecrets`, `requireConsent`: `true` forces them on;
- `allowRequestLog`: `false` forbids the [request log](howto-request-log.md) and Ask's kept history;
- `allowChatCode`: `false` stops Ask from sending code.

## Hand settings to one colleague

For settings that are not the team's, export a **settings bundle**: **Settings ▸ Team and files ▸ Settings bundle ▸
Export or import...**. Choose the categories and scopes, save the file, and your colleague imports it there and ticks
what to take. See [Settings bundles](import-and-share.md).
