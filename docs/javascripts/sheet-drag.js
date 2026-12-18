/*
 * Phones: the menu is a sheet that rises from the bar at the bottom, and a drag down on its title closes it. The
 * drag starts on the title at its top only (inside a section, that section's), so scrolling the list is untouched. It sets inline !important transforms because
 * the stylesheet's open and closed states are !important. Listening on document survives instant navigation,
 * which swaps the sidebar without a page load.
 *
 * Let go, it closes when it was flicked down or is past half its height, as FinUI's sheets do; a small pull goes back.
 */
(function () {
  var bp = window.matchMedia("(max-width: 76.1875em)");
  var HANDLE = ".md-sidebar--primary .md-nav__title";

  var sheet = null;
  var startY = 0;
  var delta = 0;
  var dragging = false;
  var active = false;
  var moves = []; // where the finger was, and when

  // How fast the finger went over its last 100 ms, in px/ms, down positive. Held still before it was let go: 0.
  function speed(now) {
    var late = moves.filter(function (m) { return now - m.t <= 100; });
    if (late.length < 2) return 0;
    var a = late[0], b = late[late.length - 1];
    return b.t > a.t ? (b.y - a.y) / (b.t - a.t) : 0;
  }

  function drawer() {
    return document.getElementById("__drawer");
  }

  document.addEventListener("touchstart", function (e) {
    if (!bp.matches) return;
    var title = e.target.closest && e.target.closest(HANDLE);
    if (!title) return;
    sheet = title.closest(".md-sidebar--primary");
    if (!sheet) return;
    active = true;
    dragging = false;
    delta = 0;
    startY = e.touches[0].clientY;
    moves = [{ y: startY, t: e.timeStamp }];
    sheet.style.setProperty("transition", "none", "important");
  }, { passive: true });

  document.addEventListener("touchmove", function (e) {
    if (!active || !sheet) return;
    var y = e.touches[0].clientY;
    moves.push({ y: y, t: e.timeStamp });
    delta = Math.max(0, y - startY); // down only
    if (delta > 6) dragging = true;
    if (dragging) {
      e.preventDefault(); // neither the page scrolls nor the title's tap closes it
      sheet.style.setProperty("transform", "translateY(" + delta + "px)", "important");
    }
  }, { passive: false });

  function finish(e) {
    if (!active) return;
    active = false;
    var s = sheet;
    sheet = null;
    if (!s) return;
    s.style.removeProperty("transition");
    if (!dragging) return; // a plain tap closes it the usual way
    if (e && e.cancelable) e.preventDefault();

    var v = speed(e.timeStamp);
    // A touch the browser took (touchcancel) was not let go by anybody, and one thrown back up stays.
    var away = e.type !== "touchcancel" && v >= -0.3 && (delta > s.offsetHeight / 2 || (delta > 24 && v > 0.5));
    if (away) {
      // Flicked, or past half: the rest of the way down, then closed.
      s.style.setProperty("transform", "translateY(100%)", "important");
      var closed = false;
      var done = function (ev) {
        if (ev && ev.propertyName && ev.propertyName !== "transform") return;
        if (closed) return;
        closed = true;
        var d = drawer();
        if (d) d.checked = false;
        s.style.removeProperty("transform");
        s.removeEventListener("transitionend", done);
      };
      s.addEventListener("transitionend", done);
      setTimeout(done, 350); // in case transitionend never comes
    } else {
      s.style.removeProperty("transform"); // a small pull: back up
    }
    dragging = false;
  }

  document.addEventListener("touchend", finish, { passive: false });
  document.addEventListener("touchcancel", finish, { passive: true });
})();

/*
 * Phones: a tap anywhere on the bar's empty space or title opens the menu, not only the small button. The bar's own
 * controls (search, the theme switch, the repository, the version choice, the buttons) keep what they do.
 */
(function () {
  var bp = window.matchMedia("(max-width: 76.1875em)");
  document.addEventListener("click", function (e) {
    if (!bp.matches) return;
    if (!(e.target.closest && e.target.closest(".md-header"))) return;
    if (e.target.closest('a, button, input, label, .md-search, .md-version, [data-md-component="palette"], .md-header__source, .md-tabs')) return;
    var d = document.getElementById("__drawer");
    if (d) d.checked = !d.checked;
  });
})();
