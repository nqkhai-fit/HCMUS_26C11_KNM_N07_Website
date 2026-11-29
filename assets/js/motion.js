/* NHẬT KÝ NHÓM 7 · motion language (Readymag-style, scroll-driven)
   paper   : scraps slide up and settle with a slight rotation, as if placed on the page
   photo   : the photo is revealed through its frame window (clip + scale), frame drops in
   title   : Reich headings are stamped in letter by letter
   hand    : handwriting is "written" left to right, line by line
   tape    : washi tape is pulled across
   sticker : stickers pop on with a springy overshoot
   draw    : pen strokes draw themselves while scrolling
   depth   : parallax layers (stickers, frames) move at different speeds
   sheets  : each diary page slides over the previous one, which dims underneath */
(function () {
  "use strict";
  var REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var gsap, ST, lenis = null;
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  function init() {
    gsap = window.gsap; ST = window.ScrollTrigger;
    if (REDUCE || !gsap || !ST) { document.documentElement.classList.remove("motion"); return false; }
    gsap.registerPlugin(ST);
    if (window.SplitText) gsap.registerPlugin(window.SplitText);
    if (window.Lenis) {
      lenis = new window.Lenis({ lerp: .085, smoothWheel: true, wheelMultiplier: .95 });
      lenis.on("scroll", ST.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
    return true;
  }

  function once(el, start) { return { trigger: el, start: start || "top 86%", toggleActions: "play none none none" }; }

  function reveals(root) {
    var R = function (k) { return $$('[data-reveal="' + k + '"]', root); };

    R("title").forEach(function (el) {
      var split = window.SplitText ? new window.SplitText(el, { type: "chars,words", charsClass: "ch" }) : null;
      gsap.set(el, { autoAlpha: 1 });
      if (!split) return gsap.from(el, { autoAlpha: 0, y: 30, duration: .8, scrollTrigger: once(el) });
      gsap.from(split.chars, {
        autoAlpha: 0, scale: 1.7, rotate: function () { return gsap.utils.random(-14, 14); }, y: -10,
        duration: .55, ease: "back.out(2.2)", stagger: { each: .045, from: "start" }, scrollTrigger: once(el, "top 90%")
      });
    });

    R("hand").forEach(function (el) {
      var split = window.SplitText ? new window.SplitText(el, { type: "lines", linesClass: "ln" }) : null;
      gsap.set(el, { autoAlpha: 1 });
      var lines = split ? split.lines : [el];
      gsap.fromTo(lines, { clipPath: "inset(-20% 100% -20% 0)", x: -6 },
        { clipPath: "inset(-20% 0% -20% 0)", x: 0, duration: function (i, t) { return Math.min(1.6, .5 + (t.textContent.length / 60)); }, ease: "power1.inOut", stagger: .28, scrollTrigger: once(el, "top 90%") });
    });

    R("fade").forEach(function (el) {
      gsap.fromTo(el, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .8, ease: "power2.out", scrollTrigger: once(el, "top 94%") });
    });

    R("stagger").forEach(function (el) {
      gsap.set(el, { autoAlpha: 1 });
      gsap.from(el.children, { autoAlpha: 0, y: 30, rotate: function (i) { return i % 2 ? 4 : -4; }, duration: .8, ease: "back.out(1.5)", stagger: .09, scrollTrigger: once(el) });
    });

    R("paper").forEach(function (el) {
      var r = parseFloat(el.getAttribute("data-rot") || 0);
      gsap.fromTo(el, { autoAlpha: 0, y: 120, rotate: r + (r >= 0 ? 7 : -7), transformOrigin: "50% 100%" },
        { autoAlpha: 1, y: 0, rotate: r, duration: 1.25, ease: "expo.out", scrollTrigger: once(el) });
    });

    R("photo").forEach(function (el) {
      var win = el.querySelector(".ph__win"), img = el.querySelector(".ph__img"), frame = el.querySelector(".ph__frame");
      var poly = win.style.clipPath;
      var tl = gsap.timeline({ scrollTrigger: once(el, "top 88%") });
      gsap.set(el, { autoAlpha: 1 });
      tl.fromTo(frame, { autoAlpha: 0, y: -40, scale: 1.08 }, { autoAlpha: 1, y: 0, scale: 1, duration: .9, ease: "power3.out" }, 0)
        .fromTo(win, { clipPath: "inset(50% 50% 50% 50%)" }, { clipPath: poly, duration: 1.1, ease: "power4.inOut", clearProps: "clipPath", onComplete: function () { win.style.clipPath = poly; } }, .25);
      if (img) tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "power3.out" }, .25);
    });

    R("tape").forEach(function (el) {
      gsap.fromTo(el, { autoAlpha: 0, clipPath: "inset(0 100% 0 0)" }, { autoAlpha: .93, clipPath: "inset(0 0% 0 0)", duration: .55, ease: "power2.out", delay: .5, scrollTrigger: once(el.parentNode) });
    });

    R("sticker").forEach(function (el) {
      gsap.fromTo(el, { autoAlpha: 0, scale: .3, rotate: function () { return gsap.utils.random(-40, 40); } },
        { autoAlpha: 1, scale: 1, rotate: 0, duration: 1, ease: "elastic.out(1, .6)", scrollTrigger: once(el, "top 96%") });
    });

    R("draw").forEach(function (p) {
      var len = p.getTotalLength ? p.getTotalLength() : 300;
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len, autoAlpha: 1 });
      gsap.to(p, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: p.closest("svg"), start: "top 94%", end: "top 62%", scrub: .6 } });
    });

    $$("[data-depth]", root).forEach(function (el) {
      var d = parseFloat(el.getAttribute("data-depth")) || 0;
      if (!d) return;
      gsap.fromTo(el, { y: function () { return innerHeight * d * .5; } }, {
        y: function () { return -innerHeight * d * .5; }, ease: "none",
        scrollTrigger: { trigger: el.closest("section, footer") || el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true }
      });
    });

    /* letters unfold out of their envelopes */
    $$("[data-letter]", root).forEach(function (l) {
      var env = l.querySelector(".letter__env"), paper = l.querySelector(".letter__paper");
      gsap.timeline({ scrollTrigger: { trigger: l, start: "top 85%", end: "top 30%", scrub: .8 } })
        .fromTo(env, { autoAlpha: 0, y: 100, rotate: -16 }, { autoAlpha: 1, y: 0, rotate: -5, duration: .35 })
        .fromTo(paper, { autoAlpha: 0, y: 60, rotateX: -70, transformPerspective: 1200 }, { autoAlpha: 1, y: 0, rotateX: 0, duration: .65, ease: "power2.out" }, .2);
    });
  }

  /* diary pages: each sheet sticks once its bottom reaches the viewport bottom,
     the next sheet slides over it and the one underneath dims and sinks a little */
  function sheets() {
    var list = $$("[data-sheet]");
    if (innerWidth < 760) return; // on phones, keep it a simple scroll
    list.forEach(function (s, i) {
      var shade = document.createElement("div"); shade.className = "sheet__shade"; s.appendChild(shade);
      var next = list[i + 1];
      if (!next) return;
      function top() { return Math.min(0, innerHeight - s.offsetHeight); }
      s.style.position = "sticky"; s.style.top = top() + "px"; s.style.zIndex = i + 1;
      next.style.zIndex = i + 2;
      ST.addEventListener("refreshInit", function () { s.style.top = top() + "px"; });
      gsap.timeline({ scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true } })
        .to(s, { scale: .955, rotate: i % 2 ? .6 : -.6, ease: "none" }, 0)
        .to(shade, { opacity: .45, ease: "none" }, 0);
    });
  }

  function header() {
    var head = document.querySelector(".site-head");
    if (!head) return;
    ST.create({ start: 0, end: "max", onUpdate: function (self) {
      if (head.classList.contains("is-menu")) return;
      head.classList.toggle("is-hidden", self.direction === 1 && self.scroll() > 160);
    } });
  }

  /* page turn between pages */
  var turn, page, word;
  function turnSetup(labels) {
    turn = document.querySelector(".turn"); page = turn.querySelector(".turn__page"); word = turn.querySelector(".turn__word");
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a || e.defaultPrevented || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      var href = a.getAttribute("href") || "";
      if (href.charAt(0) === "#") {
        var t = document.querySelector(href);
        if (t) { e.preventDefault(); if (lenis) lenis.scrollTo(t, { offset: -20, duration: 1.4 }); else t.scrollIntoView({ behavior: "smooth" }); }
        return;
      }
      if (!/^[\w-]+\.html/.test(href)) return;
      e.preventDefault();
      if (a.hasAttribute("data-member") && window.N7.badge) window.N7.badge.flag(a.getAttribute("data-member"));
      leave(href, labels(href, a));
    });
    window.addEventListener("pageshow", function (e) { if (e.persisted) { turn.style.visibility = "hidden"; } });
  }
  function leave(href, text) {
    word.innerHTML = text;
    turn.style.visibility = "visible";
    try { sessionStorage.setItem("n7-turn", "1"); } catch (e) { }
    if (!gsap || REDUCE) { location.href = href; return; }
    gsap.fromTo(page, { rotateY: 100, "--curl": .5 }, { rotateY: 0, "--curl": .1, duration: .75, ease: "power3.in", onComplete: function () { location.href = href; } });
  }
  function arrive() {
    // continue the turn: the page lifts away to the left
    try { if (sessionStorage.getItem("n7-turn") !== "1") return Promise.resolve(); sessionStorage.removeItem("n7-turn"); } catch (e) { return Promise.resolve(); }
    return new Promise(function (res) {
      turn.style.visibility = "visible";
      gsap.fromTo(page, { rotateY: 0 }, { rotateY: -110, duration: 1, ease: "power2.inOut", delay: .05, onComplete: function () { turn.style.visibility = "hidden"; res(); } });
      setTimeout(res, 450); // let content start animating while the page is still turning
    });
  }

  window.N7 = window.N7 || {};
  window.N7.motion = {
    init: init, reveals: reveals, sheets: sheets, header: header, turnSetup: turnSetup, arrive: arrive,
    markTurn: function () { try { sessionStorage.setItem("n7-turn", "1"); } catch (e) { } },
    refresh: function () { if (ST) ST.refresh(); },
    lenis: function () { return lenis; }, stop: function () { if (lenis) lenis.stop(); }, start: function () { if (lenis) lenis.start(); }
  };
})();
