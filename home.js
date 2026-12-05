// Store buttons on the home page. They say "Coming Soon" (and are not links) until site.js says the listing is public.
(function () {
  var cfg = window.HYF || {};
  var url = {
    play: cfg.PLAY_PUBLIC === true ? cfg.PLAY_URL : "",
    ios: /^[0-9]+$/.test(cfg.APP_STORE_ID || "") ? "https://apps.apple.com/app/id" + cfg.APP_STORE_ID : ""
  };
  Array.prototype.forEach.call(document.querySelectorAll("[data-store]"), function (a) {
    var href = url[a.getAttribute("data-store")];
    if (!href) return;
    a.href = href; a.removeAttribute("aria-disabled"); a.classList.add("live");
  });
})();
