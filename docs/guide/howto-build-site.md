# Build a help site

Turn your XML comments and the pages you write yourself into a help website. ShinyDoc builds it by itself, on
.NET 10 or later, which every .NET workload of Visual Studio 2026 installs. For compiled help or another look, choose
[another builder](solution-settings.md#site-builder).

> **In VS Code:** **Build Help Site** is behind the **ShinyDoc icon in the left bar**. On Linux and macOS, use
> ShinyDoc's own builder or DocFX: Sandcastle needs Windows.

![The Build tab](images/helpsite-build.png "The last build, the problems on the site, Publish, and where the site goes")

## Create the site

1. Choose **Extensions ▸ Shiny Doc ▸ Build Help Site**.
2. A solution without a site says *This solution has no help site yet*: choose **Add a help site**, type a name, for example
   *Public API*, and press **Enter**. The site is saved in `.shinydoc\sites\` beside the solution; commit it to share it.
3. Go through the tabs:
   - **What to include:** the projects (test projects are left out) and what the site shows, to begin with your public code
     ([Choose what is published](howto-choose-published.md));
   - **Pages:** the pages you write yourself and the table of contents (a new site can start with the API reference alone);
   - **Build:** the **Output folder** and the formats (**Website** and **IntelliSense files**).
4. Choose **Title, logo and colours...** for the look of the site ([Solution Settings](solution-settings.md)). On its page **Site builder**,
   choose the box of what builds the site, and a page style in it; **ShinyDoc** is right for most solutions ([which one?](solution-settings.md#site-builder)).
5. Choose **Save** at the top right, or **Discard changes** to go back to what was saved.

## Build

1. Choose **Build** at the top right of the window. Changes you have not saved yet are saved first. No menu starts a
   build: nothing is built until you choose **Build**.
2. A bar over every tab shows the step, how far the build is and how long it has been running. The **Log** tab shows the
   build's lines as they come. **Cancel build** stops it, until the finished pages are copied into the output folder.
3. When it is done, the status card in **Build** shows the result, the pages and the warnings. **Open site** opens it
   in your browser; **Open output folder** shows the files.

Only a successful build is published to the output folder: a failed or cancelled build leaves the site there as it was.
To see why a build failed, open **Log** and set **Show** to **Only warnings and errors**.

## Check the result

Under the result in **Build**, **Problems on the site** lists broken links, missing images, hidden drafts and build warnings.
The button beside a problem opens the topic it is in, or the log with every page and link. No list means no problems. [Health](hub-health.md), under **Help site**,
lists more, such as thin pages and namespaces without a summary.

**Check external links** contacts the websites your pages link to. To do that after every build, tick **Check external links**
beside **After a build**.

## What your readers get

A website with a page for every type and member, your own pages, and a menu of all of them. Built with ShinyDoc or DocFX, it also
has:

- **No server needed:** the site works opened from disk, too.
- **Search** (**Ctrl+K**) finds types and your own pages first. `Cart.Add` finds the member **Add** of **Cart**, a typing error is
  forgiven, and a whole question works too, such as *how do I add a customs form*.
- **Light or dark**, as the reader's computer is set. A button at the top changes it.
- **Phones and paper:** the menu folds away on a narrow screen, and a printed page leaves it out.

## Add a page

In **Pages**, choose **New page**, then **Blank Markdown page** or **Draft with AI...**. For a draft you
describe what the page is for and approve an outline; the draft is then written, with its links checked and its samples
compiled. A new page is hidden until you tick **Published**.

![Drafting a page](images/helpsite-content-draft.png "The outline comes first")

## Next

- [Publish the site](howto-publish-site.md) to a folder, a file share or IIS.
- [Let GitHub or Azure build it](howto-build-server.md) after every push, or use [the command line](howto-command-line.md).
- Several sites for one solution (a public reference and an internal handbook): choose **Add another help site to this
  solution** in **Solution Settings**, on the first page ([more](help-site.md#more-than-one-site)).
