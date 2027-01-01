# Solution Settings

In **Solution Settings** you set how this solution's docs look and read: your help site, the templates and the comments. It is
kept with your code, so the whole team gets it.

> **In VS Code:** **Solution Settings...** is behind the **ShinyDoc icon in the left bar**.

![Solution Settings in VS Code](images/vscode-site-builder.png "Builder and page style, in VS Code")

**For example:** type *Pelican Parcel* in **Title**, choose **Save** and build your help site. The name now stands in the bar
at the top of every page.

Open it from **Extensions ▸ Shiny Doc ▸ Solution Settings...**, or right-click the solution and choose **ShinyDoc
Settings...**. The solution must be open.

![Solution Settings](images/solution-title.png "Seven pages on the left, one Save for all of them")

| Page | What you set there |
|---|---|
| [Site builder](#site-builder) | What builds your help site, and its page style |
| [Title, header and footer](#title-header-and-footer) | Its texts |
| [Logo and colours](#logo-and-colours) | Its look, with a sample page |
| [CSS and JavaScript](#css-and-javascript) | Your own, for every page |
| [Templates](#templates) | What **Document This** writes when you don't use AI |
| [Comments](#comments) | How your comments read, words, spelling, and what needs a comment |
| [Tags](#tags) | The tags that mark code, such as `<internal/>`, so a help site can leave it out |

What is only yours, such as your AI, the theme and how the editor behaves, is in [Settings](settings.md).

## Save and Discard

Change what you like, on any page. Nothing is kept until you choose **Save** (or press **Ctrl+S**).

- **Save** keeps everything you changed, on all pages.
- **Discard changes** puts it all back. Changed your mind? Choose **Undo** in the bar at the top.
- **Closing the window** loses nothing. Closing the solution or Visual Studio asks first.
- **Earlier versions**, on **Templates** and **Comments**, brings back what was saved before.
- If something cannot be saved, a bar says what and why. The rest is saved.

The help site shows its changes after the next build: **Go to Build** opens it.

## Share it with your team

Everything here goes into the folder `.shinydoc` beside your solution. **Commit that folder**, and everyone who gets the
code has the same docs.

**Templates** and **Comments** have a choice at the top, **Applies to**:

- **This solution**: everyone who works on it.
- **All my solutions**: only you, in every solution that has no setting of its own.

A line under a setting tells you when the other choice matters. When it says a value is yours, **Use it for everyone here**
gives it to the team.

- **Locked by your team**: the setting is greyed. **Change it for everyone** opens it.
- **On this computer only**: the setting is not shared.
- **A teammate changed the same thing:** when their change arrives, a line says so. **Save** keeps yours, **Discard
  changes** takes theirs. Theirs stays in **Earlier versions**.

More: [Share settings with your team](howto-share-settings.md).

## Site builder

![Site builder](images/solution-builder.png "The three builders, and pictures of the page styles of the chosen one")

What turns your comments and pages into the site, and what its pages look like. Under **Build the site with** is a box for each
builder. Choose the box of the one you want: click anywhere in it. The chosen box has another colour. Below the boxes you see what
it means, and pictures of its page styles. For example, choose the box **ShinyDoc**, then **Portal** under **Page style**.
**Save**, then build.

Take **ShinyDoc** unless you need something only another one has. New sites start with it; the sites you had before version 0.1.12 stay
with **Sandcastle** until you change them.

| | ShinyDoc | Sandcastle | DocFX |
|---|---|---|---|
| **Choose it for** | A fast website | Compiled help (`.chm`), Help Viewer, or declarations in C++, F# or JavaScript too | The look many open source projects have |
| **Works** | From disk and on any web server | From disk (**Modern**) and on any web server | From disk and on any web server |
| **Page styles** | [Eight](#page-styles), light and dark | [Three](#with-sandcastle) | One, light and dark |
| **You install** | Nothing | Nothing; only compiled help (`.chm`) needs Microsoft's HTML Help Workshop | Nothing |
| **ShinyDoc downloads on the first build** | Nothing | The Sandcastle Help File Builder | DocFX, 60 MB |
| **Runs on** | .NET 10 or later | Visual Studio's MSBuild | .NET 10 or later |

All three also make a Word document, IntelliSense files and Markdown files. Every .NET workload of Visual Studio 2026 installs .NET 10, so there is nothing
to set up.

Change your mind whenever you like: choose another box, **Save** and build. Your pages, texts, colours and the addresses of
the pages stay as they are. What only the earlier builder can do, such as compiled help or a page style, is kept and comes
back with it.

### Page styles

The builder decides which styles there are: ShinyDoc has eight, Sandcastle three, DocFX one. Choose the builder's box, then the
picture you like under **Page style**.

![Page styles](images/solution-builder-portal.png "A picture of each page style, and the chosen one large")

The pictures show a real example site in the style's own colours. The chosen style is below them, larger: its start page and
the page of a class. Click one to see it in full size; **Back** or Esc closes it. How your own logo and colours look is on the
page [Logo and colours](#logo-and-colours).

A site built with **ShinyDoc** has eight:

| | What it is like | Good for |
|---|---|---|
| **Shiny Doc** | The start page and the menus across the top of **Portal**, with one card that leads to all of the API, and a menu beside every other page as in **Standard** | Guides and a library on one site, with every page in reach |
| **Standard** | A menu beside every page | Most sites |
| **Compact** | Small type, much on one screen | People who look things up all day |
| **Classic** | A coloured bar, bands and tables | Readers who know printed manuals and older help |
| **Book** | Book type and wide margins | Sites that are read from start to end |
| **Side by side** | The text on the left, its code beside it on a dark panel | Libraries with many examples |
| **Portal** | Menus across the top, a start page with a search box and cards | Guides and a library on one site |
| **Explorer** | The contents in columns above the page: namespace, type, member | Large libraries |

They use the width of the window; **Book** keeps short lines. All of them have light and dark mode, search, and a menu that opens over the page on a phone. Each has colours of its own;
the ones you set, or take from your website, go with every style. The page addresses are the same in each, so you can change
the style of a published site.

#### With Sandcastle

Sites built with Sandcastle have three others. DocFX has one look, so there is nothing to choose.

- **Modern** has a menu of the whole site beside every page, and light and dark mode.
- **Classic** is for compiled help. Its menu shows one section at a time.
- **Default 2022** is a website style that comes with Sandcastle.

## Title, header and footer

The texts on every page of your help site. For example, type *Copyright 2026 Pelican Parcel* in **Copyright**: it stands at
the bottom of every page.

The **Sample page** beside the fields follows what you type, and looks like the [page style](#page-styles) you chose. **Shiny Doc** and
**Portal** show two pages: the start page, and what every other page looks like. Each field has a number, and the same number
stands where your pages show it. A number by itself marks a place that is still empty.

| | Field | Where you see it |
|---|---|---|
| 1 | **Title** | In the bar at the top of every page. **Shiny Doc** and **Portal** also have it large on the start page |
| 2 | **Project website** | A link in that bar, and one at the bottom of the page. **Modern** pages have an icon in the bar |
| 3 | **Header text** | In the bar, after the title; with Sandcastle a faint line above the text |
| 4 | **Footer text** | At the bottom of every page |
| 5 | **Copyright** | Below the footer text |
| 6 | **Feedback address** | An e-mail link at the bottom of every page |
| 7 | **Version** | Only where the header or footer text says `{Version}` |
| 8 | **Company** | Only where the header or footer text says `{CompanyName}` |

- **No title?** With a logo, only the logo shows; **Classic** pages have it beside the page's heading, not in the bar.
  Without a logo, the bar shows the solution's name. The start page of **Shiny Doc** and **Portal** then shows the solution's
  name in large letters: type a title here to have your own. The browser tab always has a name.
- **Show "Built with ShinyDoc":** clear it to leave that line out of the footer. The page source always names ShinyDoc.
- **Language:** the language of the words the pages add themselves, such as *Properties*.

No help site yet? Choose **Add a help site** and type a name. For a second one, choose **Add another help site to this
solution** at the bottom. With more than one, **Help site** at the top says which one you are changing: each has its own
title, look and pages.

## Logo and colours

![Logo and colours](images/solution-look.png "Your logo, fonts and colours, with a sample page beside them")

How your help site looks. For example, type `#1d5c63` beside **Header background**: the bar at the top of the sample page
gets that colour. The **Sample page** looks like the page style you chose, and shows every change at once, in light and dark mode.

- **Match your website:** type its address, and ShinyDoc takes the colours and the logo ([below](#match-your-website)).
- **Logo:** the image, where it stands, and the text a screen reader reads (empty: the site's name). The **Favicon** is the small icon in the
  browser tab.
- **Text font** and **Code font:** pick one or type a name. Empty: the pages' own.
- **Colours:** what each one changes ([below](#colours)).

### Match your website

Type your website's address and choose **Use its colours and logo**. The sample page shows them, and a line says what was
taken. **Undo** puts everything back.

- Colours that would be hard to read are made darker or lighter.
- When the website has no dark colours, ShinyDoc works them out from the light ones.
- Every colour is taken, also one that only other page styles use. So the result is the same whatever you choose under
  [Site builder](#site-builder), and it stays when you choose something else later.
- The builder and the page style stay the ones you chose. **Classic** and **Default 2022** have no dark mode: the pages stay
  light, also when the website is dark, and the line says so.
- The images go into `.shinydoc\images\`. Commit them with your code.
- Some websites cannot be read. ShinyDoc says so and changes nothing. Try another page of the website, or set the colours
  and the logo yourself.

ShinyDoc contacts the website only when you press the button, and sends nothing about you or your code.

### Colours

![Colours](images/solution-look-colours.png "Each colour has a number, on its line and on the sample page")

Each colour has a number. The same number stands on that part of the sample page.

| | Colour | Where you see it |
|---|---|---|
| 1 | **Header background** | The bar at the top of every page |
| 2 | **Header text** | The title and the other texts in that bar |
| 3 | **Page background** | Behind the text and the menu |
| 4 | **Headings** | The page's title, the titles of its sections, and the page you are on in the menu |
| 5 | **Body text** | The text of the page, the menu and the footer |
| 6 | **Links** | Links |
| 7 | **Code background** | Behind blocks of code |
| 8 | **Marks** | The small marks beside the page you are on in the menu, and beside a summary |

Some page styles show a colour in another place; the line of the colour says where. In **Portal**, for example, the
**Header background** is also behind the page's title.

Sandcastle and DocFX pages have no **Marks**. There, the page you are on in the menu has the colour of the links, and in
**Classic** the whole menu.

Type a value such as `#1d5c63`, or choose the button beside the box. An empty box shows, in grey, what the pages have there.

Your colours go with every builder. **Classic** and **Default 2022** have no dark mode, so each colour has one box there; your
dark colours are kept.

## CSS and JavaScript

![CSS and JavaScript](images/solution-code.png "Two boxes: what you put in them goes into every page")

Your own CSS and JavaScript, for every page of your help site. Something to hide, move or add? Write or paste it here,
**Save**, and build the site. Two examples to copy are below: one hides a column, one adds a banner.

- **CSS** comes after ShinyDoc's own styles, so your rules win.
- **JavaScript** runs in the reader's browser, on every page, after the page has loaded. ShinyDoc itself never runs it, and
  the **Sample page** doesn't show your CSS: look at the built site.
- **Open in the editor** opens the file in Visual Studio. It is there once you have saved something.
- **The files** are in `.shinydoc\sites\`, beside the help site they belong to. Commit them with your code. An empty box means
  no file.
- **A file that is gone:** a site of an earlier version can name a file of its own. When it is not there any more, a line says
  so: write your CSS anew, or choose **Forget this file**.
- **Tab** indents. To leave the box with the keyboard, press **Esc**, then **Tab**.

Two examples. This CSS hides the list **On this page** beside the text:

```css
.sd-onpage {
    display: none;
}
```

The names in it are those of ShinyDoc's own builder. With Sandcastle's **Modern** page style, the same is:

```css
#InThisArticleColumn {
    display: none;
}

#TopicContent {
    flex: 4;
    width: auto;
}
```

This JavaScript puts a banner with a link above every page, with every builder:

```js
const banner = document.createElement("div");
banner.style.cssText = "padding: 0.5rem; text-align: center; background: #ffe08a; color: #333";
banner.innerHTML = 'This is the help of version 3. <a href="https://docs.example.com/v4/">Read about version 4</a>';
document.body.prepend(banner);
```

To find the name of another part, right-click it in your browser and choose **Inspect**.

Both are for a website. Compiled help and Help Viewer get the CSS without the JavaScript; Markdown and Word get neither. The
build log says what was left out.

## Templates

A template holds the sentences **Document This** writes when you don't use AI. There is one for each kind of code: methods,
properties, classes and so on.

**For example**, the template **Method** says `[What it does].` Change it to `[What it does] for the shipping desk.`, and the
comment of `CalculateWeight` becomes *Calculates the weight for the shipping desk.* The words in `[brackets]` come from your
code. More examples, one for each button: [Customise a template](howto-customise-template.md).

![Templates](images/solution-templates.png "The templates with their switches; the sentences of the selected one")

- **The switch** turns a kind on or off. A kind that is off gets no comments. File headers and namespaces start off.
- **Sentences:** what you change most. A kind can have more than one: **Normally**, **Async methods** and **Tests** for
  methods. The line under each box shows an example.
- **Try it on my code** shows what it writes, before you save.
- **Whole template**, beside **Sentences**, has the rest: parameters, return value, remarks.
- **File header**, once it is on, also asks for the **User name** and **Company name** it writes, and your own **Named values**.
- **Earlier versions** brings back a saved text. **Back to ShinyDoc's own** drops yours.

Three buttons do more:

- **Add a rule:** another sentence for some of them, for example for
  [names that start with *Load*](howto-customise-template.md#a-rule-for-a-special-case).
- **Describe a rule...** (AI): say it in your own words, and AI
  [writes the rule](howto-customise-template.md#add-a-rule-by-describing-it).
- **Teach by example...** (AI): show comments you like, and AI
  [writes the template](howto-teach-template.md).

> **Tip:** In the code, right-click a method and choose **Shiny Doc ▸ Edit the Template for This**. It opens the template
> that writes its comment.

## Comments

How your comments read, and which code needs one. For example, under **Words to use and avoid**, type *customer* and what to say
instead, *client*. The comment of `DeleteCustomer` is then *Deletes the client.*

![Comments](images/solution-comments.png "How your docs should read, and the words to use")

| Part | What you set |
|---|---|
| **How your docs should read** | Say it in your own words; AI follows it in every comment. The **Language** of the comments, which spelling follows, and their **Line width**. **Edit the style guide** opens the [style guide assistant](style-guide.md) |
| **Words** | **Words to use and avoid**: type the word, and what to say instead. **Short forms** and **Prefixes to ignore in names** ([below](#word-lists)) |
| **Spelling** | Your **Dictionaries**, and the [spell checker](howto-spelling.md#choose-what-is-checked) |
| **What needs a comment** | Which members need one, the **Files to skip**, whether AI may be asked if a comment still fits, and how findings show in the editor |

Point at a setting to read what it does. The arrow beside a changed setting puts it back.

### Word lists

They decide how names become words. **Edit list** opens one.

- **Short forms:** what stays in capitals (`Url` reads as *URL*) and what is written out (`qty` reads as *quantity*). It starts
  with ShinyDoc's own list; add or remove some, and from then on the list is yours. The arrow puts ShinyDoc's list back.
- **Prefixes to ignore in names:** such as `m_` or `s_`.

![Word lists](images/solution-comments-words.png "Words to use and avoid, and a word list")

## Tags

Tags mark code in its comment, for example code that is only for your own team:

```csharp
/// <summary>Writes the raw carrier response to the log.</summary>
/// <internal/>
public void DumpResponse()
```

In **Build Help Site ▸ What to include** you tick which tags the site includes
([how](howto-choose-published.md#mark-code-in-its-comment)). Code with a tag you did not tick is left out.

![Tags](images/solution-tags.png "The tags of the solution, and a box to add one")

The list starts with `<developer/>` and `[Obsolete]`. Type a name and choose **Add**:

- `internal` is a tag in the comment: `<internal/>`.
- `[Beta]` is an attribute in the code.

Every help site leaves a new tag's code out until you tick it there. **Remove** takes a tag off the list; it then marks
nothing any more.

## Looking for a setting?

Search for it in [Settings](settings.md). What is in Solution Settings shows there too, under **In Solution Settings**, and
**Open** takes you to it. The [command palette](palette.md) (**Ctrl+Shift+Alt+D**) finds it as well.
