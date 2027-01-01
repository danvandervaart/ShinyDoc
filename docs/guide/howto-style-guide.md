# Set your team's style guide

Tell ShinyDoc in plain words how your documentation should read, and it turns that into a **style guide**: readable
rules that every AI action follows and that Health checks against. You see the rules, and their effect on your own
code, before anything changes. The style guide is the file `.shinydoc\style.json` beside your solution, so the whole team
shares it through source control.

> **In VS Code:** **Solution Settings...** is behind the **ShinyDoc icon in the left bar**.

![The style guide assistant](images/dialog-style-guide.png "The proposal, section by section, with a diff against the current version")

## Steps

For most people the box **How your docs should read** in **Solution Settings ▸ Comments** is enough. Words you want or don't
want go into **Words to use and avoid** on the same page. The assistant is for exact rules the whole team shares.

1. Open **Solution Settings ▸ Comments** and choose **Edit the style guide** beside **Tone, person and tense**.
2. **Describe** how your docs should read, for example: *"Like the .NET API docs: short summaries, third person, say
   'sign in', document exceptions for public members, an example for every public method."* Or choose **Derive from my
   existing comments**: ShinyDoc measures your existing comments on your computer and AI turns the figures into rules.
3. **Proposal:** the style guide comes as sections (language and tone, terminology, tags, templates), each with a diff
   against the current version. **Accept** or **Reject** each section, or **Accept all**. The notes tell you what
   follows, for example how many comments use a word you now avoid.
4. **Preview:** three to five real elements of your solution, before and after.
5. **Done:** the style guide is saved as a new version. Commit `.shinydoc\style.json` so your team gets it.

**Refine** with another sentence at any step, or **Discard** to leave everything as it was.

## Good to know

- What the assistant sends to AI: your description and statistics about your comments, never code.
- Earlier versions of the style guide stay in History.
- For one specific rule ("Boolean properties start with 'Gets or sets a value indicating whether'"), use **Describe a
  rule...** instead: see [Customise a template](howto-customise-template.md#add-a-rule-by-describing-it).
- The style guide shapes AI comments; the templates decide what ShinyDoc writes without AI.
