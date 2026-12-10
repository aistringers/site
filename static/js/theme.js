// Light or dark theme chosen by the reader: automatic (follows the device), light, dark.
// The choice stays in this browser (localStorage): no cookie, nothing is sent anywhere.
// Loaded in <head> so that the saved theme applies before the page is drawn.
(function () {
  var KEY = "theme";
  var MODES = ["auto", "light", "dark"];
  var root = document.documentElement;

  function saved() {
    try {
      var value = localStorage.getItem(KEY);
      return MODES.indexOf(value) > 0 ? value : "auto";
    } catch (e) {
      return "auto";
    }
  }

  function apply(mode) {
    if (mode === "auto") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", mode);
  }

  var current = saved();
  apply(current);

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("theme-toggle");
    if (!button) return;
    function show() { button.textContent = button.getAttribute("data-label-" + current); }
    show();
    button.hidden = false;
    button.addEventListener("click", function () {
      current = MODES[(MODES.indexOf(current) + 1) % MODES.length];
      try {
        if (current === "auto") localStorage.removeItem(KEY);
        else localStorage.setItem(KEY, current);
      } catch (e) { /* storage blocked: the choice lasts for this page only */ }
      apply(current);
      show();
    });
  });
})();
