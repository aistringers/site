// The reader's language. The address of the site ("/", in English) goes to the home page in the language the reader chose
// with the link in the menu or, with no choice, to the first one of the browser's languages that the site has.
// Only from that page: a link to an article, or to a home page with its language in the address, opens as it is.
// The choice stays in this browser (localStorage): no cookie, nothing is sent anywhere.
// Loaded in <head>, before the page is drawn. Without scripts everything stays as it is.
(function () {
  var KEY = "lang";
  // "en=/ it=/it/": there only on the page at "/" (layouts/baseof.html).
  var homes = {};
  (document.currentScript.getAttribute("data-homes") || "").split(" ").forEach(function (pair) {
    var at = pair.indexOf("=");
    if (at > 0) homes[pair.slice(0, at)] = pair.slice(at + 1);
  });

  function saved() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function has(lang) {
    return Object.prototype.hasOwnProperty.call(homes, lang);
  }

  // From one of our own pages the reader is already reading in a language: the browser's does not change it.
  function fromTheBrowser() {
    if (document.referrer.indexOf(location.origin + "/") === 0) return null;
    var wanted = (navigator.languages || [navigator.language || ""]).map(function (tag) {
      return String(tag).toLowerCase().split("-")[0];
    });
    return wanted.filter(has)[0] || null;
  }

  var choice = saved();
  var lang = has(choice) ? choice : fromTheBrowser();
  if (lang && has(lang) && lang !== document.documentElement.lang.split("-")[0]) {
    location.replace(homes[lang] + location.search + location.hash);
    return;
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("a.lang");
    if (!link) return;
    try {
      localStorage.setItem(KEY, link.getAttribute("hreflang"));
    } catch (e) { /* storage blocked: the choice lasts for this page only */ }
  });
})();
