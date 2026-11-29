/* NHẬT KÝ NHÓM 7 · reusable building blocks (photo frames, paper scraps, tape, doodles) */
(function () {
  "use strict";
  var IMG = "assets/img/";

  /* photo frames cut from the asset sheet: [aspect ratio, window polygon] */
  var FRAMES = {
    "pf-1": [0.701, "4.7% 7.9%, 95.3% 7.9%, 95.3% 97.4%, 4.7% 97.4%"],
    "pf-2": [1.1107, "16.4% 7.2%, 92.9% 7.2%, 92.9% 92.1%, 16.4% 92.1%"],
    "pf-3": [0.9367, "7.5% 13.4%, 92.1% 13.4%, 92.1% 92.6%, 7.5% 92.6%"],
    "pf-4": [0.8342, "9.8% 5.1%, 85.3% 8.6%, 79.3% 97.5%, 3.8% 94.0%"],
    "pf-5": [0.9333, "5.0% 11.3%, 94.7% 11.3%, 94.7% 95.0%, 5.0% 95.0%"],
    "pf-6": [0.754, "6.1% 11.9%, 84.6% 11.9%, 84.6% 95.5%, 6.1% 95.5%"],
    "pf-7": [1.551, "8.7% 18.9%, 88.9% 13.5%, 91.0% 89.5%, 10.8% 94.9%"],
    "pf-8": [1.1042, "15.6% 12.7%, 90.9% 12.7%, 90.9% 95.5%, 15.6% 95.5%"],
    "pf-9": [1.5306, "5.0% 14.2%, 86.3% 18.9%, 84.5% 94.9%, 3.2% 90.2%"],
    "pf-10": [0.8148, "12.5% 8.3%, 90.2% 8.3%, 90.2% 97.7%, 12.5% 97.7%"],
    "pf-11": [1.4675, "3.7% 13.7%, 93.6% 7.6%, 96.2% 88.2%, 6.2% 94.3%"],
    "pf-12": [1.726, "7.4% 5.7%, 91.1% 5.7%, 91.1% 94.0%, 7.4% 94.0%"],
    "pf-13": [1.0689, "4.6% 13.1%, 81.0% 13.1%, 81.0% 94.8%, 4.6% 94.8%"],
    "pf-14": [1.4158, "3.7% 14.8%, 96.1% 14.8%, 96.1% 94.9%, 3.7% 94.9%"],
    "pf-15": [1.6054, "3.3% 11.7%, 87.9% 11.7%, 87.9% 94.3%, 3.3% 94.3%"],
    "pf-16": [1.4732, "3.7% 10.7%, 96.1% 10.7%, 96.1% 94.3%, 3.7% 94.3%"],
    "pf-17": [0.9703, "9.6% 7.9%, 94.5% 12.2%, 90.0% 94.5%, 5.1% 90.2%"]
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function filled(v) { return v != null && String(v).trim() !== ""; }

  /* text, or a dotted blank line waiting to be written */
  function txt(v, opts) {
    if (filled(v)) return esc(v);
    var n = (opts && opts.lines) || 0;
    if (n > 1) {
      var s = '<span class="blank-lines" aria-label="Chưa viết">';
      for (var i = 0; i < n; i++) s += '<span class="blank"></span>';
      return s + "</span>";
    }
    return '<span class="blank' + (opts && opts.short ? " blank--short" : "") + '" aria-label="Chưa viết"></span>';
  }

  function photo(src, o) {
    o = o || {};
    var f = FRAMES[o.frame] || FRAMES["pf-5"];
    var name = o.frame && FRAMES[o.frame] ? o.frame : "pf-5";
    var fb = o.fallback ? ' data-fallback="' + esc(o.fallback) + '"' : "";
    return '<figure class="ph ' + (o.cls || "") + '" style="--ar:' + f[0] + (o.style ? ";" + o.style : "") + '"' +
      (o.reveal === false ? "" : ' data-reveal="photo"') + ">" +
      '<div class="ph__win" style="clip-path:polygon(' + f[1] + ')">' +
      (o.inner || '<img class="ph__img" src="' + esc(src) + '" alt="' + esc(o.alt || "") + '"' + fb + ' loading="' + (o.eager ? "eager" : "lazy") + '" decoding="async">') +
      '<div class="ph__empty"><b>' + esc(o.emptyText || "Dán ảnh vào đây") + "</b>" + (src ? "<small>" + esc(src) + "</small>" : "") + "</div>" +
      "</div>" +
      '<img class="ph__frame" src="' + IMG + "frames/" + name + '.webp" alt="" aria-hidden="true">' +
      (o.caption ? '<figcaption class="ph__cap">' + esc(o.caption) + "</figcaption>" : "") +
      "</figure>";
  }

  function scrap(n, inner, o) {
    o = o || {};
    return '<div class="scrap ' + (o.cls || "") + '"' + (o.reveal === false ? "" : ' data-reveal="' + (o.reveal || "paper") + '"') +
      (o.rot != null ? ' data-rot="' + o.rot + '" style="transform:rotate(' + o.rot + 'deg)' + (o.style ? ";" + o.style : "") + '"' : (o.style ? ' style="' + o.style + '"' : "")) + ">" +
      '<img class="scrap__bg" src="' + IMG + "torn/torn-" + n + '.webp" alt="" aria-hidden="true">' +
      '<div class="scrap__body">' + inner + "</div></div>";
  }

  function tape(n, style) {
    return '<img class="tape" src="' + IMG + "tape/" + n + '.webp" alt="" aria-hidden="true" data-reveal="tape" style="' + (style || "") + '">';
  }

  function sticker(name, style, o) {
    o = o || {};
    return '<div class="deco' + (o.live ? " deco--live" : "") + (o.cls ? " " + o.cls : "") + '" style="' + style + '"' + (o.depth ? ' data-depth="' + o.depth + '"' : "") + ' aria-hidden="true">' +
      '<img src="' + IMG + "stickers/" + name + '.webp" alt="" data-reveal="sticker" loading="lazy"></div>';
  }

  function label(text, o) {
    o = o || {};
    return '<span class="label ' + (o.cls || "") + '" style="--r:' + (o.r == null ? -1 : o.r) + "deg" + (o.fs ? ";--fs:" + o.fs : "") + '">' + esc(text) + "</span>";
  }

  function ribbon(n, text, style) {
    var ar = { 1: 3.876, 2: 2.604, 3: 2.813 }[n];
    /* vertical centre of the straight band, measured on each ribbon image */
    var cy = { 1: "33%", 2: "66%", 3: "45%" }[n];
    return '<span class="ribbon" style="--ar:' + ar + ";--cy:" + cy + ";--n:" + Math.max(4, String(text).length) + ";" + (style || "") + '"><img src="' + IMG + "ribbon/ribbon-" + n + '.webp" alt="" aria-hidden="true"><span>' + esc(text) + "</span></span>";
  }

  var D = {
    underline: '<svg class="underline" viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true"><path data-reveal="draw" d="M3 10 C 60 3, 110 14, 170 8 S 260 4, 297 9"/></svg>',
    star: '<svg viewBox="0 0 40 40" aria-hidden="true"><path class="doodle" d="M20 4 L23.5 16 L36 16.5 L26 24 L29.5 36 L20 28.5 L10.5 36 L14 24 L4 16.5 L16.5 16 Z"/></svg>',
    sparkle: '<svg viewBox="0 0 40 40" aria-hidden="true"><path class="doodle-fill" d="M20 2 C21.5 14 26 18.5 38 20 C26 21.5 21.5 26 20 38 C18.5 26 14 21.5 2 20 C14 18.5 18.5 14 20 2 Z"/></svg>',
    heart: '<svg viewBox="0 0 40 36" aria-hidden="true"><path class="doodle doodle--rust" d="M20 32 C 8 23, 3 16, 5 10 C 7 4, 15 3, 20 10 C 25 3, 33 4, 35 10 C 37 16, 32 23, 20 32 Z"/></svg>',
    arrow: '<svg viewBox="0 0 70 40" aria-hidden="true"><path class="doodle" d="M4 6 C 18 30, 40 36, 62 26 M52 20 L63 26 L54 35"/></svg>',
    arrowUp: '<svg viewBox="0 0 70 40" aria-hidden="true"><path class="doodle" d="M6 34 C 20 12, 40 6, 62 12 M52 4 L63 12 L52 19"/></svg>',
    go: '<svg viewBox="0 0 46 16" aria-hidden="true"><path d="M2 8 C 14 6, 28 9, 42 8 M35 2 L43 8 L35 14"/></svg>',
    clip: '<svg class="clip" viewBox="0 0 26 64" aria-hidden="true"><path d="M8 20 V50 a6 6 0 0 0 12 0 V12 a9 9 0 0 0 -18 0 V46"/></svg>',
    divider: '<svg class="divider" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path data-reveal="draw" d="M4 24 C 120 10, 240 34, 380 20 S 620 8, 760 22 S 930 30, 996 16"/><path data-reveal="draw" d="M470 20 l10 -8 l10 8 l-10 8 z"/></svg>'
  };

  function doodle(name, style, o) {
    o = o || {};
    return '<div class="deco" style="' + style + '"' + (o.depth ? ' data-depth="' + o.depth + '"' : "") + ' aria-hidden="true"><div data-reveal="sticker">' + D[name] + "</div></div>";
  }

  function head(kicker, title, o) {
    o = o || {};
    var tag = o.tag || "h2";
    return '<header class="sec-head ' + (o.cls || "") + '">' +
      (kicker ? '<span class="t-label" data-reveal="fade">' + esc(kicker) + "</span>" : "") +
      "<" + tag + ' class="' + (o.size || "t-h2") + '" data-reveal="title">' + esc(title) + "</" + tag + ">" +
      D.underline + "</header>";
  }

  function go(href, text, o) {
    o = o || {};
    return '<a class="go ' + (o.cls || "") + '" href="' + esc(href) + '"' + (o.blank ? ' target="_blank" rel="noopener"' : "") + ">" + esc(text) + D.go + "</a>";
  }
  function goSpan(text, cls) { return '<span class="go ' + (cls || "") + '">' + esc(text) + D.go + "</span>"; }

  function pageNo(n, note) {
    return '<div class="sheet__no" aria-hidden="true"><span>Trang ' + String(n).padStart(2, "0") + "</span>" + (note ? "<b>" + esc(note) + "</b>" : "") + "</div>";
  }

  /* photos that are missing show their frame with a "paste here" note */
  function wirePhotos(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll(".ph__img, .nb__photo img"), function (img) {
      var box = img.closest(".ph") || img.closest(".nb__photo");
      function fail() {
        var fb = img.getAttribute("data-fallback");
        if (fb) {
          img.removeAttribute("data-fallback"); img.src = fb;
          var s = box.querySelector("small"); if (s) s.textContent = fb;
          return;
        }
        box.classList.add("is-empty");
      }
      img.addEventListener("error", fail);
      img.addEventListener("load", function () { box.classList.remove("is-empty"); });
      if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) fail();
    });
  }

  window.N7 = window.N7 || {};
  window.N7.ui = { esc: esc, filled: filled, txt: txt, photo: photo, scrap: scrap, tape: tape, sticker: sticker, label: label,
    ribbon: ribbon, doodle: doodle, head: head, go: go, goSpan: goSpan, pageNo: pageNo, D: D, wirePhotos: wirePhotos, IMG: IMG };
})();
