/* NHẬT KÝ NHÓM 7 · member name badge
   Re-designed from thedeo/StudentBadge: a lanyard card clipped to the diary.
   - Clicking a member stores a flag; the profile page then plays the full intro:
     the card drops on its lanyard, swings and gets stamped, then waits. A click
     (or Enter/Esc) moves on: the card docks and folds into the clip.
   - The card hangs on an elastic strap: drag it up, down, left, right and it
     stretches, squashes and springs back. The clip toggles it open/closed. */
(function () {
  "use strict";
  var S = window.N7_DATA, U = window.N7.ui;
  var KEY = "n7-badge";

  function flag(id) { try { sessionStorage.setItem(KEY, id); } catch (e) { } }
  function takeFlag(id) {
    try { var v = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); return v === id; } catch (e) { return false; }
  }

  function markup(m, i, name) {
    var src = "photos/" + m.id + ".jpg";
    return '<div class="nb__anchor">' +
      '<button class="nb__clamp" type="button" aria-expanded="true" aria-label="Ẩn hoặc hiện thẻ tên">' +
      '<span class="nb__clip"></span><span class="nb__tag">Thẻ thành viên</span><span class="nb__ring"></span></button>' +
      '<div class="nb__swing">' +
      '<div class="nb__straps" aria-hidden="true"><i></i><i></i></div><div class="nb__hook" aria-hidden="true"></div>' +
      '<article class="nb__card" aria-label="Thẻ tên của ' + U.esc(name) + '">' +
      '<span class="nb__slot" aria-hidden="true"></span>' +
      '<button class="nb__close" type="button" aria-label="Ẩn thẻ">×</button>' +
      '<div class="nb__head"><b>' + U.esc(S.group.diaryTitle) + "</b><span>No. " + String(i + 1).padStart(2, "0") + "</span></div>" +
      '<div class="nb__body">' +
      '<div class="nb__photo"><img src="' + U.esc(src) + '" alt="Ảnh ' + U.esc(name) + '"><span>Dán ảnh</span></div>' +
      '<div><div class="nb__over">Thành viên</div><h2 class="nb__name">' + U.esc(name) + "</h2>" +
      '<div class="nb__role">' + U.txt(m.role, { short: true }) + "</div>" +
      '<dl class="nb__facts"><div><dt>Tuổi</dt><dd>' + U.txt(m.age, { short: true }) + "</dd></div><div><dt>Ngày sinh</dt><dd>" + U.txt(m.birthday, { short: true }) + "</dd></div></dl>" +
      "</div></div>" +
      '<div class="nb__foot"><span>N7</span><span class="nb__bars" aria-hidden="true"></span><span>' + U.esc(S.group.since) + "</span></div>" +
      '<span class="stamp nb__stamp" aria-hidden="true">Đã ghi danh</span>' +
      "</article></div></div>";
  }

  function mount(m, i, name) {
    var gsap = window.gsap;
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var full = takeFlag(m.id);

    var dim = document.createElement("div"); dim.className = "nb-dim";
    dim.innerHTML = '<p class="nb-hint" aria-live="polite">Bấm để mở trang nhật ký</p>';
    var el = document.createElement("aside"); el.className = "nb"; el.setAttribute("aria-label", "Thẻ tên thành viên");
    el.innerHTML = markup(m, i, name);
    document.body.appendChild(dim); document.body.appendChild(el);
    U.wirePhotos(el);

    var swing = el.querySelector(".nb__swing"), clamp = el.querySelector(".nb__clamp"), card = el.querySelector(".nb__card");
    var straps = el.querySelector(".nb__straps"), stamp = el.querySelector(".nb__stamp"), hint = dim.querySelector(".nb-hint");
    var open = true, waiting = false;
    // GSAP folds CSS rotate/translate into its own transform the first time it
    // touches an element: let it do that now, before the strap physics writes them.
    if (gsap) gsap.set(swing, { y: 0 });

    /* ---- elastic lanyard: the card is a mass on a stretchy strap ----
       p = card offset from its resting point (px). The strap angle and
       length follow p, a damped spring pulls it back home. */
    var px = 0, py = 0, vx = 0, vy = 0, tx = 0, ty = 0;
    var dragging = false, raf = 0, last = 0;
    function strapLen() { return straps.offsetHeight + 40; }
    function render() {
      var R = strapLen();
      var ang = Math.atan2(px, R + py) * 180 / Math.PI;        // swing angle
      var d = Math.sqrt(px * px + (R + py) * (R + py));          // distance anchor -> card
      var stretch = Math.max(-R * .55, d - R);                   // longer or shorter strap
      swing.style.rotate = (-ang).toFixed(2) + "deg";
      swing.style.setProperty("--stretch", stretch.toFixed(1) + "px");
      swing.style.setProperty("--sy", (1 + stretch / straps.offsetHeight).toFixed(3));
      card.style.rotate = (ang * .25 + vx * .004).toFixed(2) + "deg"; // card lags a little behind the strap
    }
    function loop(t) {
      var dt = Math.min(.032, (t - (last || t)) / 1000 || .016); last = t;
      var k = dragging ? 260 : 70, c = dragging ? 26 : 5.5;
      vx += (-k * (px - tx) - c * vx) * dt; vy += (-k * (py - ty) - c * vy) * dt;
      px += vx * dt; py += vy * dt;
      render();
      if (dragging || Math.abs(px - tx) + Math.abs(py - ty) > .2 || Math.abs(vx) + Math.abs(vy) > .2) raf = requestAnimationFrame(loop);
      else { raf = 0; last = 0; px = tx; py = ty; vx = vy = 0; render(); }
    }
    function kick() { if (!raf && !reduce) raf = requestAnimationFrame(loop); }
    function nudge(x, y, v) { px = x; py = y || 0; vx = v || 0; vy = 0; kick(); }

    var sx = 0, sy = 0, moved = false;
    card.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      dragging = true; moved = false; sx = e.clientX; sy = e.clientY;
      card.setPointerCapture(e.pointerId); kick();
    });
    card.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
      // free in x, rubbery in y: easy to pull down, stiffer to push up
      ty = dy > 0 ? Math.min(220, dy * .75) : Math.max(-strapLen() * .5, dy * .5);
      var reach = (strapLen() + ty) * 1.2;                     // keeps the swing under ~50deg
      tx = Math.max(-reach, Math.min(reach, dx));
    });
    function release() {
      if (!dragging) return;
      dragging = false; tx = 0; ty = 0; kick();
      if (!moved && waiting) proceed();
    }
    card.addEventListener("pointerup", release); card.addEventListener("pointercancel", release);

    function setOpen(v) {
      open = v; clamp.setAttribute("aria-expanded", v);
      el.classList.toggle("is-collapsed", !v);
      if (!gsap || reduce) { swing.style.display = v ? "" : "none"; return; }
      gsap.to(swing, v
        ? { autoAlpha: 1, y: 0, scale: 1, duration: .7, ease: "back.out(1.6)", onStart: function () { nudge(-60, 30, 0); } }
        : { autoAlpha: 0, y: -60, scale: .86, duration: .35, ease: "power2.in" });
    }
    var cmoved = false, cx0 = 0;
    clamp.addEventListener("pointerdown", function (e) { cmoved = false; cx0 = e.clientX; });
    clamp.addEventListener("pointermove", function (e) { if (Math.abs(e.clientX - cx0) > 6) cmoved = true; });
    clamp.addEventListener("click", function () { if (waiting) { proceed(); return; } if (!cmoved) setOpen(!open); });
    el.querySelector(".nb__close").addEventListener("click", function () { if (waiting) proceed(); else setOpen(false); });

    var proceed = function () { };
    return new Promise(function (resolve) {
      function dock() {
        el.classList.add("is-docked");
        setOpen(false);
        resolve();
      }
      if (!gsap || reduce || !full) {
        // direct visit: the card simply hangs in its docked place
        dock();
        if (gsap && !reduce) gsap.from(el, { y: -120, duration: .9, ease: "power3.out", delay: .3 });
        return;
      }

      // full intro after clicking a member: drop, swing, stamp, then wait for a click
      document.documentElement.classList.add("is-locked");
      dim.classList.add("is-on");
      gsap.set(el, { top: Math.max(0, innerHeight * .08), xPercent: -50 });
      gsap.set(stamp, { autoAlpha: 0, scale: 2.4 });
      gsap.set(hint, { autoAlpha: 0, y: 10 });
      gsap.timeline()
        .to(dim, { opacity: 1, duration: .35 }, 0)
        .fromTo(el, { yPercent: -120 }, { yPercent: 0, duration: .9, ease: "back.out(1.1)" }, .1)
        .add(function () { nudge(-90, 60, 0); }, .55)
        .to(stamp, { autoAlpha: .82, scale: 1, duration: .25, ease: "power4.in" }, 1.35)
        .to(card.querySelector(".nb__body"), { x: 2, y: 2, duration: .05, yoyo: true, repeat: 1 }, 1.6)
        .to(hint, { autoAlpha: 1, y: 0, duration: .6, ease: "power2.out" }, 1.9);

      waiting = true;
      function onDim(e) { if (e.target === dim || e.target === hint) proceed(); }
      function onKey(e) { if (e.key === "Enter" || e.key === " " || e.key === "Escape") { e.preventDefault(); proceed(); } }
      dim.addEventListener("click", onDim);
      addEventListener("keydown", onKey);

      proceed = function () {
        if (!waiting) return;
        waiting = false;
        dim.removeEventListener("click", onDim); removeEventListener("keydown", onKey);
        gsap.killTweensOf([el, hint]);
        gsap.to(hint, { autoAlpha: 0, duration: .25 });
        // fly up to the docked spot and fold into the clip, the page is ready to read
        var from = el.getBoundingClientRect();
        el.classList.add("is-docked"); gsap.set(el, { clearProps: "all" });
        var to = el.getBoundingClientRect();
        document.documentElement.classList.remove("is-locked");
        dim.classList.remove("is-on");
        gsap.fromTo(el, { x: from.left - to.left, y: from.top - to.top, scale: from.width / to.width },
          { x: 0, y: 0, scale: 1, duration: .8, ease: "power3.inOut", transformOrigin: "0 0" });
        gsap.to(dim, { opacity: 0, duration: .6, delay: .1, onComplete: function () { dim.remove(); } });
        nudge(50, 0, 0);
        gsap.delayedCall(.55, function () { setOpen(false); resolve(); });
      };
    });
  }

  window.N7.badge = { flag: flag, mount: mount };
})();
