// minimal theme toggle: persists choice, respects system preference as default
(function () {
  var KEY = "theme";
  var root = document.documentElement;

  function apply(mode) {
    root.classList.toggle("light", mode === "light");
    var btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = mode === "light" ? "dark mode" : "light mode";
  }

  var saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch (e) {}
  var prefersLight =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches;
  apply(saved || (prefersLight ? "light" : "dark"));

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var next = root.classList.contains("light") ? "dark" : "light";
      apply(next);
      try {
        localStorage.setItem(KEY, next);
      } catch (e) {}
    });
  });
})();