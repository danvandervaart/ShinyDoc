# Third-party notices

ShinyDoc's own code and artwork are under the MIT licence that comes with it. This file lists every third-party
component ShinyDoc ships, fetches or is built with, its licence and what it is used for. Each component stays under its
own licence. The licences were read from the packages at the versions named here. The package for VS Code brings a list of its own,
`vscode\THIRD-PARTY-NOTICES.md`, with everything that is in it.

## In the extension

These files are inside `ShinyDoc.vsix`, unmodified. `CopilotBridge\` is ShinyDoc's helper for GitHub Copilot and `Cli\`
is the command line, `shinydoc.exe`; both run outside Visual Studio.

| Component | Version | Files | Licence | Used for |
|---|---|---|---|---|
| [HtmlAgilityPack](https://github.com/zzzprojects/html-agility-pack) | 1.13.1 | `HtmlAgilityPack.dll` | [MIT](#mit-licence) | The review of a built help site |
| [Microsoft Edge WebView2 SDK](https://www.nuget.org/packages/Microsoft.Web.WebView2) | 1.0.3967.48 | `Microsoft.Web.WebView2.WinForms.dll` | [Microsoft's WebView2 licence](#microsoft-edge-webview2-sdk) | Previews and the topic editor. Visual Studio supplies the other WebView2 assemblies; the WebView2 runtime is part of Windows |
| [WeCantSpell.Hunspell](https://github.com/aarondandy/WeCantSpell.Hunspell) | 7.0.1 | `WeCantSpell.Hunspell.dll` | [MPL](#wecantspellhunspell) (chosen from MPL, GPL and LGPL) | The spelling engine |
| Hunspell dictionary `en_US` ([SCOWL](http://wordlist.sourceforge.net), from the [LibreOffice dictionaries](https://github.com/LibreOffice/dictionaries)) | 2020.12.07 | Embedded in `ShinyDoc.Spelling.dll` with its notices | [SCOWL, Ispell BSD and WordNet notices](#hunspell-dictionary-for-english) | Spelling |
| [GitHub Copilot SDK](https://www.nuget.org/packages/GitHub.Copilot.SDK) | 1.0.34 | `CopilotBridge\GitHub.Copilot.SDK.dll` | [MIT](#mit-licence) | GitHub Copilot |
| [Microsoft.Extensions.AI.Abstractions](https://github.com/dotnet/extensions) | 10.11.0 | `CopilotBridge\Microsoft.Extensions.AI.Abstractions.dll` | [MIT](#mit-licence) | Needed by the Copilot SDK |
| [Microsoft.Extensions.Logging.Abstractions and DependencyInjection.Abstractions](https://github.com/dotnet/runtime) | 10.0.14 | `CopilotBridge\Microsoft.Extensions.Logging.Abstractions.dll`, `CopilotBridge\Microsoft.Extensions.DependencyInjection.Abstractions.dll` | [MIT](#mit-licence) | Needed by the Copilot SDK |
| [Roslyn](https://github.com/dotnet/roslyn) (`Microsoft.CodeAnalysis.Common`, `.CSharp`, `.VisualBasic`) | 5.13.0 | `Cli\Microsoft.CodeAnalysis.dll`, `Cli\Microsoft.CodeAnalysis.CSharp.dll`, `Cli\Microsoft.CodeAnalysis.VisualBasic.dll` | [MIT](#mit-licence) | ShinyDoc's own site builder reads your assemblies with it |
| [.NET](https://github.com/dotnet/runtime) program host (`Microsoft.NETCore.App.Host.win-x64`) | 10.0.16 | The code that starts `Cli\shinydoc.exe` and `CopilotBridge\ShinyDoc.CopilotBridge.exe`; it carries their names and is otherwise unchanged | [MIT](#mit-licence) | Both run on the .NET of your computer, which ShinyDoc does not ship |

## Fetched when you use them

ShinyDoc does not ship these. They come from their publishers, under their own terms.

| Component | Version | Licence | When |
|---|---|---|---|
| [Sandcastle Help File Builder](https://github.com/EWSoftware/SHFB) (`EWSoftware.SHFB`, with the reflection data `EWSoftware.SHFB.NET` or `EWSoftware.SHFB.NETFramework`) | 2026.3.29.0 | MS-PL | The first build of a help site with Sandcastle restores it from nuget.org, or from the package source you set |
| [DocFX](https://github.com/dotnet/docfx) (`docfx`) | 2.82.0 | MIT | The first build of a help site with DocFX fetches it from nuget.org, or from the package source you set. A site built with it holds DocFX's style sheet and icon font |
| GitHub Copilot runtime | The version the Copilot SDK names | GitHub's terms | The first use of GitHub Copilot fetches it, after asking you |

Claude Code and the GitHub Copilot sign-in are your own; ShinyDoc starts them and ships neither.

## Used to build and test

Nothing of these is in the extension, except Roslyn for `shinydoc.exe` (above). In Visual Studio, ShinyDoc uses the copies of Roslyn and System.Text.Json that
Visual Studio itself supplies.

| Component | Version | Licence | Used for |
|---|---|---|---|
| [Roslyn](https://github.com/dotnet/roslyn) (`Microsoft.CodeAnalysis.*`, `Microsoft.VisualStudio.LanguageServices`) | 4.14.0 to compile against, 5.13.0 for ShinyDoc's site builder, the tests and the stand-alone workspace | MIT | Code model, AI context, compiled examples |
| `System.Text.Json`, `System.Reflection.Metadata` | 10.0.0, 10.0.14 and 10.0.16; 9.0.0 and 10.0.14 | MIT | Compiling and testing |
| `Microsoft.VisualStudio.SDK`, `Microsoft.VSSDK.BuildTools` | 18.13.1091 | Microsoft Software License Terms | Compiling and packing the extension |
| `EWSoftware.Sandcastle.Core` | 2025.12.18 | MS-PL | ShinyDoc's plug-ins for the Sandcastle Help File Builder are compiled against it |
| [marked](https://github.com/markedjs/marked) (`tools/docs/marked.min.js`) | 15.0.12 | [MIT](#mit-licence) | Making the HTML pages of the documentation |
| `xunit.v3`, `xunit.runner.visualstudio` | 3.2.2, 3.1.5 | Apache-2.0 | Tests |
| `Microsoft.NET.Test.Sdk` | 18.5.1 | MIT | Tests |
| [MoreLINQ](https://github.com/morelinq/MoreLINQ) v3.3.2: `Pairwise.cs`, `Pad.cs`, `SequenceException.cs` | commit b8021734 | Apache-2.0 | Test corpus: `tests/Corpus/CSharp/MoreLinq/`, with `LICENSE-MoreLINQ.txt` beside them |
| [dotnet/samples](https://github.com/dotnet/samples): `Game.vb` | commit 0548526c | MIT | Test corpus: `tests/Corpus/VisualBasic/`, with `LICENSE-dotnet-samples-code.txt` beside it |

The corpus files are unchanged copies of the files in those commits.

## Licence texts

### MIT licence

The MIT licence applies to these components, each with its own copyright notice:

- HtmlAgilityPack: Copyright © ZZZ Projects Inc.
- GitHub Copilot SDK: Copyright (c) Microsoft Corporation. All rights reserved.
- Roslyn: © Microsoft Corporation. All rights reserved. Copyright (c) .NET Foundation and Contributors. Its notices for code
  from other projects are in [THIRD-PARTY-NOTICES.txt](https://github.com/dotnet/roslyn/blob/main/THIRD-PARTY-NOTICES.txt).
- The Microsoft.Extensions libraries and the .NET program host: © Microsoft Corporation. All rights reserved.
  Copyright (c) .NET Foundation and Contributors. The .NET libraries include code from other projects; their notices are
  in [THIRD-PARTY-NOTICES.TXT](https://github.com/dotnet/runtime/blob/main/THIRD-PARTY-NOTICES.TXT) of .NET.
- marked: Copyright (c) 2018+, MarkedJS (https://github.com/markedjs/). Copyright (c) 2011-2018, Christopher Jeffrey
  (https://github.com/chjj/). The minified file keeps its own licence banner.

```
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

