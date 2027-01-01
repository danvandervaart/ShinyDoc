# Publish your help site

**Publish** copies the last built site to where your readers find it: a folder, a file share or a local IIS folder.
The site works opened from disk and from any web server.

> **In VS Code:** **Build Help Site** is behind the **ShinyDoc icon in the left bar**.

![The site published](images/helpsite-overview-published.png "Publish copies the last built site to the publish location")

## Set the publish location (once)

1. Choose **Extensions ▸ Shiny Doc ▸ Build Help Site** and open the **Build** tab.
2. Fill in **Publish to**, for example `\\docserver\docs\pelican` or
   `C:\inetpub\wwwroot\pelican-docs`.
3. If you want old pages removed, tick **Delete the old pages there first**: ShinyDoc then deletes the pages it published
   there last time, and the pages of a Sandcastle site that was there before. Your own files always stay.
4. Choose **Save** at the top right of the window.

## Publish

1. [Build](howto-build-site.md) the site.
2. In **Build**, choose **Publish**. **Cancel** stops between files; what was copied stays.
3. The card says how many files went where, or why it stopped.

**Publish** shows once **Publish to** is filled in, and works once that is saved.

## From a build server

[Let GitHub or Azure build your site](howto-build-server.md) sets up a build after every push, and shows how to
[put that site on the web](howto-build-server.md#put-the-site-on-the-web).

## From the command line

In a script of your own, publish after the build:

```
shinydoc build-site --solution Pelican.Shipping.sln --profile "Public API"
shinydoc publish-site --solution Pelican.Shipping.sln --profile "Public API"
```

`--to <folder>` publishes somewhere else than the profile says. See [the command line](howto-command-line.md).

## Good to know

- A failed or cancelled build never replaces what was published.
- Is a page there open in another program, or is the disk full? Then nothing is copied, and the message names the file or the disk.
- Is there another site, or a file of yours with the name of a page? Then nothing is copied either, and the message names it.
- The address of a page comes from the name of the type or member. It stays the same from build to build, also when you choose another
  builder, so links and bookmarks keep working.
- The publish location belongs to the site profile, so it is shared with your team through `.shinydoc\sites\`.
