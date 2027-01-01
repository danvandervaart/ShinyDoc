# Let GitHub or Azure build your site

A build server builds your help site after every push, so the site always matches your code and nobody has to press
**Build**. One button adds what it needs to your repository.

> **In VS Code:** **Build Help Site** is behind the **ShinyDoc icon in the left bar**. The button and the steps are the same.

![The card Build server](images/helpsite-build-server.png "What goes into your repository shows before anything is added")

**For example:** you add a method, write its comment and push. A few minutes later GitHub has a new site with the page of that
method, and has checked every link in it.

## What you need

- A solution in a **Git repository** that you push to **GitHub** or **Azure DevOps**.
- A help site that [builds on your own computer](howto-build-site.md). Press **Build** once first: what goes wrong here goes wrong there too.

## Steps

1. Choose **Extensions ▸ Shiny Doc ▸ Build Help Site** and open the **Build** tab.
2. In the card **Build server**, choose **Set up a build server**.
3. Under **Where is your code?**, the right box is ticked already when your repository has an address on GitHub or Azure. Otherwise
   tick **GitHub Actions** or **Azure Pipelines**.
4. Look at the list under **This goes into your repository**, and choose **Add these files**. Nothing is added before that.
5. Commit the new files together with the folder `.shinydoc`, and push. ShinyDoc never commits or pushes for you.

![The files are added](images/helpsite-build-server-added.png "The card says what to do next")

On GitHub that is all: the push starts the first build. Azure needs one more step, once.

### Azure: make the pipeline, once

1. In Azure DevOps, open **Pipelines** and choose **New pipeline** (**Create Pipeline** when it is your first).
2. Choose where your code is, and your repository.
3. Choose **Existing Azure Pipelines YAML file**, and the file `/azure-pipelines-help-site.yml`.
4. Choose **Run**. From now on every push starts it.

## Find the site

The build server keeps each site with the build that made it.

- **GitHub:** open **Actions**, then the newest run of **Help site** (with your site's name behind it, if it has another). At the bottom, under **Artifacts**, is **help-site**.
- **Azure:** open **Pipelines**, then the newest run. Under **Related**, the published artifact holds **help-site**.

Download it, unpack it and open `index.html`. To start a build without a push, choose **Run workflow** on GitHub or **Run pipeline** in
Azure.

A red build means that the site could not be built or that a link in it is broken. Open the step **Build the help site** to read which.

## Put the site on the web

The button does not publish anything: where your readers find the site is your choice. To publish it after every build, add a step to the end
of the file. The file is yours, and ShinyDoc does not change it again.

**To GitHub Pages**, in `.github/workflows/help-site.yml`:

1. On GitHub, open **Settings ▸ Pages**, and choose **GitHub Actions** as the **Source**. A Pages site can be read by everybody, also when the
   repository is private, unless your GitHub plan can limit that.
2. Put these lines at the end of the file, with the spaces they have here.

```yaml
      - uses: actions/upload-pages-artifact@v5
        with:
          path: ${{ runner.temp }}/site
  publish:
    needs: site
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment: github-pages
    steps:
      - uses: actions/deploy-pages@v5
```

**To a folder that the build server can reach**, such as on a build server of your own: copy the site there. In the GitHub file, add this line
under the two that start with `dotnet`; in the Azure file, write `$(Agent.TempDirectory)` in place of `$RUNNER_TEMP`:

```sh
cp -r "$RUNNER_TEMP/site/." '/srv/docs/pelican'
```

## What is added

| In your repository | What it is |
|---|---|
| `tools/shinydoc/` | ShinyDoc's [command line](howto-command-line.md), about 18 MB. The build server needs no ShinyDoc of its own, only the .NET SDK, which the file below gets. |
| `.github/workflows/help-site.yml` | What GitHub Actions does: build the site, check its links, keep it. |
| `azure-pipelines-help-site.yml` | The same for Azure Pipelines. |
| `.shinydoc/sites/` | The settings of your site, when they were not saved yet. |

- **Your own files are never overwritten.** If there is a `help-site.yml` of yours, ShinyDoc's file is called `help-site-2.yml`.
- **Several help sites:** choose the site at the top of the window and set it up the same way. Each gets a file of its own, and they
  share `tools/shinydoc/`.
- **The branch** is the main branch of your repository. Another one? Change it in the file, behind `branches` or `include`.

## After an update of ShinyDoc

The card says so when the ShinyDoc in your repository is older than yours. Choose **Update it**, then commit and push the folder
`tools/shinydoc`. Your build server then builds the same site as you do.

Is the one in the repository newer, because a teammate updated it? Then the card asks you to update ShinyDoc on your computer.

## Linux or Windows?

The build server uses **Linux** when it can, because that starts sooner and costs less. It uses **Windows** when your site needs it, and the file says why:

- the site is built with **Sandcastle**, which runs on Windows only;
- the site has **commands of its own** before or after the build, written for Windows;
- a project is of the **old style**, such as ASP.NET Web Forms, which only Visual Studio's MSBuild builds.

Did you change one of these later? Delete the `.yml` file and set it up again.

> **Good to know:** we tried it on GitHub, where the sites built on Linux were the same as those built on Windows. Does a build of yours fail
> on Linux only? Write `windows-latest` in place of `ubuntu-latest` in the file, commit and push.

## If it does not work

| What you see | What to do |
|---|---|
| *This solution is not in a Git repository yet* | Create the repository and push it to GitHub or Azure. Then choose **Set up a build server** again. |
| Nothing happens after a push | Were the new files in that push? Did you push to the branch in the file? In Azure, is [the pipeline made](#azure-make-the-pipeline-once)? |
| *... tools/shinydoc/shinydoc.dll does not exist* | The folder `tools/shinydoc` is not in the repository. Commit all of it, the `.dll` files too. |
| *Site profile ... not found* | Commit the folder `.shinydoc` and push. |
| A package cannot be found | Your projects use a package source that asks for a password. Give the build server that password, as for your other builds. |
| *broken links* | The log names each page and link. They are also under **Problems on the site** in the **Build** tab. |
