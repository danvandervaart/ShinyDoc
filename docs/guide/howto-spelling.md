# Check spelling and add words

ShinyDoc checks the spelling of your comments and help pages as you work. It understands code: `ShipmentBuilder` is checked
as *Shipment* and *Builder*, and words with numbers or web addresses are skipped.

> **In VS Code:** misspelled words are in the **Problems** panel, and the commands under right-click ▸ **ShinyDoc ▸
> Spelling**.

**For example:** you type *Recieves the parcel.* A squiggle shows under *Recieves*. Press **Ctrl+.** and choose **Change to
'Receives'**.

![Spelling in Solution Settings](images/solution-comments-spelling.png "Your dictionaries, and the spell checker")

## Fix a misspelling in the editor

About two seconds after you stop typing, a possible misspelling gets a squiggle and a line in the Error List.

1. Put the caret on the word and press **Ctrl+.** (or hover it).
2. Choose a suggestion, for example **Change to 'Receives'**.

## Add a word

A dictionary holds words that are right, so they are not flagged any more. For example, *Parcelito* is the name of your
product: put the caret on it, press **Ctrl+.** and choose one of these:

- **Add "..." to my dictionary**: accepted for you, in every solution;
- **Add "..." to my dictionary for this solution**: for you, in this solution only;
- **Add "..." to the team dictionary**: for everyone who works on this solution. It is the file `.shinydoc\dictionary.txt`
  beside the solution, one word per line; commit it with your code.
- **Ignore "..." in this file**: not flagged in this file again.

To edit the three dictionaries as lists, open **Solution Settings ▸ Comments ▸ Spelling** and choose **Edit** beside
**Dictionaries**. Type one word per line.

## Check a whole document, project or solution

This finds the misspellings in files you don't have open. For example, right-click a project before a release and choose
**Check Spelling**.

- **Shiny Doc ▸ Spelling ▸ Check Spelling in Document** (code window or **Extensions ▸ Shiny Doc**) checks the open file;
  **Check Spelling in Solution** checks every file.
- In Solution Explorer, right-click the solution (**Check Spelling in Solution**), a project, a folder or files
  (**Check Spelling**).

The results show in the Docs hub's **Health** tab, filtered to spelling. **Word is right** on a row puts the word in your dictionary, and
every finding about it goes. For many at once, tick them and press **12 words are right** under the list; **Undo** in the message takes
them out again. To correct a word, click it: the code opens there.

## Choose what is checked

In **Solution Settings ▸ Comments**:

- **Language**, at the top, is the language comments are written in, and the spelling follows it.
- **Spell checker**, under **Spelling:** **Built-in checker** (the default; it also covers help pages, Health and the command
  line), **Visual Studio's spell checker** (open documents only) or **No spell checking**.

To use another language, **Add a language...** in **Dictionaries** takes a Hunspell dictionary you
have (its `.aff` file, with the `.dic` file beside it) and shows its licence first.

**Shiny Doc ▸ Spelling ▸ Turn Spell Checking On or Off** switches the checker for you, without changing the team's
settings.
