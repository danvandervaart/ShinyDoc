# Tutorial 2: Document a whole solution

*A big job, done in sensible order.* You find out what is missing, write it in one run, decide on what AI proposes, and agree on rules
so it stays that way.

**You need** a solution with some undocumented code. With AI the comments say more; without it, the same steps work from your
templates.

> **Tip:** Commit first. Then the source control view shows exactly what ShinyDoc wrote.

## 1. Find out where you stand

1. Choose **Extensions ▸ Shiny Doc ▸ Docs Hub** and the **Health** tab.
2. Under **What to scan**, pick one project to begin with.
3. Choose **Scan**. It changes nothing and sends nothing.

![Health](images/hub-health.png "How much is documented, and the problems, most important first")

The line at the top says how much is documented, for example *71% of the public API*. Below it are the problems, each with its fix.

## 2. Decide what counts

Not every private helper needs a comment. Choose the sliders icon in Health: it opens **Solution Settings ▸ Comments**, at **What needs
a comment**. Choose which members count, then **Save**.

Generated code and folders you don't own belong under **Files to skip** ([Leave code out](howto-exclude.md)).

## 3. Say how it should sound

Still in **Solution Settings ▸ Comments**, under **How your docs should read**, write a sentence, such as *Short and plain. Say "parcel",
never "package".* Every AI request follows it. Choose **Save**.

## 4. Write what is missing

1. Choose **Extensions ▸ Shiny Doc ▸ Batch Run...**.
2. **Where:** the same project.
3. **What to do:** tick **Write missing comments** and **Rewrite outdated comments**. The number behind each says how many there are.
4. **How:** choose **With AI**, or **From the templates**.
5. Read the last line: how many comments it is, and about how long it takes. Choose **Start**.

![Batch run](images/dialog-batch.png "Where, what to do, which code, and how")

You can go on working while it runs. What the templates write is in your code at once, and **Ctrl+Z** takes it back. What AI writes
waits for you.

## 5. Decide

Open the **Review** tab. Each proposal shows the old text and the new one, part by part, and why it is there.

![Review](images/hub-review.png "Each part has Accept and Reject")

1. Read the first ten properly: **Enter** accepts, **Delete** rejects.
2. Is the tone off? Type an instruction such as *shorter* and choose **Regenerate**. If every one is off, change the style sentence
   of step 3 and run the batch again.
3. Happy with them? **Accept all ... and save** writes the rest and saves the files.

**Undo all**, in the message at the end, takes everything back. **History** keeps each change for 90 days, with **Revert**.

## 6. Mop up

Go back to **Health**, choose **Scan**, and go down the list:

- **possible misspellings:** choose **Show**, then **Word is right** for names such as *Parcelito*.
- **public methods and types without an example:** choose **Show**, untick what needs none, and let AI add the rest.
- **Anything else:** **Fix and save all** does it in one go.

Then pick the next project under **What to scan**. Or take **Whole solution**, now that you know how it reads.

## 7. Keep it that way

1. Commit your code **and the `.shinydoc` folder**. It has the style, the templates and the dictionary, so your whole crew writes
   alike ([Share settings](howto-share-settings.md)).
2. Before each commit, choose **Document Changed Files** ([how](howto-changed-files.md)). A few comments at a time is no work at all.

## Next

Your comments are worth reading now. Put them where people can: [Build and publish a help site](tutorial-help-site.md).
