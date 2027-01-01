// A first visit begins in Browncoat, whatever the computer's own mode is. After that the button in the bar decides.
// This file runs before shinydoc.js makes that button, and keeps the choice where shinydoc.js looks for it.
(function () {
    "use strict";

    var site = "ShinyDoc:" + new URL("../", document.currentScript.src).href;

    try {
        if (window.localStorage.getItem(site + "boarded") === null) {
            window.localStorage.setItem(site + "boarded", "1");
            if (window.localStorage.getItem(site + "theme") === null) {
                window.localStorage.setItem(site + "theme", JSON.stringify("dark"));
                document.documentElement.dataset.theme = "dark";
            }
        }
    } catch {
        // Nothing can be kept in this browser: the page follows the computer.
    }
})();

// The link in the bar says where it goes, not only the name of the website.
(function () {
    "use strict";

    for (const link of document.querySelectorAll("a.sd-website")) {
        link.textContent = "Downloads on GitHub";
        link.href += link.href.endsWith("/") ? "releases/latest" : "/releases/latest";
    }
})();