### Microsoft Edge WebView2 SDK

The package's `LICENSE.txt`, verbatim. Its `NOTICE.txt` names Antlr3.Runtime and StringTemplate4 (BSD 3-Clause):
they belong to a build tool in the package (`wv2winrt`), which ShinyDoc neither uses nor ships.

```
Copyright (C) Microsoft Corporation. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are
met:

   * Redistributions of source code must retain the above copyright
notice, this list of conditions and the following disclaimer.
   * Redistributions in binary form must reproduce the above
copyright notice, this list of conditions and the following disclaimer
in the documentation and/or other materials provided with the
distribution.
   * The name of Microsoft Corporation, or the names of its contributors
may not be used to endorse or promote products derived from this
software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
"AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

### WeCantSpell.Hunspell

WeCantSpell.Hunspell 7.0.1, https://github.com/aarondandy/WeCantSpell.Hunspell (source: commit
ab5709d95b2d23541984d22baa0ab2d1e783582f). ShinyDoc ships the assembly unmodified and uses it under the Mozilla Public
License; MPL 1.1 section 6.2 allows any later version, and ShinyDoc uses the MPL 2.0 (https://mozilla.org/MPL/2.0/).
The source of the assembly is available at the address above. The package's `license.txt`, verbatim:

```
Note that this license is inherited from the original Hunspell project
as this is derived from that work. Original license:

