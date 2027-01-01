// The page style "ShinyDoc": what a page can do beyond reading. Every page loads this file in its head, before it is drawn.
// A page is complete without it: this adds the menu of the whole site, the search, the light and dark switch, the choice
// between languages of an example, and the copy buttons. The data files it reads (menu and search) are written by the build
// and loaded as scripts, because a browser lets a page opened from disk load a script but not fetch a file.
// Their formats are described in docs/dev/site-engine-markup.md.

(function ()
{
    "use strict";

    // ---------- Texts ----------

    var texts = {
        en: {
            menu: "Menu", close: "Close menu", dark: "Switch to dark", light: "Switch to light", copy: "Copy", copied: "Copied",
            language: "Language", all: "All results for \u201C{0}\u201D", none: "Nothing found for \u201C{0}\u201D.",
            one: "1 page", many: "{0} pages", without: "No page has \u201C{0}\u201D. These pages have the rest.",
            more: "Show more", failed: "The search files of this site could not be loaded.", results: "Search results",
            enlarge: "Show in full size", instead: "Nothing found for \u201C{0}\u201D. These pages have \u201C{1}\u201D."
        },
        de: {
            menu: "Men\u00FC", close: "Men\u00FC schlie\u00DFen", dark: "Dunkel anzeigen", light: "Hell anzeigen", copy: "Kopieren", copied: "Kopiert",
            language: "Sprache", all: "Alle Treffer f\u00FCr \u201E{0}\u201C", none: "Nichts gefunden f\u00FCr \u201E{0}\u201C.",
            one: "1 Seite", many: "{0} Seiten", without: "Keine Seite enth\u00E4lt \u201E{0}\u201C. Diese Seiten enthalten den Rest.",
            more: "Mehr anzeigen", failed: "Die Suchdateien dieser Website konnten nicht geladen werden.", results: "Suchergebnisse",
            enlarge: "In voller Gr\u00F6\u00DFe anzeigen", instead: "Nichts gefunden f\u00FCr \u201E{0}\u201C. Diese Seiten enthalten \u201E{1}\u201C."
        },
        fr: {
            menu: "Menu", close: "Fermer le menu", dark: "Passer en sombre", light: "Passer en clair", copy: "Copier", copied: "Copi\u00E9",
            language: "Langage", all: "Tous les r\u00E9sultats pour \u00AB\u00A0{0}\u00A0\u00BB", none: "Aucun r\u00E9sultat pour \u00AB\u00A0{0}\u00A0\u00BB.",
            one: "1 page", many: "{0} pages", without: "Aucune page ne contient \u00AB\u00A0{0}\u00A0\u00BB. Ces pages contiennent le reste.",
            more: "Afficher plus", failed: "Les fichiers de recherche de ce site n\u2019ont pas pu \u00EAtre charg\u00E9s.", results: "R\u00E9sultats de la recherche",
            enlarge: "Afficher en taille r\u00E9elle", instead: "Aucun r\u00E9sultat pour \u00AB\u00A0{0}\u00A0\u00BB. Ces pages contiennent \u00AB\u00A0{1}\u00A0\u00BB."
        }
    };

    function text(name, value, other)
    {
        var language = (document.documentElement.lang || "en").substring(0, 2).toLowerCase();

        return (texts[language] || texts.en)[name].replace(/\{[01]\}/g, function (place) { return place === "{0}" ? value : other; });
    }

    // ---------- Search: words ----------

    var runs = /[\p{L}\p{M}\p{N}]+/gu;
    var parts = /\p{Lu}+(?!\p{Ll})|\p{Lu}?[\p{Ll}\p{M}]+|\p{N}+|[^\p{Lu}\p{Ll}\p{M}\p{N}]+/gu;

    // Lower case, without accents: "Ubersicht" finds "\u00DCbersicht".
    function fold(value)
    {
        return value.normalize("NFD").replace(/\p{M}+/gu, "").toLowerCase();
    }

    // The words of a run of letters and digits: the run, and what is left of it from each of its parts on.
    // "IDocWorkspace" gives "idocworkspace", "docworkspace", "workspace".
    function wordsOf(run)
    {
        var pieces = (run.match(parts) || []).map(fold), result = [];

        for(var i = 0; i < pieces.length; i++)
        {
            var word = pieces.slice(i).join("");

            if(word.length > 1 && word.length <= 60 && result.indexOf(word) < 0)
                result.push(word);
        }

        return result;
    }

    // What someone typed, as words to look for. In "Cart.Add" and "Cart<T>.Add" the first is the type of the other.
    function readQuery(typed)
    {
        return Array.from(typed.matchAll(runs), function (run) {
            return { word: fold(run[0]), pieces: (run[0].match(parts) || []).map(fold), isOwner: /^(<[^<>]*>)?\.[\p{L}_]/u.test(typed.substring(run.index + run[0].length)) };
        }).filter(function (item) { return item.word.length > 0; });
    }

    // Every beginning of a word that "rank" may ask the index for: the words, their parts, shorter forms of them, and all of
    // them as one. For the nearest words also everything with the same first letter.
    function wordsToLoad(query, withNear)
    {
        var result = query.map(function (item) { return item.word; });

        result.push(result.join(""));
        query.forEach(function (item) {
            result = result.concat(item.pieces);

            for(var cut = 1; cut <= 3 && item.word.length - cut >= 4; cut++)
                result.push(item.word.slice(0, -cut));

            if(withNear && mistakesIn(item.word) > 0)
                result.push({ letter: Array.from(item.word)[0] });
        });

        return result;
    }

    // ---------- Search: ranking ----------

    // The fields, best first: the whole name, a later part of the name, a keyword or heading, where it belongs, the summary,
    // the text. The points for the whole word, and the range for the beginning of one: the more of it was typed, the more.
    var points = [null, [100, 50, 40], [45, 25, 15], [18, 12, 5], [10, 6, 3], [6, 3, 2], [2, 1, 0.9]];

    // Types and pages of the guide are what most people look for, so the beginning of their name counts as much as the whole
    // name of a member. The title of a page of the guide is a sentence: any word of it is as good as the first, and a heading
    // on it says what it answers.
    var typePoints = [null, [130, 80, 40], [75, 55, 15]], topicPoints = [null, [130, 80, 40], [105, 40, 60], [60, 35, 10]];

    // The type in "Cart.Add": what a member belongs to counts as if it were its name.
    var ownerPoints = [null, null, null, [100, 40, 40], [60, 20, 30]];
    var lastNameField = 2, lastPlaceField = 4, nameBonus = 50;

    // What a whole question has beside the words that matter (English, German, French; as "fold" leaves them): "how to add a
    // rule" is "add rule". They still bring a page up that has them, but no page has to have them.
    var smallWords = ("a an and are can do does for from how i in is it my of on or our that the this to we what when where which why with you your " +
        "auf das dem den der die ein eine einen einer fur ich ist kann man mein mit oder und von wann warum was wie wo zu zum zur " +
        "au aux avec ce comment dans de des du en est et je la le les mes mon ou par pour pourquoi quand que quel qui sur un une").split(" ");

    function pointsOf(field, page, index, isOwner)
    {
        var own = field > lastNameField && isOwner ? ownerPoints : page < index.types ? typePoints : page < index.types + index.topics ? topicPoints : points;

        return own[field] || points[field];
    }

    // The words of the index that a typed word finds. One letter finds only itself.
    function matches(word, table)
    {
        var found = [];

        for(var entry in table)
        {
            if(Object.prototype.hasOwnProperty.call(table, entry) && (entry === word || (word.length > 1 && entry.startsWith(word))))
                found.push(entry);
        }

        return found;
    }

    // The points of every page for one word: page -> [points, the best field it is in].
    function scoresOf(word, table, index, isOwner)
    {
        var pages = new Map();

        matches(word, table).forEach(function (entry) {
            table[entry].forEach(function (posting) {
                var field = posting[0], page = 0;

                for(var i = 1; i < posting.length; i++)
                {
                    page += posting[i];

                    var best = pages.get(page), scale = pointsOf(field, page, index, isOwner);
                    var score = entry === word ? scale[0] : scale[1] + scale[2] * word.length / entry.length;

                    if(best === undefined)
                        pages.set(page, [score, field]);
                    else if(best[0] < score || best[1] > field)
                        pages.set(page, [Math.max(best[0], score), Math.min(best[1], field)]);
                }
            });
        });

        return pages;
    }

    // How many mistakes a typed word may have: one letter too many or too few, another letter, two in the wrong order.
    function mistakesIn(word)
    {
        return word.length < 4 ? 0 : word.length < 8 ? 1 : 2;
    }

    // How far a word is from the beginning of another one: [mistakes, how long that beginning is].
    function distance(word, other)
    {
        var before = null, last = [], row = [], width = Math.min(other.length, word.length + 2);

        for(var j = 0; j <= width; j++)
            last.push(j);

        for(var i = 1; i <= word.length; i++, before = last, last = row, row = [])
        {
            row.push(i);

            for(j = 1; j <= width; j++)
            {
                var value = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (word[i - 1] === other[j - 1] ? 0 : 1));

                row.push(i > 1 && j > 1 && word[i - 1] === other[j - 2] && word[i - 2] === other[j - 1] ? Math.min(value, before[j - 2] + 1) : value);
            }
        }

        // The whole word when it is as near as its beginning.
        return last.reduce(function (best, value, length) { return value < best[0] || (value === best[0] && length === other.length) ? [value, length] : best; }, [Infinity, 0]);
    }

    // The word of the site a mistyped one stands for: "temlate" is "template". The first letter has to be right. Of several the
    // nearest, a whole word before a beginning, then the one on the most pages.
    function nearest(word, table)
    {
        var allowed = mistakesIn(word), best = null;

        function isBetter(found)
        {
            for(var i = 0; best !== null && i < found.length - 1; i++)
            {
                if(found[i] !== best[i])
                    return found[i] < best[i];
            }

            return best === null || found[3] < best[3];
        }

        for(var entry in table)
        {
            if(allowed === 0 || entry[0] !== word[0] || entry.length < word.length - allowed)
                continue;

            var near = distance(word, entry);

            if(near[0] > allowed)
                continue;

            var found = [near[0], near[1] === entry.length ? 0 : 1, -table[entry].reduce(function (sum, posting) { return sum + posting.length - 1; }, 0), entry.slice(0, near[1])];

            if(isBetter(found))
                best = found;
        }

        return best && best[3];
    }

    // Ranks the pages for a query. "table" holds the words of the index that begin like the words of the query, and with
    // "withNear" all that begin with their first letters. Gives { pages: numbers in order, missing: typed words that no page
    // has, instead: [typed word, the word it was taken for] }.
    function rank(query, table, index, withNear)
    {
        var missing = [], instead = [], lists = [], total = new Map(), needed = 0;

        // A word that is on nearly every page is left out of the index of texts: it decides nothing, and it is not missing.
        function isCommon(word)
        {
            return index.common.some(function (other) { return other.startsWith(word); });
        }

        query.forEach(function (item) {
            var word = item.word, isSmall = query.length > 1 && (word.length === 1 || smallWords.indexOf(word) >= 0), found = [];

            // Not the beginning of another word: "to" is no "tool".
            var pages = scoresOf(word, isSmall ? { [word]: table[word] || [] } : table, index, item.isOwner);

            // One letter, or a small word, says nothing beside other words.
            if(pages.size === 0 && (isCommon(word) || isSmall))
                return;

            if(pages.size === 0 && item.pieces.length > 1)
            {
                var pieces = item.pieces.filter(function (piece) { return piece.length > 1; });

                found = pieces.map(function (piece) { return scoresOf(piece, table, index, false); }).filter(function (list) { return list.size > 0; });

                // "RunnerBatch" is no name here, but its parts are.
                if(found.length === pieces.length && found.length > 0)
                    return found.forEach(function (list) { lists.push({ pages: list, needed: true }); });
            }

            // "runners": an ending the site does not use.
            for(var cut = 0; pages.size === 0 && cut < 3 && word.length > 4; cut++)
            {
                word = word.slice(0, -1);
                pages = scoresOf(word, table, index, item.isOwner);
            }

            if(pages.size === 0 && withNear && (word = nearest(item.word, table)))
            {
                pages = scoresOf(word, table, index, item.isOwner);
                instead.push([item.word, word]);
            }

            if(pages.size > 0)
                return lists.push({ pages: pages, needed: !isCommon(item.word) && !isSmall });

            missing.push(item.word);
            found.forEach(function (list) { lists.push({ pages: list, needed: true }); });
        });

        if(!lists.some(function (list) { return list.needed; }))
            lists.forEach(function (list) { list.needed = true; });

        needed = lists.filter(function (list) { return list.needed; }).length;

        lists.forEach(function (list) {
            list.pages.forEach(function (value, page) {
                var sum = total.get(page) || { score: 0, words: 0, inPlace: 0, isNamed: false };

                sum.score += value[0];
                sum.words += list.needed ? 1 : 0;
                sum.inPlace += list.needed && value[1] <= lastPlaceField ? 1 : 0;
                sum.isNamed = sum.isNamed || value[1] <= lastNameField;
                total.set(page, sum);
            });
        });

        // "batch runner" is also "batchrunner".
        if(query.length > 1)
        {
            var joined = scoresOf(query.map(function (item) { return item.word; }).join(""), table, index, false);

            joined.forEach(function (value, page) {
                if(value[1] > lastNameField)
                    joined.delete(page);
            });

            // "x ml": no page has the words, but a name is both of them.
            if(lists.length === 0 && joined.size > 0)
            {
                lists.push({ pages: joined, needed: true });
                missing = [];
                instead = [];
                needed = 1;
            }

            joined.forEach(function (value, page) {
                var sum = total.get(page) || { score: 0, words: 0, inPlace: 0, isNamed: false };

                // The whole name counts for each of the words; a longer name is no better than one with the words in it.
                sum.score = Math.max(sum.score, value[0] === pointsOf(value[1], page, index, false)[0] ? value[0] * query.length : value[0]);
                sum.words = sum.inPlace = needed;
                sum.isNamed = true;
                total.set(page, sum);
            });
        }

        // Every word in the name, or the rest of them in what it is and where it belongs: "Cart.Add", "save method".
        var found = Array.from(total, function (pair) {
            var all = pair[1].isNamed && pair[1].inPlace >= needed;

            return { page: pair[0], words: pair[1].words, score: pair[1].score + (all ? nameBonus * needed : 0) };
        });

        var most = found.reduce(function (value, item) { return Math.max(value, item.words); }, 0);

        // Pages are numbered in the order to show them in when nothing else decides.
        found = found.filter(function (item) { return item.words === most && most > 0; });
        found.sort(function (a, b) { return b.score - a.score || a.page - b.page; });

        return { pages: found.map(function (item) { return item.page; }), missing: missing, instead: instead };
    }

    // The parts of the index that hold the words beginning with a word: words are sorted, and "first" is the first word of each
    // part. One letter is looked for only as it is, so one part is enough, unless { letter } asks for all that begin with it.
    function partsFor(word, first)
    {
        var result = [], isAlone = word.length === 1;

        word = word.letter || word;

        for(var i = 0; i < first.length; i++)
        {
            var startsInTime = first[i] <= word || (!isAlone && first[i].startsWith(word)), next = first[i + 1];

            if(startsInTime && (next === undefined || next > word))
                result.push(i);
        }

        return result;
    }

    // The tests load this file without a page.
    if(typeof document === "undefined")
    {
        module.exports = { fold: fold, wordsOf: wordsOf, readQuery: readQuery, wordsToLoad: wordsToLoad, rank: rank, partsFor: partsFor };
        return;
    }

    // ---------- Small helpers ----------

    var html = document.documentElement;
    var script = document.currentScript;

    // The folder of index.html, however deep this page is: this file is always scripts/shinydoc.js.
    var siteRoot = new URL("../", script.src).href;
    var siteName = "ShinyDoc:" + siteRoot;

    // Page names may hold characters that mean something in an address.
    function linkTo(address)
    {
        return siteRoot + encodeURI(address).replace(/#/g, "%23").replace(/\?/g, "%3F");
    }

    // A browser may refuse storage, for a page opened from disk for example; everything works without it.
    function read(storage, name)
    {
        try { return JSON.parse(window[storage].getItem(siteName + name)); } catch(e) { return null; }
    }

    function write(storage, name, value)
    {
        try
        {
            if(value === null)
                window[storage].removeItem(siteName + name);
            else
                window[storage].setItem(siteName + name, JSON.stringify(value));
        }
        catch(e) { }
    }

    function create(name, attributes, content)
    {
        var element = document.createElement(name);

        for(var attribute in attributes || {})
        {
            if(attributes[attribute] !== null && attributes[attribute] !== undefined)
                element.setAttribute(attribute, attributes[attribute]);
        }

        if(content !== undefined)
            element.append(content);

        return element;
    }

    function icon(name)
    {
        return create("span", { "class": "sd-icon", style: "--sd-icon: var(--sd-icon-" + name + ")", "aria-hidden": "true" });
    }

    function iconButton(name, label, className)
    {
        return create("button", { type: "button", "class": "sd-button " + className, "aria-label": label, title: label }, icon(name));
    }

    // Where a name may break: after a dot or a bracket, before the type parameters, and inside a word only when it is long.
    function appendName(element, name)
    {
        name.split(/(?<=[.(])(?=\S)|(?=<)/).forEach(function (part, index) {
            var pieces = part.length > 20 && part.indexOf(" ") < 0 ? part.split(/(?<=[\p{Ll}\p{N}])(?=\p{Lu})/u) : [part];

            pieces.forEach(function (piece, at) {
                if(index + at > 0)
                    element.append(document.createElement("wbr"));

                element.append(piece);
            });
        });

        return element;
    }

    // ---------- Data files ----------

    var arrived = {}, waiting = {}, builds = {};

    // Loads scripts/<name>.js once and gives its content. Parts carry the build they belong to, so a browser never mixes
    // the parts of two builds.
    function load(name)
    {
        if(!waiting[name])
        {
            waiting[name] = new Promise(function (resolve, reject) {
                var build = builds[name.split("/")[0]], element = create("script", { src: siteRoot + "scripts/" + name + ".js" + (build ? "?" + build : "") });

                element.onload = function () { if(name in arrived) resolve(arrived[name]); else reject(new Error(name)); };
                element.onerror = function () { delete waiting[name]; reject(new Error(name)); };
                document.head.append(element);
            });
        }

        return waiting[name];
    }

    window.shinyDoc = {
        // Every data file is one call: shinyDoc.data("menu/index", ...).
        data: function (name, value)
        {
            arrived[name] = value;

            if(value && value.build)
                builds[name.split("/")[0]] = value.build;
        }
    };

    // ---------- Light and dark ----------

    var system = window.matchMedia("(prefers-color-scheme: dark)");

    function applyTheme()
    {
        var chosen = read("localStorage", "theme"), dark = chosen ? chosen === "dark" : system.matches, button = document.querySelector(".sd-theme");

        html.dataset.theme = dark ? "dark" : "light";

        if(button)
        {
            button.replaceChildren(icon(dark ? "sun" : "moon"));
            button.setAttribute("aria-label", text(dark ? "light" : "dark"));
            button.title = text(dark ? "light" : "dark");
        }
    }

    // Back to what the system shows is no choice: the pages follow the system again.
    function switchTheme()
    {
        var dark = html.dataset.theme !== "dark";

        write("localStorage", "theme", dark === system.matches ? null : dark ? "dark" : "light");

        if(read("localStorage", "theme") === null && dark !== system.matches)
            html.dataset.theme = dark ? "dark" : "light";   // nothing is kept: this page only
        else
            applyTheme();
    }

    html.dataset.js = "";
    applyTheme();
    system.addEventListener("change", applyTheme);
    window.addEventListener("pageshow", applyTheme);

    // ---------- Menu ----------

    function addressOf(link)
    {
        var address = new URL(link.href, location.href).href.split(/[?#]/)[0];

        return address.startsWith(siteRoot) ? decodeURIComponent(address.substring(siteRoot.length)) : "";
    }

    function startMenu(menu)
    {
        var narrow = window.matchMedia("(max-width: 55.99rem)"), saved = read("sessionStorage", "menu") || {}, opened = new Set(saved.open || []);
        var here = addressOf(location), path = Array.from(document.querySelectorAll(".sd-crumbs li"), function (item) {
            var link = item.querySelector("a");

            return link ? addressOf(link) : item.textContent.trim();
        });

        // Numbers change with every build; a page keeps its address, and a group without a page its title.
        function keyOf(entry) { return entry[1] || entry[0]; }

        function keep()
        {
            write("sessionStorage", "menu", { open: Array.from(opened), top: menu.scrollTop });
        }

        function build(list, entries, depth)
        {
            var work = [];

            entries.forEach(function (entry) {
                var item = create("li"), hasBranch = entry[2] !== undefined && entry[2] !== null, link;

                if(entry[1])
                    link = create("a", { "class": "sd-entry", href: linkTo(entry[1]), "aria-current": entry[1] === here ? "page" : null });
                else
                    link = create("button", { type: "button", "class": "sd-entry sd-branch" });

                item.append(appendName(link, entry[0]));
                list.append(item);

                if(hasBranch)
                {
                    var onPath = depth >= 0 && path[depth] === keyOf(entry), isHere = entry[1] !== "" && entry[1] === here;
                    var opening = addBranch(item, link, entry, onPath ? depth + 1 : -1, onPath || isHere || opened.has(keyOf(entry)));

                    if(onPath || isHere)
                        work.push(opening);
                }
            });

            return Promise.all(work);
        }

        function addBranch(item, link, entry, depth, open)
        {
            var toggle = create("button", { type: "button", "class": "sd-toggle", tabindex: "-1", "aria-label": entry[0] }, icon("chevron")), inner = null;

            // The branch is filled when it is first opened.
            function set(value)
            {
                toggle.setAttribute("aria-expanded", value);
                link.setAttribute("aria-expanded", value);

                if(inner)
                    inner.hidden = !value;

                if(!value || inner)
                    return Promise.resolve();

                inner = create("ul");
                item.append(inner);

                return Promise.resolve(typeof entry[2] === "number" ? load("menu/" + entry[2]) : entry[2]).then(function (entries) { return build(inner, entries, depth); });
            }

            function flip(value)
            {
                if(value)
                    opened.add(keyOf(entry));
                else
                    opened.delete(keyOf(entry));

                set(value).catch(function () { });
                keep();
            }

            toggle.addEventListener("click", function () { flip(toggle.getAttribute("aria-expanded") !== "true"); });
            item.insertBefore(toggle, link);

            if(!entry[1])
                link.addEventListener("click", function () { flip(link.getAttribute("aria-expanded") !== "true"); });

            return set(open);
        }

        // Right and Left open and close a branch, or go into it and out of it; Up and Down go through what is shown.
        menu.addEventListener("keydown", function (e) {
            var link = e.target.closest(".sd-entry"), item = link && link.parentElement, open = link && link.getAttribute("aria-expanded");

            if(!link || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !/^Arrow/.test(e.key))
                return;

            e.preventDefault();

            if((e.key === "ArrowRight" && open === "false") || (e.key === "ArrowLeft" && open === "true"))
                item.querySelector(".sd-toggle").click();
            else if(e.key === "ArrowLeft")
                focus(item.parentElement.closest("li"));
            else if(e.key === "ArrowRight")
                focus(open === "true" ? item.querySelector("li") : null);
            else
            {
                var shown = Array.from(menu.querySelectorAll(".sd-entry")).filter(function (other) { return other.offsetParent !== null; });

                focus(shown[shown.indexOf(link) + (e.key === "ArrowDown" ? 1 : -1)]);
            }

            function focus(target)
            {
                if(target)
                    (target.matches(".sd-entry") ? target : target.querySelector(".sd-entry")).focus();
            }
        });

        // Scrolls the menu, not the page.
        function showCurrent()
        {
            var current = menu.querySelector("[aria-current]");

            if(!current)
                return;

            var at = current.getBoundingClientRect(), view = menu.getBoundingClientRect();

            if(at.top < view.top || at.bottom > view.bottom)
                menu.scrollTop += at.top - view.top - menu.clientHeight / 3;
        }

        load("menu/index").then(function (data) {
            var list = create("ul");

            return build(list, data.entries, 0).then(function () {
                menu.querySelectorAll(":scope > ul").forEach(function (other) { other.remove(); });
                menu.append(list);
                menu.dataset.ready = "";
                menu.scrollTop = saved.top || 0;
                showCurrent();
                window.addEventListener("pagehide", keep);
            });
        }).catch(function () { menu.dataset.ready = ""; });   // The menu the page came with stays.

        startMenuButton(menu, narrow, showCurrent);
    }

    // A page style may show the contents in another way (Theme/Styles).
    var startContents = startMenu;

    // In a narrow window the menu opens over the page.
    function startMenuButton(menu, narrow, showCurrent)
    {
        var button = iconButton("menu", text("menu"), "sd-menu-button"), close = iconButton("close", text("close"), "sd-menu-close"), others = document.querySelectorAll(".sd-main, .sd-footer");

        menu.id = menu.id || "menu";
        button.setAttribute("aria-controls", menu.id);
        button.setAttribute("aria-expanded", "false");
        document.querySelector(".sd-header").prepend(button);
        menu.prepend(close);

        function set(open)
        {
            if((html.dataset.menu === "open") === open)
                return;

            if(open)
                html.dataset.menu = "open";
            else
                delete html.dataset.menu;

            button.setAttribute("aria-expanded", open);
            others.forEach(function (element) { element.inert = open; });

            if(open)
            {
                showCurrent();
                (menu.querySelector("[aria-current]") || menu.querySelector(".sd-entry") || menu).focus({ preventScroll: true });
            }
            else
                button.focus();
        }

        button.addEventListener("click", function (e) { e.stopPropagation(); set(html.dataset.menu !== "open"); });
        close.addEventListener("click", function () { set(false); });
        document.addEventListener("keydown", function (e) { if(e.key === "Escape") set(false); });
        document.addEventListener("click", function (e) { if(html.dataset.menu === "open" && !menu.contains(e.target)) { e.preventDefault(); set(false); } });
        narrow.addEventListener("change", function () { set(false); });
    }

    // ---------- Search ----------

    // Looks for what was typed; gives { total, missing, instead, records(from, to) }.
    function find(typed)
    {
        var query = readQuery(typed);

        return load("search/index").then(function (index) {
            function look(withNear)
            {
                var needed = new Set();

                wordsToLoad(query, withNear).forEach(function (word) { partsFor(word, index.words).forEach(function (part) { needed.add(part); }); });

                return Promise.all(Array.from(needed, function (part) { return load("search/words-" + part); }))
                    .then(function (tables) { return rank(query, Object.assign.apply(null, [{}].concat(tables)), index, withNear); });
            }

            // Mistyped words take more files, so only a word that nobody uses is looked for that way.
            return look(false).then(function (result) { return result.missing.length > 0 ? look(true) : result; }).then(function (result) {
                return {
                    total: result.pages.length,
                    missing: result.missing,
                    instead: result.instead,
                    records: function (from, to)
                    {
                        var pages = result.pages.slice(from, to);

                        return Promise.all(pages.map(function (page) {
                            return load("search/pages-" + Math.floor(page / index.block)).then(function (block) { return block[page % index.block]; });
                        }));
                    }
                };
            });
        });
    }

    // A record is [title, address, kind, place, summary]; a page of the guide has no kind.
    function nameOf(record)
    {
        return appendName(create("span", { "class": "sd-hit-name" + (record[2] ? " sd-hit-code" : "") }), record[0]);
    }

    // What the pages have in place of what was typed, or nothing.
    function noteOf(found)
    {
        function join(at) { return found.instead.map(function (pair) { return pair[at]; }).join(" "); }

        return found.total === 0 ? "" : found.instead.length > 0 ? text("instead", join(0), join(1)) : found.missing.length > 0 ? text("without", found.missing.join(" ")) : "";
    }

    function searchPage(typed)
    {
        return siteRoot + "search.html?q=" + encodeURIComponent(typed);
    }

    // The box at the top: the best pages while typing, all of them with Enter.
    function startSearchBox(form)
    {
        var input = form.querySelector("input"), list = create("ul", { "class": "sd-suggestions", id: "sd-suggestions", role: "listbox", "aria-label": text("results") });
        var chosen = -1, turn = 0, limit = 8;

        list.hidden = true;
        form.append(list);
        form.setAttribute("autocomplete", "off");

        for(var pair of [["role", "combobox"], ["aria-expanded", "false"], ["aria-controls", list.id], ["aria-autocomplete", "list"], ["aria-keyshortcuts", "Control+K"], ["title", "Ctrl+K"]])
            input.setAttribute(pair[0], pair[1]);

        function show(open)
        {
            list.hidden = !open;
            input.setAttribute("aria-expanded", open);
            choose(-1);
        }

        function choose(index)
        {
            var items = list.querySelectorAll("[data-href]");

            chosen = items.length === 0 ? -1 : index;
            items.forEach(function (item, i) { item.setAttribute("aria-selected", i === chosen); });

            if(chosen >= 0)
            {
                input.setAttribute("aria-activedescendant", items[chosen].id);
                items[chosen].scrollIntoView({ block: "nearest" });
            }
            else
                input.removeAttribute("aria-activedescendant");
        }

        function add(item, address)
        {
            item.id = "sd-suggestion-" + list.children.length;
            item.dataset.href = address;
            list.append(item);
        }

        function update()
        {
            var typed = input.value.trim(), mine = ++turn;

            if(readQuery(typed).length === 0)
                return show(false);

            find(typed).then(function (result) {
                return result.records(0, limit).then(function (records) {
                    if(mine !== turn || document.activeElement !== input)
                        return;

                    list.replaceChildren();

                    if(noteOf(result))
                        list.append(create("li", { "class": "sd-empty", role: "option", "aria-disabled": "true" }, noteOf(result)));

                    records.forEach(function (record) {
                        var item = create("li", { role: "option", "aria-selected": "false" });

                        item.append(nameOf(record));

                        if(record[2])
                            item.append(" ", create("span", { "class": "sd-hit-kind" }, record[2]));

                        if(record[3])
                            item.append(create("span", { "class": "sd-hit-place" }, record[3]));

                        add(item, linkTo(record[1]));
                    });

                    if(result.total > limit)
                        add(create("li", { role: "option", "aria-selected": "false", "class": "sd-all" }, text("all", typed)), searchPage(typed));

                    if(result.total === 0)
                        list.append(create("li", { "class": "sd-empty", role: "option", "aria-disabled": "true" }, text("none", typed)));

                    // One letter is rarely all that will be typed.
                    show(result.total > 0 || typed.length > 1);
                });
            }).catch(function () { show(false); });
        }

        input.addEventListener("focus", function () { load("search/index").catch(function () { }); if(input.value) update(); });
        input.addEventListener("input", update);
        input.addEventListener("blur", function () { show(false); });
        input.addEventListener("keydown", function (e) {
            var count = list.hidden ? 0 : list.querySelectorAll("[data-href]").length;

            if(e.key === "Escape" && !list.hidden)
            {
                e.preventDefault();
                e.stopPropagation();
                show(false);
            }
            else if((e.key === "ArrowDown" || e.key === "ArrowUp") && count > 0)
            {
                e.preventDefault();
                choose(e.key === "ArrowDown" ? (chosen + 1) % count : (chosen <= 0 ? count : chosen) - 1);
            }
        });

        // Not "click": the box would lose the focus first and close the list.
        list.addEventListener("mousedown", function (e) {
            var item = e.target.closest("[data-href]");

            e.preventDefault();

            if(item && e.button === 0 && !e.ctrlKey)
                location.assign(item.dataset.href);
        });

        form.addEventListener("submit", function (e) {
            var item = chosen >= 0 ? list.querySelectorAll("[data-href]")[chosen] : null;

            e.preventDefault();

            if(item)
                location.assign(item.dataset.href);
            else if(input.value.trim())
                location.assign(searchPage(input.value.trim()));
        });
    }

    // The search page: every result, and the address keeps what was typed.
    function startSearchPage(form)
    {
        var input = form.querySelector("input"), area = document.querySelector("[data-results]"), turn = 0, step = 30;

        // "SearchText" is the name older sites used.
        var address = new URLSearchParams(location.search);

        function result(record)
        {
            var item = create("li"), head = create("div"), link = create("a", { href: linkTo(record[1]) });

            link.append(nameOf(record));
            head.append(link);
            item.append(head);

            if(record[2])
                head.append(" ", create("span", { "class": "sd-hit-kind" }, record[2]));

            if(record[3])
                item.append(create("div", { "class": "sd-hit-place" }, record[3]));

            if(record[4])
                item.append(create("p", null, record[4]));

            return item;
        }

        // Back from a result shows as many of them as before, and what was typed. A browser may refuse, from disk for example.
        function keep(typed, shown)
        {
            try { history.replaceState({ shown: shown }, "", typed ? "?q=" + encodeURIComponent(typed) : location.pathname); } catch(e) { }
        }

        function update(first)
        {
            var typed = input.value.trim(), mine = ++turn;

            keep(typed, first);

            if(readQuery(typed).length === 0)
                return area.replaceChildren();

            find(typed).then(function (found) {
                var list = create("ol", { "class": "sd-results" }), more = create("button", { type: "button", "class": "sd-show-more" }, text("more")), shown = 0;
                var count = found.total === 0 ? text("none", typed) : text(found.total === 1 ? "one" : "many", found.total.toLocaleString(html.lang || "en"));

                function next()
                {
                    var from = shown;

                    shown += from === 0 ? first : step;

                    return found.records(from, shown).then(function (records) {
                        if(mine !== turn)
                            return;

                        records.forEach(function (record) { list.append(result(record)); });
                        more.hidden = shown >= found.total;

                        if(from > 0 && list.children[from])
                            list.children[from].querySelector("a").focus();
                    });
                }

                more.addEventListener("click", function () { next(); keep(typed, shown); });

                return next().then(function () {
                    if(mine !== turn)
                        return;

                    if(noteOf(found))
                        count = noteOf(found) + " " + count + ".";

                    area.replaceChildren(create("p", { "class": "sd-count", role: "status" }, count));

                    if(found.total > 0)
                        area.append(list, more);
                });
            }).catch(function () { area.replaceChildren(create("p", { role: "status" }, text("failed"))); });
        }

        input.value = address.get("q") || address.get("SearchText") || "";
        input.addEventListener("input", function () { update(step); });
        form.addEventListener("submit", function (e) { e.preventDefault(); update(step); });

        if(input.value)
            update(history.state && history.state.shown || step);

        // Where there are keys, one goes on typing; the keys of a phone would cover the results.
        if(!input.value || window.matchMedia("(hover: hover)").matches)
            input.focus({ preventScroll: true });
    }

    // ---------- Code ----------

    function copyButton(source)
    {
        var button = iconButton("copy", text("copy"), "sd-copy");

        function done()
        {
            button.dataset.done = "";
            button.replaceChildren(icon("check"));
            button.setAttribute("aria-label", text("copied"));

            window.setTimeout(function () {
                delete button.dataset.done;
                button.replaceChildren(icon("copy"));
                button.setAttribute("aria-label", text("copy"));
            }, 1600);
        }

        button.addEventListener("click", function () {
            var code = source().textContent.replace(/\n$/, "");

            // Without a secure connection a browser has no clipboard object.
            if(navigator.clipboard && window.isSecureContext)
                navigator.clipboard.writeText(code).then(done, function () { if(copyBySelection(code)) done(); });
            else if(copyBySelection(code))
                done();
        });

        return button;
    }

    function copyBySelection(code)
    {
        var box = create("textarea", { style: "position: fixed; top: 0; opacity: 0" }), focused = document.activeElement, copied = false;

        box.value = code;
        document.body.append(box);
        box.select();

        try { copied = document.execCommand("copy"); } catch(e) { }

        box.remove();

        if(focused)
            focused.focus();

        return copied;
    }

    // The same example in several languages: tabs, and every example of the page follows the choice.
    function startTabs(groups)
    {
        var chosen = read("localStorage", "language");

        function show(group, language)
        {
            var blocks = Array.from(group.querySelectorAll(":scope > .sd-code")), offered = blocks.some(function (block) { return block.dataset.lang === language; });

            // A group without the language keeps what it shows.
            if(!offered && blocks.some(function (block) { return !block.hidden; }) && group.dataset.ready !== undefined)
                return;

            blocks.forEach(function (block, index) {
                var isShown = offered ? block.dataset.lang === language : index === 0, tab = document.getElementById(block.getAttribute("aria-labelledby"));

                block.hidden = !isShown;
                tab.setAttribute("aria-selected", isShown);
                tab.tabIndex = isShown ? 0 : -1;
            });
        }

        groups.forEach(function (group, number) {
            var blocks = Array.from(group.querySelectorAll(":scope > .sd-code")), bar = create("div", { "class": "sd-tabbar", role: "tablist", "aria-label": text("language") });

            if(blocks.length < 2)
                return;

            blocks.forEach(function (block, index) {
                var id = "sd-tab-" + number + "-" + index, caption = block.querySelector("figcaption"), tab = create("button", { type: "button", role: "tab", id: id }, caption.textContent);

                // The tab says it now; a figure with a caption of its own is no tab panel.
                caption.remove();
                block.id = block.id || id + "-code";
                block.setAttribute("role", "tabpanel");
                block.setAttribute("aria-labelledby", id);
                tab.setAttribute("aria-controls", block.id);
                tab.addEventListener("click", function () {
                    var top = tab.getBoundingClientRect().top;

                    write("localStorage", "language", block.dataset.lang);
                    groups.forEach(function (other) { if(other.dataset.ready !== undefined) show(other, block.dataset.lang); });

                    // Longer or shorter examples above must not move the one that was clicked.
                    window.scrollBy({ top: tab.getBoundingClientRect().top - top, behavior: "instant" });
                });
                bar.append(tab);
            });

            bar.addEventListener("keydown", function (e) {
                var tabs = Array.from(bar.children), at = tabs.indexOf(e.target), step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;

                if(step !== 0 && at >= 0)
                {
                    var target = tabs[(at + step + tabs.length) % tabs.length];

                    e.preventDefault();
                    target.click();
                    target.focus();
                }
            });

            group.prepend(bar);
            show(group, chosen);
            group.dataset.ready = "";
        });
    }

    function startCode()
    {
        startTabs(Array.from(document.querySelectorAll(".sd-tabs")));

        document.querySelectorAll(".sd-code").forEach(function (block) {
            block.append(copyButton(function () { return block.querySelector("code"); }));
        });
    }

    // ---------- Pictures ----------

    // A picture that is shown smaller than it is opens in its own size.
    function startPictures()
    {
        document.querySelectorAll(".sd-image img").forEach(function (picture) {
            function fit()
            {
                if(picture.naturalWidth <= picture.clientWidth * 1.25 || picture.clientWidth === 0 || picture.closest("a"))
                    return;

                var link = create("a", { "class": "sd-enlarge", href: picture.src, title: text("enlarge") });

                picture.replaceWith(link);
                link.append(picture);
            }

            if(picture.complete)
                fit();
            else
                picture.addEventListener("load", fit, { once: true });
        });
    }

    // ---------- Tables and wide code ----------

    function startWide()
    {
        var tables = Array.from(document.querySelectorAll(".sd-table")), codes = Array.from(document.querySelectorAll(".sd-code pre"));

        tables.forEach(function (box) {
            var heads = box.querySelectorAll("thead tr:only-child th"), simple = heads.length > 1 && !box.querySelector("[colspan], [rowspan]");

            // Rows shown as blocks are no table to a screen reader any more, unless they say so.
            if(simple)
            {
                box.dataset.canStack = "";
                box.querySelector("table").setAttribute("role", "table");
                box.querySelectorAll("tr").forEach(function (row) {
                    row.setAttribute("role", "row");
                    Array.from(row.cells).forEach(function (cell, index) {
                        cell.setAttribute("role", cell.tagName === "TD" ? "cell" : row.parentElement.tagName === "THEAD" ? "columnheader" : "rowheader");

                        if(row.parentElement.tagName !== "THEAD" && heads[index] && heads[index].textContent.trim())
                            cell.dataset.label = heads[index].textContent.trim();
                    });
                });
            }
        });

        // What scrolls sideways can be reached with the keyboard.
        function reach(element, wide)
        {
            if(wide)
                element.tabIndex = 0;
            else
                element.removeAttribute("tabindex");
        }

        function measure()
        {
            tables.forEach(function (box) {
                box.classList.remove("sd-stacked");

                var wide = box.scrollWidth > box.clientWidth + 1;

                box.classList.toggle("sd-stacked", wide && box.dataset.canStack !== undefined);
                reach(box, wide && box.dataset.canStack === undefined);
            });
            codes.forEach(function (code) { reach(code, code.scrollWidth > code.clientWidth + 1); });
        }

        if(tables.length + codes.length > 0)
        {
            measure();
            window.addEventListener("resize", measure);
        }
    }

    // ---------- On this page ----------

    function startOnThisPage(box)
    {
        var wide = window.matchMedia("(min-width: 75rem)"), links = Array.from(box.querySelectorAll("a[href^='#']")), pending = false;
        var places = links.map(function (link) { return document.getElementById(decodeURIComponent(link.hash.substring(1))); });

        function fit() { box.open = wide.matches; }

        // The section being read: the last heading above the upper third of the window.
        function mark()
        {
            var current = -1, atEnd = window.innerHeight + window.scrollY >= html.scrollHeight - 2;

            pending = false;
            places.forEach(function (place, index) { if(place && place.getBoundingClientRect().top < window.innerHeight / 3) current = index; });

            if(atEnd && window.scrollY > 0)
                current = links.length - 1;

            links.forEach(function (link, index) {
                if(index === current)
                    link.setAttribute("aria-current", "true");
                else
                    link.removeAttribute("aria-current");
            });
        }

        fit();
        mark();
        wide.addEventListener("change", fit);
        document.addEventListener("scroll", function () { if(!pending) { pending = true; requestAnimationFrame(mark); } }, { passive: true });
    }

    // ---------- Page styles "Portal" and "Shiny Doc": menus in the bar ----------

    // What stands at the top of the contents becomes a menu: a part of the guide with what is in it, all namespaces together.
    // The tree stays for narrow windows, and beside the pages of the second one.
    startContents = function (menu)
    {
        startMenu(menu);

        load("menu/index").then(function (data) {
            var bar = create("nav", { "class": "sd-sections", "aria-label": menu.getAttribute("aria-label") }), here = addressOf(location);
            var words = { en: ["Guide", "API reference", "All topics"], de: ["Leitfaden", "API-Referenz", "Alle Themen"], fr: ["Guide", "R\u00E9f\u00E9rence de l\u2019API", "Tous les sujets"] };
            var names = words[(html.lang || "en").substring(0, 2).toLowerCase()] || words.en, most = 0;
            var path = Array.from(document.querySelectorAll(".sd-crumbs a"), addressOf);
            var isApi = function (entry) { return entry[3] === "N" || /^html\/N_/.test(entry[1]); }, isPart = function (entry) { return Array.isArray(entry[2]) && !isApi(entry); };
            var guide = data.entries.filter(function (entry) { return !isApi(entry); }), spaces = data.entries.filter(isApi), title = names[0], menus = [], drops = [], shown = 0, width = 0;

            // One entry that holds the whole guide is no menu but the guide.
            if(guide.length === 1 && isPart(guide[0]))
            {
                title = guide[0][0];
                guide = (guide[0][1] ? [[guide[0][0], guide[0][1]]] : []).concat(guide[0][2]);
            }

            var pages = guide.filter(function (entry) { return !isPart(entry); });

            if(pages.length > 0)
                menus.push([title, pages]);

            guide.filter(isPart).forEach(function (entry) { menus.push([entry[0], (entry[1] ? [[entry[0], entry[1]]] : []).concat(entry[2])]); });

            most = menus.length + (spaces.length > 0 ? 1 : 0);

            // When not every topic has room for a menu of its own, one more has them all, each under its name: nobody has to know
            // which ones are not in the bar.
            function fill(count)
            {
                var some = menus.slice(), last = spaces.length > 0 ? 1 : 0;

                if(some.length + last > count)
                {
                    some = some.slice(0, Math.max(0, count - last - 1));
                    some.push([names[2], menus.map(function (topic) { return [topic[0], "", topic[1], "topic"]; })]);
                }

                if(last > 0)
                    some.push([names[1], spaces]);

                shown = count;
                drops = [];
                bar.textContent = "";
                some.forEach(function (entry) { bar.append(entry[1].length === 1 && entry[1][0][1] && !Array.isArray(entry[1][0][2]) && !isApi(entry[1][0]) ? linkOf([entry[0], entry[1][0][1]]) : dropOf(entry[0], entry[1])); });

                // One menu says where the page is, the topic's own before the one with all of them: the one with the page itself, else the one with the nearest page above it.
                path.concat(here).reverse().some(function (address) {
                    var found = drops.filter(function (drop) { return address !== "" && drop[1].indexOf(address) >= 0; })[0];

                    if(found)
                        found[0].dataset.here = "";

                    return found !== undefined;
                });
            }

            // As many menus as there is room for beside the logo and the search box; none in a narrow window, which has the tree.
            function fit()
            {
                if(bar.clientWidth === 0)
                    return;

                if(shown < most)
                    fill(most);

                while(shown > 2 && bar.scrollWidth > bar.clientWidth)
                    fill(shown - 1);
            }

            function linkOf(entry)
            {
                return appendName(create("a", { href: linkTo(entry[1]), "aria-current": entry[1] === here ? "page" : null }), entry[0]);
            }

            function dropOf(name, entries)
            {
                var drop = create("details", { "class": "sd-drop" }), list = create("div", { "class": "sd-drop-list" }), columns = create("div"), count = 0, all = [];

                (function add(some, depth, box) {
                    some.forEach(function (entry) {
                        var inside = entry[2], part = box, first = inside && inside[0];

                        count++;
                        all.push(entry[1]);

                        // One of all topics: its name leads to its own page, and it stays together in one column.
                        if(entry[3] === "topic")
                        {
                            box.append(part = create("div", { "class": "sd-drop-topic" }));

                            if(first && first[1] && first[0] === entry[0])
                            {
                                all.push(first[1]);
                                inside = inside.slice(1);
                                part.append(linkOf(first));
                                part.firstChild.classList.add("sd-drop-name");
                            }
                            else
                                part.append(create("p", null, entry[0]));
                        }
                        else
                            part.append(entry[1] ? linkOf(entry) : create("p", null, entry[0]));

                        // What has no page of its own shows what is in it.
                        if(!entry[1] && Array.isArray(inside) && depth < 3)
                            add(inside, depth + 1, part);
                    });
                })(entries, 0, columns);

                if(count > 12)
                    list.dataset.wide = count > 40 ? "3" : "2";

                list.append(columns);

                drop.append(create("summary", null, name), list);
                drop.addEventListener("toggle", function () {
                    if(!drop.open)
                        return;

                    bar.querySelectorAll("details[open]").forEach(function (other) { if(other !== drop) other.open = false; });

                    // The list stays in the window.
                    list.style.left = "";
                    list.style.left = Math.min(0, html.clientWidth - 16 - list.getBoundingClientRect().right) + "px";
                });

                drops.push([drop, all]);

                return drop;
            }

            function close() { bar.querySelectorAll("details[open]").forEach(function (drop) { drop.open = false; }); }

            document.addEventListener("click", function (e) { if(!bar.contains(e.target)) close(); });
            document.addEventListener("keydown", function (e) {
                var open = bar.querySelector("details[open]");

                if(e.key === "Escape" && open)
                {
                    if(open.contains(document.activeElement))
                        open.querySelector("summary").focus();

                    close();
                }
            });

            var header = document.querySelector(".sd-header"), logo = header.querySelector(".sd-logo img");

            fill(most);
            header.querySelector(".sd-brand").after(bar);
            fit();

            // The logo and the fonts can come after the menus.
            if(logo && !logo.complete)
                logo.addEventListener("load", fit);

            if(document.fonts)
                document.fonts.ready.then(fit);

            width = html.clientWidth;
            window.addEventListener("resize", function () {
                if(html.clientWidth === width)
                    return;

                width = html.clientWidth;
                fit();
            });
        }).catch(function () { delete html.dataset.js; });   // Without its data the menu the page came with is there.
    };

    // ---------- Start ----------

    document.addEventListener("DOMContentLoaded", function () {
        var header = document.querySelector(".sd-header"), menu = document.querySelector(".sd-menu"), box = document.querySelector(".sd-header .sd-search, .sd-start .sd-search");
        var page = document.querySelector(".sd-find .sd-search"), contents = document.querySelector(".sd-onpage");

        if(header)
        {
            var theme = iconButton("moon", "", "sd-theme");

            theme.addEventListener("click", switchTheme);
            header.append(theme);
            applyTheme();
        }

        if(menu && header)
            startContents(menu);

        if(box)
            startSearchBox(box);

        if(page)
            startSearchPage(page);

        startCode();
        startWide();
        startPictures();

        if(contents)
            startOnThisPage(contents);

        document.addEventListener("keydown", function (e) {
            if((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k" && (box || page))
            {
                e.preventDefault();
                (box || page).querySelector("input").focus();
                (box || page).querySelector("input").select();
            }
        });
    });
})();
