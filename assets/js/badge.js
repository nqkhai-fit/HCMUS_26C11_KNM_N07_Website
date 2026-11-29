/* NHẬT KÝ NHÓM 7 · member name badge
   Re-designed from thedeo/StudentBadge: a lanyard card clipped to the diary.
   - Clicking a member stores a flag; the profile page then plays the full intro:
     the card drops on its lanyard, swings like a pendulum, gets stamped, and docks.
   - Docked card can be pulled to swing, and the clip toggles it open/closed. */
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
    var el = document.createElement("aside"); el.className = "nb"; el.setAttribute("aria-label", "Thẻ tên thành viên");
    el.innerHTML = markup(m, i, name);
    document.body.appendChild(dim); document.body.appendChild(el);
    U.wirePhotos(el);

    var swing = el.querySelector(".nb__swing"), clamp = el.querySelector(".nb__clamp"), card = el.querySelector(".nb__card");
    var stamp = el.querySelector(".nb__stamp");
    var open = true;

    /* pendulum physics for pulling the card */
    var th = 0, w = 0, target = 0, dragging = false, raf = 0, last = 0;
    function loop(t) {
      var dt = Math.min(.032, (t - (last || t)) / 1000 || .016); last = t;
      var k = dragging ? 60 : 38, c = dragging ? 12 : 3.2;
      w += (-k * (th - target) - c * w) * dt; th += w * dt;
      swing.style.rotate = th.toFixed(3) + "deg";
      if (dragging || Math.abs(th - target) > .02 || Math.abs(w) > .02) raf = requestAnimationFrame(loop);
      else { raf = 0; last = 0; th = target; swing.style.rotate = th + "deg"; }
    }
    function kick() { if (!raf && !reduce) raf = requestAnimationFrame(loop); }
    var x0 = 0;
    card.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      dragging = true; x0 = e.clientX; card.setPointerCapture(e.pointerId); kick();
    });
    card.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = Math.max(-180, Math.min(180, e.clientX - x0));
      target = -dx / 180 * 22;
    });
    function release() { if (!dragging) return; dragging = false; target = 0; kick(); }
    card.addEventListener("pointerup", release); card.addEventListener("pointercancel", release);

    function setOpen(v) {
      open = v; clamp.setAttribute("aria-expanded", v);
      el.classList.toggle("is-collapsed", !v);
      if (!gsap || reduce) { swing.style.display = v ? "" : "none"; return; }
      gsap.to(swing, v
        ? { autoAlpha: 1, y: 0, scale: 1, duration: .7, ease: "back.out(1.6)", onStart: function () { th = -14; w = 0; kick(); } }
        : { autoAlpha: 0, y: -60, scale: .86, duration: .35, ease: "power2.in" });
    }
    var moved = false, cx0 = 0;
    clamp.addEventListener("pointerdown", function (e) { moved = false; cx0 = e.clientX; });
    clamp.addEventListener("pointermove", function (e) { if (Math.abs(e.clientX - cx0) > 6) moved = true; });
    clamp.addEventListener("click", function () { if (!moved) setOpen(!open); });
    el.querySelector(".nb__close").addEventListener("click", function () { setOpen(false); });

    return new Promise(function (resolve) {
      var small = innerWidth < 820;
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
      // full intro after clicking a member
      document.documentElement.classList.add("is-locked");
      dim.classList.add("is-on");
      gsap.set(el, { top: Math.max(0, innerHeight * .08), xPercent: -50 });
      gsap.set(swing, { transformOrigin: "50% 0%" });
      gsap.set(stamp, { autoAlpha: 0, scale: 2.4 });
      var tl = gsap.timeline({ onComplete: function () {
        // fly up to the docked spot, keep the reading view clear
        var from = el.getBoundingClientRect();
        el.classList.add("is-docked"); gsap.set(el, { clearProps: "all" });
        var to = el.getBoundingClientRect();
        document.documentElement.classList.remove("is-locked");
        dim.classList.remove("is-on");
        gsap.fromTo(el, { x: from.left - to.left, y: from.top - to.top, scale: from.width / to.width },
          { x: 0, y: 0, scale: 1, duration: .9, ease: "power3.inOut", transformOrigin: "0 0" });
        gsap.to(dim, { opacity: 0, duration: .6, delay: .2 });
        th = 9; w = 0; kick();
        setTimeout(function () { setOpen(false); resolve(); }, 1100);
      } });
      tl.to(dim, { opacity: 1, duration: .35 }, 0)
        .fromTo(el, { yPercent: -120 }, { yPercent: 0, duration: .9, ease: "back.out(1.1)" }, .1)
        .fromTo(swing, { rotate: -16 }, { keyframes: { rotate: [-16, 11, -6, 3, -1, 0] }, duration: 1.7, ease: "sine.out" }, .2)
        .to(stamp, { autoAlpha: .82, scale: 1, duration: .25, ease: "power4.in" }, 1.35)
        .to(card, { x: 2, y: 2, duration: .05, yoyo: true, repeat: 1 }, 1.6)
        .to({}, { duration: .55 });
    });
  }

  window.N7.badge = { flag: flag, mount: mount };
})();
