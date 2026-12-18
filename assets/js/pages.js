/* NHẬT KÝ NHÓM 7 · page layouts (structure follows information_layout_1 + 2) */
(function () {
  "use strict";
  var S = window.N7_DATA, U = window.N7.ui;
  var esc = U.esc, txt = U.txt, filled = U.filled;
  
  /* câu trả lời dạng hội thoại: mỗi dòng "Tên: lời", tên in đậm */
  function talk(v) {
    if (!filled(v)) return txt(v, { lines: 2 });
    return String(v).split("\n").filter(function (line) { return line.trim() !== ""; }).map(function (line) {
      var m = line.match(/^([^:]{1,20}):\s+([\s\S]*)$/);
      return '<span class="a__line">' + (m ? "<b>" + esc(m[1].trim()) + ":</b> " + esc(m[2].trim()) : esc(line.trim())) + "</span>";
    }).join("");
  }

  var NAV = [
    ["home", "index.html", "Nhóm"],
    ["members", "thanh-vien.html", "Thành viên"],
    ["product", "san-pham.html", "Sản phẩm"],
    ["docs", "tai-lieu.html", "Tài liệu"]
  ];
  var PORTRAITS = ["pf-10", "pf-4", "pf-6", "pf-1", "pf-17", "pf-3", "pf-5"];

  function memberName(m, i) { return filled(m.name) ? m.name : "Thành viên " + String(i + 1).padStart(2, "0"); }
  function memberUrl(m) { return "ca-nhan.html?m=" + encodeURIComponent(m.id); }
  function today() {
    var d = new Date();
    return String(d.getDate()).padStart(2, "0") + "." + String(d.getMonth() + 1).padStart(2, "0") + "." + d.getFullYear();
  }

  /* ---------------- chrome ---------------- */
  function chrome(page) {
    var cur = page === "profile" ? "members" : page;
    var head = document.createElement("header");
    head.className = "site-head";
    head.innerHTML =
      '<a class="brand" href="index.html"><i aria-hidden="true"></i>' + esc(S.group.diaryTitle) + "</a>" +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="tabs"><span aria-hidden="true"></span>Mục lục</button>' +
      '<nav class="tabs" id="tabs" aria-label="Mục lục">' + NAV.map(function (n) {
        return '<a class="tab" href="' + n[1] + '"' + (n[0] === cur ? ' aria-current="page"' : "") + ">" + n[2] + "</a>";
      }).join("") + "</nav>";
    document.body.insertBefore(head, document.body.firstChild);
    var btn = head.querySelector(".menu-btn");
    btn.addEventListener("click", function () {
      var open = head.classList.toggle("is-menu");
      btn.setAttribute("aria-expanded", open);
    });

    var skip = document.createElement("a");
    skip.className = "skip"; skip.href = "#main"; skip.textContent = "Chuyển đến nội dung";
    document.body.insertBefore(skip, document.body.firstChild);

    var c = S.contact;
    var foot = document.createElement("footer");
    foot.className = "foot";
    foot.innerHTML =
      '<div class="foot__card">' +
      U.scrap(9,
        '<span class="t-label">Trang cuối</span>' +
        '<h2 class="t-h2" data-reveal="title">Thông tin liên hệ</h2>' + U.D.underline +
        '<div class="foot__grid" data-reveal="stagger">' +
        item("Số điện thoại", c.phone, c.phone ? "tel:" + c.phone.replace(/\s/g, "") : "") +
        item("Zalo", c.zalo, c.zalo ? "https://zalo.me/" + c.zalo.replace(/\D/g, "") : "") +
        item("Email", c.email, c.email ? "mailto:" + c.email : "") +
        item("Facebook", c.facebook.label, c.facebook.url) +
        "</div>", { rot: -1, cls: "foot__scrap" }) +
      U.sticker("letters-5", "right:-9%;bottom:-16%;width:min(180px,28vw)", { depth: -.12, live: true }) +
      U.sticker("cassette", "left:-10%;top:-12%;width:min(150px,24vw)", { depth: .18, live: true }) +
      "</div>" +
      '<p class="foot__sign">' + esc(S.group.diaryTitle) + " · " + esc(S.group.since) + "</p>";
    document.body.appendChild(foot);

    var turn = document.createElement("div");
    turn.className = "turn"; turn.setAttribute("aria-hidden", "true");
    turn.innerHTML = '<div class="turn__page"><span class="turn__word"></span></div>';
    document.body.appendChild(turn);

    function item(lbl, val, href) {
      var v = filled(val) ? (href ? '<a href="' + esc(href) + '"' + (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(val) + "</a>" : esc(val)) : txt("");
      return '<div class="foot__item"><span class="t-label">' + esc(lbl) + "</span><b>" + v + "</b></div>";
    }
  }

  /* ---------------- HOME ---------------- */
  function home() {
    var g = S.group;
    var h = "";
    h += '<section class="sheet" data-sheet>' +
      '<div class="wrap cover">' +
      '<div class="cover__text">' +
      '<div class="labels" data-reveal="stagger">' + U.label("Nhật ký", { r: -2 }) + U.label("Kỷ niệm của", { r: 1, cls: "label--kraft" }) + "</div>" +
      '<h1 class="cover__title" data-reveal="title"><span class="t-hero">Nhóm</span><span class="t-hero">7</span></h1>' +
      '<p class="cover__line body-copy" data-reveal="hand">Cuốn sổ giữ lại những câu chuyện, kỷ niệm và dấu ấn của bảy thành viên.</p>' +
      U.go("#thong-tin", "Lật trang") +
      "</div>" +
      '<div class="cover__photo" data-depth="-.06">' +
      U.photo(g.photo, { frame: "pf-12", alt: "Ảnh nhóm 7, đủ các thành viên", caption: "Hình ảnh các thành viên nhóm 7", eager: true, emptyText: "Dán ảnh nhóm vào đây" }) +
      '<div class="note-hand" data-reveal="hand"> ' + U.D.arrowUp + "</div>" +
      "</div>" +
      "</div>" +
      U.sticker("compass", "left:2%;bottom:4%;width:min(120px,17vw)", { depth: .22, live: true }) +
      U.sticker("leaf-1", "right:4%;top:8%;width:min(90px,13vw)", { depth: .4 }) +
      U.doodle("sparkle", "left:44%;top:10%;width:26px", { depth: .3 }) +
      U.doodle("star", "left:38%;bottom:14%;width:34px", { depth: .2 }) +
      U.pageNo(1, g.since) +
      "</section>";

    h += '<section class="sheet sheet--kraft about" id="thong-tin" data-sheet>' +
      '<div class="about__bg" aria-hidden="true"><img src="' + esc(g.photo) + '" alt="" onerror="this.remove()"></div>' +
      '<div class="wrap about__grid">' +
      '<div class="about__card" data-reveal="paper" data-rot="-.6">' +
      U.tape(3, "--w:140px;--r:-6deg;left:-30px;top:-14px") + U.tape(6, "--w:120px;--r:8deg;right:-26px;bottom:-12px") +
      U.head("Trang 02", "Thông tin nhóm") +
      g.intro.map(function (p) { return '<p class="body-copy" data-reveal="hand">' + txt(p, { lines: 3 }) + "</p>"; }).join("") +
      "</div>" +
      '<ul class="facts" data-reveal="stagger">' + g.facts.map(function (f, i) {
        return '<li class="fact">' + U.label(f.label, { r: i % 2 ? 1.5 : -1.5, cls: ["", "label--cream", "label--rust", "label--cream"][i % 4] }) + "<b>" + txt(f.value) + "</b></li>";
      }).join("") + "</ul>" +
      "</div>" +
      U.sticker("bookstack", "right:3%;bottom:-3%;width:min(150px,20vw)", { depth: -.15, live: true }) +
      U.doodle("heart", "left:47%;top:7%;width:34px", { depth: .25 }) +
      U.pageNo(2) +
      "</section>";

    h += '<section class="sheet" data-sheet>' +
      '<div class="wrap">' + U.head("Trang 03", "Mục lục") +
      '<div class="index">' +
      idx("thanh-vien.html", "01", "Thành viên", "Hãy cùng khám phá các diễn viên và những chia sẻ của họ về quá trình thực hiện bộ phim.", 1, "einstein", -1.5) +
      idx("san-pham.html", "02", "Sản phẩm", "Xem bộ phim \“Ignorance: Can it be changed?\” và những câu chuyện hậu trường.", 4, "cassette", 1) +
      idx("tai-lieu.html", "03", "Tài liệu", "Biên bản thành lập, quy tắc và kế hoạch của nhóm.", 12, "books", -.8) +
      "</div>" +
      '<div class="faces">' + U.head("", "Những gương mặt", { cls: "center", size: "t-h3" }) +
      '<div class="faces__row" data-reveal="stagger">' + S.members.map(function (m, i) {
        return '<a class="face" href="' + memberUrl(m) + '" data-member="' + esc(m.id) + '" style="--r:' + [-4, 3, -2, 4, -3, 2, -4][i] + 'deg">' +
          U.photo("photos/" + m.id + ".jpg", { frame: ["pf-3", "pf-5", "pf-17", "pf-3", "pf-5", "pf-17", "pf-3"][i], reveal: false, cls: "ph--sm", alt: memberName(m, i), emptyText: "Ảnh" }) +
          "<b>" + esc(memberName(m, i)) + "</b></a>";
      }).join("") + "</div></div>" +
      "</div>" +
      U.sticker("computer", "left:-2%;top:6%;width:min(120px,16vw)", { depth: .2, live: true }) +
      U.pageNo(3) +
      "</section>";
    return h;
  }

  function idx(href, no, title, note, torn, st, r) {
    return '<a class="idx" href="' + href + '" style="--hr:' + (-r) + 'deg">' +
      U.scrap(torn, '<span class="idx__no">' + no + '</span><span class="t-h3">' + esc(title) + "</span><p>" + esc(note) + "</p>" + U.goSpan("Mở trang"), { rot: r }) +
      U.sticker(st, "", {}) + "</a>";
  }

  /* ---------------- MEMBERS ---------------- */
  function members() {
    var h = '<section class="sheet" data-sheet><div class="wrap page-head">' +
      '<div class="labels" data-reveal="stagger">' + U.label("Hồ sơ", { r: -2 }) + U.label("7 trang", { r: 1.5, cls: "label--rust" }) + "</div>" +
      '<h1 class="t-h1" data-reveal="title">Thành viên</h1>' + U.D.underline +
      '<p class="body-copy" data-reveal="hand">Hãy cùng khám phá các diễn viên và những chia sẻ của họ về quá trình thực hiện bộ phim.</p>' +
      "</div>" +
      U.sticker("compass", "left:6%;top:24%;width:min(110px,16vw)", { depth: .3, live: true }) +
      U.sticker("leaf-3", "right:8%;top:16%;width:min(90px,13vw)", { depth: .5 }) +
      U.doodle("arrow", "left:58%;bottom:8%;width:70px", { depth: .2 }) +
      U.pageNo(4) + "</section>";

    var STK = ["books", "computer", "leaf-5", "cassette", "bookstack", "letters-6", "compass"];
    h += '<section class="sheet" data-sheet><div class="wrap roster">' + S.members.map(function (m, i) {
      var name = memberName(m, i);
      return '<a class="mem" href="' + memberUrl(m) + '" data-member="' + esc(m.id) + '">' +
        '<div class="mem__photo" data-depth="' + (i % 2 ? -.05 : .05) + '">' +
        '<span class="mem__no">' + U.label("No. " + String(i + 1).padStart(2, "0"), { cls: i % 2 ? "label--rust" : "", r: i % 2 ? 4 : -5, fs: ".9rem" }) + "</span>" +
        U.photo("photos/" + m.id + ".jpg", { frame: PORTRAITS[i], alt: "Ảnh " + name, style: "transform:rotate(" + (i % 2 ? 2 : -2) + "deg)" }) +
        "</div>" +
        '<div class="mem__note">' +
        U.scrap([11, 6, 2, 15, 9, 10, 14][i],
          '<span class="t-label">Giới thiệu thành viên</span>' +
          '<h2 class="t-h2 mem__name">' + esc(name) + "</h2>" +
          '<span class="mem__role">' + txt(m.role, { short: true }) + "</span>" +
          '<p class="mem__short">' + txt(m.short, { lines: 2 }) + "</p>" +
          U.goSpan("Mở hồ sơ", "mem__open"), { rot: i % 2 ? -1.5 : 1.5 }) +
        "</div>" +
        U.sticker(STK[i], (i % 2 ? "left:-3%;" : "right:-3%;") + "top:-10%;width:min(110px,15vw)", { depth: .25 }) +
        "</a>";
    }).join("") + "</div>" + U.pageNo(5) + "</section>";
    return h;
  }

  /* ---------------- PROFILE ---------------- */
  function profile() {
    var i = currentMemberIndex(), m = S.members[i];
    var name = memberName(m, i);
    document.title = name + " · " + S.group.diaryTitle;
    var prev = S.members[(i - 1 + S.members.length) % S.members.length], next = S.members[(i + 1) % S.members.length];
    var main = "photos/" + m.id + ".jpg";
    var h = '<section class="sheet" data-sheet><div class="wrap prof">' +
      '<div class="prof__photo" data-depth="-.05">' +
      U.photo(main, { frame: PORTRAITS[i], alt: "Ảnh " + name, eager: true, style: "transform:rotate(-2deg)" }) +
      U.ribbon(2, name, "--fs:clamp(1.3rem,2.8vw,2.1rem)") +
      "</div>" +
      '<div class="prof__info">' +
      '<div class="idcard" data-reveal="paper" data-rot="-.8">' + U.tape(4, "--w:130px;--r:4deg;right:30px;top:-16px") +
      '<span class="t-label">Trang cá nhân · No. ' + String(i + 1).padStart(2, "0") + "</span>" +
      '<h1 class="t-h1" data-reveal="title">' + esc(name) + "</h1>" +
      '<dl class="fields" data-reveal="stagger">' +
      field("Tên", filled(m.name) ? m.name : "") + field("Tuổi", m.age) + field("Ngày sinh", m.birthday) + field("Vai trò", m.role, true) +
      "</dl></div>" +
      '<div class="bio">' + U.scrap(15, '<span class="t-label">Miêu tả bản thân</span><p class="body-copy" data-reveal="hand" style="margin-top:.4em">' + txt(m.bio, { lines: 4 }) + "</p>", { rot: .8, cls: "scrap--lined" }) + "</div>" +
      "</div></div>" +
      U.sticker("leaf-1", "right:4%;top:6%;width:min(80px,12vw)", { depth: .4 }) +
      U.pageNo(6, name) + "</section>";

    h += '<section class="sheet sheet--kraft" data-sheet><div class="wrap">' +
      U.head("Nhật ký riêng", "Blog") +
      '<div class="blog">' + (m.blogs || []).map(function (b, k) {
        return '<article class="post">' +
          '<div class="post__ava">' + U.photo("photos/" + m.id + "-avatar.jpg", { frame: "pf-3", fallback: main, alt: "", emptyText: "Ảnh", cls: "ph--sm", style: "transform:rotate(" + (k % 2 ? 4 : -4) + "deg)" }) + "</div>" +
          U.scrap([1, 12, 10][k % 3],
            '<span class="post__date">' + (filled(b.date) ? esc(b.date) : "Ngày ...") + "</span>" +
            '<h3 class="t-h3">' + txt(b.title) + "</h3>" +
            '<p class="body-copy">' + txt(b.body, { lines: 3 }) + "</p>", { rot: k % 2 ? 1 : -1, cls: "scrap--lined" }) +
          "</article>";
      }).join("") + "</div>" +
      '<nav class="pager" aria-label="Thành viên khác">' +
      U.go(memberUrl(prev), "Trước: " + memberName(prev, (i - 1 + S.members.length) % S.members.length)) +
      U.go("thanh-vien.html", "Tất cả thành viên") +
      U.go(memberUrl(next), "Sau: " + memberName(next, (i + 1) % S.members.length)) +
      "</nav></div>" +
      U.sticker("books", "left:3%;bottom:4%;width:min(130px,18vw)", { depth: .2, live: true }) +
      U.pageNo(7) + "</section>";
    return h;

    function field(l, v, wide) { return '<div class="field' + (wide ? " field--wide" : "") + '"><dt>' + esc(l) + "</dt><dd>" + txt(v) + "</dd></div>"; }
  }

  function currentMemberIndex() {
    var id = new URLSearchParams(location.search).get("m");
    return Math.max(0, S.members.findIndex(function (m) { return m.id === id; }));
  }

  /* ---------------- PRODUCT ---------------- */
  function product() {
    var p = S.product;
    var link = p.youtubeUrl || (p.youtubeId ? "https://youtu.be/" + p.youtubeId : "");
    var inner = p.youtubeId
      ? '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(p.youtubeId) + '" title="' + esc(p.title) + '" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>'
      : null;
    var h = '<section class="sheet" data-sheet><div class="wrap">' +
      '<div class="page-head" style="min-height:42vh">' +
      '<div class="labels" data-reveal="stagger">' + U.label("Sản phẩm", { r: -2 }) + U.label("Của nhóm 7", { r: 1.5, cls: "label--kraft" }) + "</div>" +
      '<h1 class="t-h1" data-reveal="title">' + esc(p.title) + "</h1>" + U.D.underline +
      "</div>" +
      '<div class="video" data-depth="-.04">' +
      (inner
        ? U.photo("", { frame: "pf-14", inner: inner, reveal: true })
        : U.photo("", { frame: "pf-14", inner: '<span></span>', emptyText: "Video sẽ hiện ở đây", cls: "is-empty" })) +
      '<p class="video__alt" data-reveal="hand">' + (link
        ? 'Video không load được? <a href="' + esc(link) + '" target="_blank" rel="noopener">Xem trên YouTube</a>'
        : "Link YouTube dự phòng sẽ hiện ở đây.") + "</p>" +
      "</div>" +
      '<div class="story">' +
      '<div data-reveal="paper" data-rot="-2">' + U.sticker("letters-3", "position:relative;width:min(120px,30vw);margin:0 auto", { live: true }) + "</div>" +
      U.scrap(14, '<span class="t-label">Nguồn gốc và quá trình</span><h2 class="t-h3" data-reveal="title" style="margin:.3em 0 .5em">Video này đã ra đời như thế nào</h2>' +
        p.intro.map(function (t) { return '<p class="body-copy" data-reveal="hand">' + txt(t, { lines: 3 }) + "</p>"; }).join(""), { rot: 1, cls: "scrap--lined" }) +
      "</div></div>" +
      U.sticker("cassette", "right:4%;top:12%;width:min(120px,17vw)", { depth: .3, live: true, cls: "deco--m-low" }) +
      U.doodle("sparkle", "left:8%;top:30%;width:28px", { depth: .3 }) +
      U.pageNo(8) + "</section>";

    h += '<section class="sheet sheet--kraft" data-sheet><div class="wrap">' +
      '<div class="poster">' + U.head("Poster", "Poster phim", { cls: "center" }) +
      U.photo(p.poster, { frame: "pf-1", alt: "Poster phim", emptyText: "Dán poster vào đây", style: "transform:rotate(1.5deg)" }) +
      U.sticker("compass", "left:6%;top:30%;width:min(110px,16vw)", { depth: .25, live: true }) +
      U.sticker("leaf-5", "right:10%;bottom:10%;width:min(90px,13vw)", { depth: .45 }) +
      "</div>" +
      '<div class="letters-intro">' + U.head("", "Những lá thư trao đổi", { cls: "center" }) +
      '<p class="body-copy center" data-reveal="hand" style="margin-inline:auto">' + esc(p.lettersIntro) + "</p></div>" +
      '<div class="letters">' + p.letters.map(function (l, k) {
        return '<article class="letter" data-letter>' +
          '<div class="letter__env"><img src="' + U.IMG + "stickers/" + (k % 2 ? "letters-5" : "letters-2") + '.webp" alt="" aria-hidden="true"></div>' +
          '<div class="letter__paper">' + U.tape(k % 2 ? 2 : 5, "--w:110px;--r:" + (k % 2 ? 8 : -8) + "deg;" + (k % 2 ? "left" : "right") + ":30px;top:-14px") +
          '<span class="letter__from">Thư số ' + (k + 1) + ", từ " + esc(l.from) + "</span>" +
          '<h3 class="t-h2">' + esc(l.title) + "</h3>" +
          '<ol class="qa">' + l.qa.map(function (x) { return '<li><p class="q">' + esc(x.q) + '</p><p class="a">' + txt(x.a, { lines: 2 }) + "</p></li>"; }).join("") + "</ol>" +
          '<p class="letter__sign">Thân gửi,<br>' + esc(l.from) + "</p></div></article>";
      }).join("") + "</div>" +
      "</div>" + U.pageNo(9) + "</section>";
    return h;
  }

  /* ---------------- DOCUMENTS ---------------- */
  function docs() {
    var h = '<section class="sheet" data-sheet><div class="wrap">' +
      '<div class="page-head" style="min-height:44vh">' +
      '<div class="labels" data-reveal="stagger">' + U.label("Lưu trữ", { r: -2 }) + U.label("PDF", { r: 2, cls: "label--rust" }) + "</div>" +
      '<h1 class="t-h1" data-reveal="title">Tài liệu</h1>' + U.D.underline +
      '<p class="body-copy" data-reveal="hand">Bấm vào từng tập giấy để mở file PDF gốc.</p></div>' +
      '<div class="docs">' + S.documents.map(function (d, i) {
        var r = [-2.5, 1.5, -1][i % 3];
        return '<a class="doc" href="' + esc(d.file) + '" target="_blank" rel="noopener" data-doc style="--r:' + r + 'deg" data-reveal="paper" data-rot="' + r + '">' +
          U.D.clip +
          '<div class="doc__sheet"><span class="doc__no">' + String(i + 1).padStart(2, "0") + '</span>' +
          '<span class="t-h3">' + esc(d.title) + '</span><span class="doc__note">' + esc(d.note) + '</span><span class="doc__lines" aria-hidden="true"></span>' +
          U.goSpan("Mở PDF", "doc__open") + "</div></a>";
      }).join("") + "</div></div>" +
      U.sticker("bookstack", "left:3%;bottom:6%;width:min(130px,18vw)", { depth: .2, live: true }) +
      U.sticker("computer", "right:4%;top:14%;width:min(120px,17vw)", { depth: .35, live: true }) +
      U.pageNo(10) + "</section>";
    return h;
  }

  /* mark documents whose PDF is not uploaded yet */
  function checkDocs() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-doc]"), function (a) {
      fetch(a.getAttribute("href"), { method: "HEAD" }).then(function (r) {
        if (!r.ok) missing(a);
      }).catch(function () { /* offline / file:// : leave link as is */ });
    });
    function missing(a) {
      a.classList.add("is-missing");
      a.removeAttribute("target");
      a.addEventListener("click", function (e) { e.preventDefault(); });
      a.querySelector(".doc__sheet").insertAdjacentHTML("beforeend", '<span class="stamp" style="--r:-12deg">Sắp cập nhật</span>');
    }
  }

  window.N7.pages = {
    chrome: chrome, render: { home: home, members: members, profile: profile, product: product, docs: docs },
    checkDocs: checkDocs, memberName: memberName, currentMemberIndex: currentMemberIndex
  };
})();
