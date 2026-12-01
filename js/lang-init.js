/* ==========================================================================
   RAILS Lab — language bootstrap (runs in <head>, before the page paints)
   Default language is Korean. ?lang=en / ?lang=ko in the URL overrides it
   and is remembered for later visits.
   ========================================================================== */
(function () {
  var lang = "ko";
  try {
    var q = new URLSearchParams(window.location.search).get("lang");
    if (q === "en" || q === "ko") {
      lang = q;
      localStorage.setItem("rails-lang", q);
    } else {
      var saved = localStorage.getItem("rails-lang");
      if (saved === "en" || saved === "ko") lang = saved;
    }
  } catch (e) {}
  var html = document.documentElement;
  html.setAttribute("data-lang", lang);
  html.lang = lang;
  var t = document.querySelector("title");
  if (t && t.getAttribute("data-" + lang)) document.title = t.getAttribute("data-" + lang);
})();
