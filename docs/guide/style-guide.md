# Style guide assistant

Tell ShinyDoc in plain words how your documentation should read, and it turns that into a **style guide**: readable
rules that every AI action follows (and that Health checks against). You see the rules, and their effect on your own
code, before anything changes.

**For example:** write *say "sign in", not "log in"*. The proposal has the rule *use "sign in", avoid "log in"*. Accept it, and
AI writes "sign in" in every new comment.

Open it from **Solution Settings ▸ [Comments](solution-settings.md#comments)**: choose **Edit the style guide** beside **Tone,
person and tense**. You never have to: for everyday use, a few words in the box **How your
docs should read** are enough.

![The style guide assistant, the proposal](images/dialog-style-guide.png "The proposal, section by section, with a diff against the current version")

## The steps

1. **Describe:** write how your docs should read, for example *"Like the .NET API docs: short summaries, third
   person, say 'sign in', document exceptions for public members, an example for every public method"*. Or click
   **Derive from my existing comments**: ShinyDoc measures your existing comments (no model needed for that) and AI turns the
   figures into rules.
2. **Proposal:** the style guide as sections (language and tone, terminology, tags, templates), each with a diff
   against the current version and its own **Accept** and **Reject**. **Accept all** and **Reject all** decide every
   section at once; sections you leave undecided are accepted. Notes under the list tell you what follows, for example
   how many comments use a word you now avoid. **Show as file** opens the style guide file (`.shinydoc\style.json`).
3. **Preview:** three to five real elements of your solution, before and after the new style guide.
4. **Done:** the style guide is saved as a new version; earlier versions stay in History.

**Refine** with another sentence at any point, or **Discard** to leave everything as it was.

Tags can only be added. The summary, type parameters, parameters, return value and exceptions are always written,
whatever the style guide says.

The footer says what is sent: your description and statistics about your comments, no code.

## Describe a rule

A rule says how comments of a certain kind of element should read, for example *"Boolean properties start with 'Gets
or sets a value indicating whether'"*. **Describe a rule...** on the [Templates](solution-settings.md#templates)
page opens the same kind of panel for one rule:

![Adding a rule](images/dialog-add-rule.png "A rule from a description: what it applies to, the text it writes, and the elements it matches")

1. **Describe:** write the rule, or start from one of the examples.
2. **Proposal:** what the rule applies to and where it goes in its template, the template text it writes (as a diff
   against what the template writes today), how many elements of your solution it matches, and a few of them with
   their comment before and after. Refine it with a sentence ("only public properties").
3. **Add the rule** puts it onto the **Templates** page, where it waits for **Save**. New comments use it
   from then on; existing comments are not changed, and Health lists those that differ.

The rule goes before the template's other rules, which stay as they are. Describing a rule needs AI; with AI off, the dialog
says so.