Version: MPL 1.1/GPL 2.0/LGPL 2.1

The contents of this file are subject to the Mozilla Public License Version
1.1 (the "License"); you may not use this file except in compliance with
the License. You may obtain a copy of the License at
http://www.mozilla.org/MPL/

Software distributed under the License is distributed on an "AS IS" basis,
WITHOUT WARRANTY OF ANY KIND, either express or implied. See the License
for the specific language governing rights and limitations under the
License.

The Original Code is Hunspell, based on MySpell.

The Initial Developers of the Original Code are
Kevin Hendricks (MySpell) and Németh László (Hunspell).
Portions created by the Initial Developers are Copyright (C) 2002-2005
the Initial Developers. All Rights Reserved.

Contributor(s):
David Einstein 
Davide Prina
Giuseppe Modugno 
Gianluca Turconi
Simon Brouwer
Noll János
Bíró Árpád
Goldman Eleonóra
Sarlós Tamás
Bencsáth Boldizsár
Halácsy Péter
Dvornik László
Gefferth András
Nagy Viktor
Varga Dániel
Chris Halls
Rene Engelhard
Bram Moolenaar
Dafydd Jones
Harri Pitkänen

Alternatively, the contents of this file may be used under the terms of
either the GNU General Public License Version 2 or later (the "GPL"), or
the GNU Lesser General Public License Version 2.1 or later (the "LGPL"),
in which case the provisions of the GPL or the LGPL are applicable instead
of those above. If you wish to allow use of your version of this file only
under the terms of either the GPL or the LGPL, and not to allow others to
use your version of this file under the terms of the MPL, indicate your
decision by deleting the provisions above and replace them with the notice
and other provisions required by the GPL or the LGPL. If you do not delete
the provisions above, a recipient may use your version of this file under
the terms of any one of the MPL, the GPL or the LGPL.
```

### Hunspell dictionary for English

The shipped `en_US.aff` and `en_US.dic` come unmodified from the LibreOffice dictionaries repository (folder `en/`,
commit 79195b017e6d70151337856c59e7d13d311d6630), built from SCOWL 2020.12.07 by Kevin Atkinson. Their complete
notices, the upstream `README_en_US.txt` and `WordNet_license.txt` verbatim, ship with them as `en_US.licence.txt`
(`src/ShinyDoc.Spelling/Resources/`), embedded in the same assembly. The notices they require, from those files:

```
The collective work is Copyright 2000-2018 by Kevin Atkinson as well
as any of the copyrights mentioned below:

  Copyright 2000-2018 by Kevin Atkinson

  Permission to use, copy, modify, distribute and sell these word
  lists, the associated scripts, the output created from the scripts,
  and its documentation for any purpose is hereby granted without fee,
  provided that the above copyright notice appears in all copies and
  that both that copyright notice and this permission notice appear in
  supporting documentation. Kevin Atkinson makes no representations
  about the suitability of this array for any purpose. It is provided
  "as is" without express or implied warranty.

