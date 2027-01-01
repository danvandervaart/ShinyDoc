# Tutorial 3: Build and publish a help site

*Can't stop the signal.* You turn your comments into a website, give it your logo and colours, add a page of your own and put it
where your readers are.

**You need** a solution with some comments, and .NET 10 or later. Every .NET workload of Visual Studio 2026 installs that.

## 1. Add the site

1. Choose **Extensions ▸ Shiny Doc ▸ Build Help Site**.
2. Choose **Add a help site**, type a name such as *Public API*, and press **Enter**.

## 2. Choose what is in it

On **What to include**, tick the projects your readers use. Test projects are left out already. A new site shows public code only;
below the projects you can add to that, or leave out a single type
([more](howto-choose-published.md)).

![What to include](images/helpsite-api.png "Projects, and what the site shows of them")

## 3. Build it, before you polish it

Choose **Build** at the top right. A bar shows how far it is. When it is done, choose **Open site**.

![The Build tab](images/helpsite-build.png "The result, and the problems on the site")

There it is: a page for every type and member, a menu, and a search that forgives typing errors. It works opened from disk, so you
can look at it without a web server.

## 4. Give it your colours

1. Choose **Title, logo and colours...**. That opens **Solution Settings**.
2. On **Title, header and footer**, type a title, for example *Pelican Parcel SDK*.
3. On **Logo and colours**, type your website's address under **Match your website** and choose **Use its colours and logo**. The
   sample page shows the result.
4. On **Site builder**, look at the pictures under **Page style** and click the one you like. **Shiny Doc** suits a guide and an API
   on one site.
5. Choose **Save**.

![Page styles](images/solution-builder-portal.png "Every page style, with a picture of a real site")

## 5. Write a page of your own

An API reference says what each part does. A page of your own says where to begin.

1. Back in **Build Help Site**, open **Pages**.
2. Choose **New page ▸ Blank Markdown page** and call it *Ship your first parcel*. Or choose **Draft with AI...**, say what the page
   is for, and approve the outline.
3. Write a few lines, with an example:

   ````markdown
   Ask for a rate, then book the parcel.

   ```csharp
   var rate = new RateCalculator().CalculateRate(2.5m, isExpress: true);
   ```
   ````

4. Tick **Published**, and move the page to the top with **Alt+Up**.
5. Choose **Build** again, then **Open site**.

![The Pages tab](images/helpsite-content.png "Your pages and the table of contents")

## 6. Check it

Under the result, **Problems on the site** lists broken links and missing images. The button beside each opens the page it is on. No
list means no problems.

## 7. Publish it

The site is a folder of plain files, so anything that can serve files can serve it.

**To a folder, a file share or IIS:** on **Build**, fill in **Publish to**, for example `\\docserver\docs\pelican`. Choose **Save**, then
**Publish** ([more](howto-publish-site.md)).

**To GitHub Pages:**

1. Set **Output folder** to a folder `docs` at the top of your repository that holds nothing else, choose **Save**, and build.
2. Add an empty file named `.nojekyll` to it, so that GitHub serves the files as they are. Later builds leave it there.
3. Commit and push.
4. On GitHub, open **Settings ▸ Pages**, choose **Deploy from a branch**, your branch and the folder `/docs`, and save.

**From a build server:** one command builds the same site on Windows, Linux or macOS:

```
shinydoc build-site --solution Pelican.Shipping.sln --profile "Public API"
```

[The command line](howto-command-line.md) says where to find the program and what it needs.

## Next

- Commit `.shinydoc\sites\`, and your team can build the site too.
- Compiled help, or DocFX's look? [Choose another builder](compatibility.md).
- The website of this guide is made this way, by ShinyDoc.
