# Use ShinyDoc from the command line

`shinydoc.exe` builds, checks and publishes your help sites outside Visual Studio, for example on a build server. It
uses the same site profiles as the Help site editor (`.shinydoc\sites\`), so a site you set up in Visual Studio builds the
same way from a script. It needs no Visual Studio window, and it runs on Windows, [Linux and macOS](#on-linux-and-macos).

![The Build tab of the Build Help Site window](images/helpsite-build.png "What the command line builds: the profile's output, formats and projects")

## What it needs

- **On a computer with Visual Studio 2026:** nothing more. `shinydoc.exe` runs on .NET 10 or later, which every .NET workload of
  Visual Studio 2026 installs.
- **On a build server:** the [.NET SDK](https://dotnet.microsoft.com/download), version 10 or later. It is enough for sites built with
  ShinyDoc's own builder or with DocFX.
- **Visual Studio 2026 or its Build Tools** as well when the site is built with Sandcastle, or when a project in it can only be built
  by Visual Studio's MSBuild, such as an ASP.NET Web Forms application.

The projects you document can be for any .NET, also for .NET Framework. With ShinyDoc's own builder nothing is downloaded for the
site; Sandcastle and DocFX are downloaded on the first build with them.

## Find the program

`shinydoc.exe` comes with the extension, in the `Cli` subfolder of ShinyDoc's extension folder. Visual Studio chooses
that folder's name when it installs the extension; this PowerShell line finds it:

```powershell
$shinydoc = Get-ChildItem "$env:LOCALAPPDATA\Microsoft\VisualStudio" -Recurse -Filter shinydoc.exe | Select-Object -First 1 -ExpandProperty FullName
```

A newer ShinyDoc replaces that folder, so look the path up again after an update, or copy the `Cli` folder somewhere
of your own. For a build server without ShinyDoc, copy it there. Always copy the whole folder: `shinydoc.exe` needs the files
beside it.

On a computer with an Arm64 processor, start `shinydoc.dll` in the same folder instead, for example
`dotnet <folder>\shinydoc.dll list-sites`. ShinyDoc for VS Code has the same files in its folder `server`.

## Build and publish a site

```
shinydoc list-sites --solution Pelican.Shipping.sln
shinydoc build-site --solution Pelican.Shipping.sln --profile "Public API"
shinydoc check-site --solution Pelican.Shipping.sln --profile "Public API"
shinydoc publish-site --solution Pelican.Shipping.sln --profile "Public API"
```

Without `--solution`, the only `.sln` or `.slnx` in the current folder is used; without `--profile`, the first profile. A solution
without a saved help site gets one with the standard settings, built with ShinyDoc's own builder.

## The commands

| Command | What it does |
|---|---|
| `list-sites` | Lists the solution's site profiles, with the output folder and the builder of each |
| `build-site` | Builds a site profile. `--builder shinydoc\|sandcastle\|docfx` builds with [another builder](solution-settings.md#site-builder) than the profile names, this time only; `--configuration`, `--platform`, `--output` and `--msbuild` override the profile; `--build-projects never\|stale\|always` decides whether projects are built first (with `never`, ShinyDoc makes no [documentation file](troubleshooting.md#help-sites) for them either); `--no-publish` builds but leaves the output folder as it is; `--generate-only` writes only what the builder reads, and builds nothing; `--detailed` shows more of the build |
| `check-site` | Checks the links of a built site (the profile's output folder, or `--site <folder>`): every link into the site must name a file that exists |
| `publish-site` | Copies the last built site to the profile's publish location, or to `--to <folder>` |
| `import-site` | Imports a GhostDoc help configuration into a site profile of the same name, with its content. Without `--replace`, it shows the plan and changes nothing |

## Exit codes

| Code | Meaning |
|---|---|
| 0 | Success |
| 1 | The build failed (or MSBuild's own exit code), or `check-site` found a broken link |
| 2 | Wrong arguments |
| 3 | Nothing to build or publish: a wrong site, a project that is not built, a folder that is not for a site, a site that is being built already, or a program the build needs is not on the computer |

## On Linux and macOS

The folder is the same for every system. Start `shinydoc.dll` in it with `dotnet`; the commands and options are those above:

```sh
dotnet tools/shinydoc/shinydoc.dll build-site --solution Pelican.Shipping.sln --profile "Public API"
```

The [.NET SDK](https://dotnet.microsoft.com/download), version 10 or later, is all it needs. The site is made to be the same as
the one built on Windows. These things are different:

- **The builder.** ShinyDoc's own and DocFX run everywhere, Sandcastle on Windows only. For a site that is set to Sandcastle, add
  `--builder shinydoc`: that builds it with ShinyDoc's own builder and changes nothing in the site's file.
- **The projects.** The .NET SDK builds the projects made for it, also those for .NET Framework and for Windows Forms or WPF. A project
  of the old style, such as an ASP.NET Web Forms application, needs Windows: build the site there, or leave that project out of it.
- **Upper and lower case.** On Linux `Logo.png` and `logo.png` are two files. Write the names in a site as the files are called. The build
  finds a file with other capitals too, and warns about it, because other programs on Linux would not.
- **Your own commands**, before and after the build, run in `/bin/sh`; on Windows they run in `cmd.exe`. A script that both can start,
  such as `python tools/version.py`, serves every system.
- **Letters.** A small Linux image can lack ICU, .NET's tables of letters. The site is built, but its search then finds a word with an
  accent only when it is typed with the accent. The build warns about it and names the package to install.

Paths in a site's file may have `/` or `\`, whatever system reads them.

## Build a site on GitHub or Azure

Copy the `Cli` folder of the extension into your repository, here to `tools/shinydoc`. Then a build server needs nothing but the .NET SDK. Both
examples build the site on Linux, check its links and keep it with the build. They stop at the first command that fails.

GitHub Actions, for example in `.github/workflows/help-site.yml`:

```yaml
name: Help site
on:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  site:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-dotnet@v6
        with:
          dotnet-version: 10.0.x
      - name: Build the help site
        run: |
          shinydoc="dotnet tools/shinydoc/shinydoc.dll"
          $shinydoc build-site --solution Pelican.Shipping.sln --profile "Public API" --output "$RUNNER_TEMP/site"
          $shinydoc check-site --solution Pelican.Shipping.sln --site "$RUNNER_TEMP/site"
      - uses: actions/upload-artifact@v7
        with:
          name: help-site
          path: ${{ runner.temp }}/site
```

Azure Pipelines, for example in `azure-pipelines.yml`:

```yaml
trigger:
  - main

pool:
  vmImage: ubuntu-latest

steps:
  - task: UseDotNet@2
    inputs:
      version: 10.0.x
  - script: |
      set -e
      shinydoc="dotnet tools/shinydoc/shinydoc.dll"
      $shinydoc build-site --solution Pelican.Shipping.sln --profile "Public API" --output "$(Agent.TempDirectory)/site"
      $shinydoc check-site --solution Pelican.Shipping.sln --site "$(Agent.TempDirectory)/site"
    displayName: Build the help site
  - publish: $(Agent.TempDirectory)/site
    artifact: help-site
```

To put the site where your readers find it, add `publish-site --to <folder>`, or a step of your web host after these.

Run `shinydoc` without arguments to see every option.