The VarCon package was used to create the American, British, Canadian,
and Australian word list.  It is under the following copyright:

  Copyright 2000-2016 by Kevin Atkinson

  Permission to use, copy, modify, distribute and sell this array, the
  associated software, and its documentation for any purpose is hereby
  granted without fee, provided that the above copyright notice appears
  in all copies and that both that copyright notice and this permission
  notice appear in supporting documentation. Kevin Atkinson makes no
  representations about the suitability of this array for any
  purpose. It is provided "as is" without express or implied warranty.

  Copyright 2016 by Benjamin Titze

  Permission to use, copy, modify, distribute and sell this array, the
  associated software, and its documentation for any purpose is hereby
  granted without fee, provided that the above copyright notice appears
  in all copies and that both that copyright notice and this permission
  notice appear in supporting documentation. Benjamin Titze makes no
  representations about the suitability of this array for any
  purpose. It is provided "as is" without express or implied warranty.

  Since the original words lists come from the Ispell distribution:

  Copyright 1993, Geoff Kuenning, Granada Hills, CA
  All rights reserved.

  Redistribution and use in source and binary forms, with or without
  modification, are permitted provided that the following conditions
  are met:

  1. Redistributions of source code must retain the above copyright
     notice, this list of conditions and the following disclaimer.
  2. Redistributions in binary form must reproduce the above copyright
     notice, this list of conditions and the following disclaimer in the
     documentation and/or other materials provided with the distribution.
  3. All modifications to the source code must be clearly marked as
     such.  Binary redistributions based on modified source code
     must be clearly marked as modified versions in the documentation
     and/or other materials provided with the distribution.
  (clause 4 removed with permission from Geoff Kuenning)
  5. The name of Geoff Kuenning may not be used to endorse or promote
     products derived from this software without specific prior
     written permission.

  THIS SOFTWARE IS PROVIDED BY GEOFF KUENNING AND CONTRIBUTORS ``AS IS'' AND
  ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
  IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
  ARE DISCLAIMED.  IN NO EVENT SHALL GEOFF KUENNING OR CONTRIBUTORS BE LIABLE
  FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
  DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS
  OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
  HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT
  LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY
  OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
  SUCH DAMAGE.
```

```
WordNet Release 2.1

This software and database is being provided to you, the LICENSEE, by  
Princeton University under the following license.  By obtaining, using  
and/or copying this software and database, you agree that you have  
read, understood, and will comply with these terms and conditions.:  
  
Permission to use, copy, modify and distribute this software and  
database and its documentation for any purpose and without fee or  
royalty is hereby granted, provided that you agree to comply with  
the following copyright notice and statements, including the disclaimer,  
and that the same appear on ALL copies of the software, database and  
documentation, including modifications that you make for internal  
use or for distribution.  
  
WordNet 2.1 Copyright 2005 by Princeton University.  All rights reserved.  
  
THIS SOFTWARE AND DATABASE IS PROVIDED "AS IS" AND PRINCETON  
UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES, EXPRESS OR  
IMPLIED.  BY WAY OF EXAMPLE, BUT NOT LIMITATION, PRINCETON  
UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES OF MERCHANT-  
ABILITY OR FITNESS FOR ANY PARTICULAR PURPOSE OR THAT THE USE  
OF THE LICENSED SOFTWARE, DATABASE OR DOCUMENTATION WILL NOT  
INFRINGE ANY THIRD PARTY PATENTS, COPYRIGHTS, TRADEMARKS OR  
OTHER RIGHTS.  
  
The name of Princeton University or Princeton may not be used in  
advertising or publicity pertaining to distribution of the software  
and/or database.  Title to copyright in this software, database and  
any associated documentation shall at all times remain with  
Princeton University and LICENSEE agrees to preserve same.  
```
