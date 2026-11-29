/* NHẬT KÝ NHÓM 7 · boot */
(function () {
  "use strict";
  var N7 = window.N7, S = window.N7_DATA;
  var page = document.body.getAttribute("data-page") || "home";
  var main = document.getElementById("main");

  N7.pages.chrome(page);
  main.innerHTML = (N7.pages.render[page] || N7.pages.render.home)();
  N7.ui.wirePhotos(document);
  if (page === "docs") N7.pages.checkDocs();

  var TITLES = { "index.html": "Nhóm 7", "thanh-vien.html": "Thành viên", "san-pham.html": "Sản phẩm", "tai-lieu.html": "Tài liệu" };
  function label(href, a) {
    var file = href.split(/[?#]/)[0];
    if (file === "ca-nhan.html") {
      var id = new URLSearchParams(href.split("?")[1] || "").get("m");
      var i = Math.max(0, S.members.findIndex(function (m) { return m.id === id; }));
      return N7.ui.esc(N7.pages.memberName(S.members[i], i)) + "<small>trang cá nhân</small>";
    }
    return N7.ui.esc(TITLES[file] || S.group.diaryTitle) + "<small>lật sang trang mới</small>";
  }

  var motion = N7.motion.init();
  N7.motion.turnSetup(label);

  function start() {
    if (motion) {
      N7.motion.sheets();
      N7.motion.header();
      N7.motion.reveals(document);
      N7.motion.refresh();
      addEventListener("load", N7.motion.refresh);
    }
  }

  function afterIntro() {
    if (page === "profile") {
      var i = N7.pages.currentMemberIndex(), m = S.members[i];
      return N7.badge.mount(m, i, N7.pages.memberName(m, i));
    }
    return Promise.resolve();
  }

  var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  fontsReady.then(function () {
    var first = !N7.loader.seen();
    if (first) {
      N7.motion.stop();
      // the loader always plays at the very top of the diary
      scrollTo(0, 0);
      return N7.loader.run().then(function () { N7.motion.start(); });
    }
    return motion ? N7.motion.arrive() : null;
  }).then(function () {
    // profile: badge first, then reveal the page; elsewhere reveal right away
    if (page === "profile") { N7.motion.stop(); return afterIntro().then(function () { N7.motion.start(); }); }
  }).then(start);
})();
