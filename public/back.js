/* Used by the terms and privacy pages. Someone who came from the More tab goes back to it, everyone else to the welcome page */
if (window.location.search === "?from=more") {
  document.querySelector("a.back").href = "./?open=more";
  document.querySelectorAll('a[href="terms.html"], a[href="privacy.html"]').forEach(function (a) { a.href += "?from=more"; });
}
