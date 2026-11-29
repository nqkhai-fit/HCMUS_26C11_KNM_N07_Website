/* NHẬT KÝ NHÓM 7 · loader: someone sits at the desk and opens the diary.
   Plays once per browser session. No progress bar, no skip. */
(function () {
  "use strict";
  var S = window.N7_DATA, IMG = "assets/img/";
  var KEY = "n7-diary-opened";

  function seen() { try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  function mark() { try { sessionStorage.setItem(KEY, "1"); } catch (e) { /* private mode */ } }

  function markup() {
    var NAV = ["Nhóm", "Thành viên", "Sản phẩm", "Tài liệu"];
    return '<div class="ld__scene">' +
      '<div class="ld__desk"></div><div class="ld__light"></div><div class="ld__dust"></div>' +
      '<div class="ld__stage"><div class="ld__book">' +
      '<div class="ld__shadow"></div>' +
      '<div class="ld__half ld__back"></div>' +
      /* right-hand page (final spread, right side): contents */
      '<div class="ld__half ld__block"><div class="ld__face ld__page">' +
      '<div class="ld__spread-r"><h3>Mục lục</h3><ol>' + NAV.map(function (n, i) { return "<li><em>0" + (i + 1) + "</em>" + n + "</li>"; }).join("") + "</ol></div>" +
      "</div></div>" +
      /* pages that get flipped (last one's back = final left page) */
      leaf(3, '<div class="ld__spread-l"><small>Nhật ký của</small><b>' + S.group.name + '</b><img src="' + IMG + 'stickers/compass.webp" alt=""></div>') +
      leaf(2, '<div class="ld__lines"></div>') +
      leaf(1, '<div class="ld__lines"></div>') +
      /* front cover */
      '<div class="ld__half ld__cover">' +
      '<div class="ld__face ld__leather"><span class="ld__spine"></span>' +
      '<div class="ld__label"><b>' + S.group.diaryTitle.toUpperCase() + "</b><span>kỷ niệm của bảy người</span></div>" +
      '<span class="ld__corner ld__corner--tr"></span><span class="ld__corner ld__corner--br"></span>' +
      '<span class="ld__year">' + S.group.since + "</span></div>" +
      '<div class="ld__face ld__face--back ld__endpaper"><div class="ld__owner"><small>Cuốn sổ này thuộc về</small><span>' + S.group.name + "</span><i></i><small>" + S.group.since + "</small></div></div>" +
      '<span class="ld__band"></span>' +
      "</div>" +
      "</div></div>" +
      '<div class="ld__fade"></div>' +
      "</div>";
    function leaf(n, backInner) {
      return '<div class="ld__half ld__leaf" data-leaf="' + n + '">' +
        '<div class="ld__face ld__page"><div class="ld__lines"></div></div>' +
        '<div class="ld__face ld__face--back ld__page">' + backInner + "</div></div>";
    }
  }

  /* returns a promise that resolves when the loader has finished */
  function run(opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      if (seen() || opts.skip) return resolve(false);
      var gsap = window.gsap;
      var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      var root = document.createElement("div");
      root.className = "ld"; root.setAttribute("role", "status"); root.setAttribute("aria-label", "Đang mở nhật ký");
      root.innerHTML = markup();
      document.body.appendChild(root);
      document.documentElement.classList.add("is-locked");

      var ready = new Promise(function (r) {
        if (document.readyState === "complete") r(); else addEventListener("load", r, { once: true });
        setTimeout(r, 9000); // never hang on a slow asset
      });

      function done() {
        mark();
        document.documentElement.classList.remove("is-locked");
        root.remove();
        resolve(true);
      }

      if (!gsap || reduce) {
        // calm version: show the open spread briefly, then fade
        root.querySelector(".ld__book").style.transform = "rotateX(18deg)";
        Array.prototype.forEach.call(root.querySelectorAll(".ld__cover,.ld__leaf"), function (el) { el.style.transform = "rotateY(-178deg)"; });
        root.querySelector(".ld__band").style.display = "none";
        ready.then(function () {
          setTimeout(function () { root.style.transition = "opacity .5s"; root.style.opacity = "0"; setTimeout(done, 520); }, 700);
        });
        return;
      }

      var q = function (s) { return root.querySelector(s); };
      var book = q(".ld__book"), cover = q(".ld__cover"), band = q(".ld__band"), scene = q(".ld__scene"), shadow = q(".ld__shadow");
      var leaves = [q('[data-leaf="1"]'), q('[data-leaf="2"]'), q('[data-leaf="3"]')];
      var bw = function () { return q(".ld__half").offsetWidth; };

      gsap.set(scene, { scale: 1.12, filter: "blur(7px) brightness(.35)" });
      gsap.set(q(".ld__light"), { opacity: 0 });
      gsap.set(book, { rotateX: 40, rotateZ: -9, x: function () { return -bw() / 2; }, y: 30, z: -40 });
      gsap.set(leaves, { z: function (i) { return 0.4 - i * 0.2; } });

      var tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });
      // sitting down at the desk: eyes adjust, lamp light warms up
      tl.to(scene, { scale: 1, filter: "blur(0px) brightness(1)", duration: 2, ease: "power2.out" }, 0)
        .to(q(".ld__light"), { opacity: 1, duration: 1.6, ease: "power1.out" }, .2)
        // the diary is pulled closer and straightened
        .to(book, { rotateX: 26, rotateZ: -3, y: 0, z: 0, duration: 1.6, ease: "power3.out" }, .6)
        // elastic band slides off the cover
        .to(band, { x: 40, rotateZ: 8, autoAlpha: 0, duration: .7, ease: "power2.in" }, 2.1)
        // cover opens, the book recentres on its spine
        .to(book, { x: 0, rotateZ: 0, rotateX: 20, duration: 1.5 }, 2.6)
        .to(cover, { rotateY: -178, duration: 1.5, ease: "power3.inOut" }, 2.6)
        .to(shadow, { width: function () { return bw() * 2.02; }, left: "0%", duration: 1.5 }, 2.6);
      // pages flutter over one after another
      leaves.forEach(function (lf, i) {
        tl.to(lf, { rotateY: -177 + i * 0.6, duration: 1.05, ease: "power2.inOut" }, 3.55 + i * 0.32);
      });
      tl.addLabel("open", "+=.25");

      tl.eventCallback("onComplete", function () {
        ready.then(function () {
          // lean in towards the page, then the page becomes the website
          var z = gsap.timeline({ onComplete: done });
          z.to(book, { rotateX: 0, scale: 2.6, y: function () { return innerHeight * .08; }, duration: 1.15, ease: "power3.in" }, 0)
            .to(q(".ld__light"), { opacity: .4, duration: 1.1 }, 0)
            .to(q(".ld__fade"), { opacity: 1, duration: .55, ease: "power1.in" }, .65)
            .to(root, { autoAlpha: 0, duration: .5, ease: "power1.out" }, 1.15);
        });
      });
    });
  }

  window.N7 = window.N7 || {};
  window.N7.loader = { run: run, seen: seen, mark: mark };
})();
