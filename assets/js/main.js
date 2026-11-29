/* Nhóm 7 — vintage notebook site
   Render nội dung từ data.js, rồi gắn hiệu ứng cuộn (GSAP + ScrollTrigger + Lenis). */
(function () {
  "use strict";
  var S = window.SITE;
  var page = document.body.getAttribute("data-page");
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IMG = "assets/img/";

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pick(arr, i) { return arr[i % arr.length]; }

  var TAPES = ["tape-2", "tape-4", "tape-5", "tape-6", "tape-3"];
  var FOLDERS = ["folder-1", "folder-3", "folder-6", "folder-2", "folder-7", "folder-4", "folder-8", "folder-5"];
  var STICKERS = { compass: "st-1", sextant: "st-10", map: "st-11", chest: "st-12", anchor: "st-13", ship: "st-14",
    watch: "st-15", scroll: "st-2", compassOpen: "st-3", binoculars: "st-4", globe: "st-5", wheel: "st-6",
    lantern: "st-7", star: "st-8", books: "st-9" };

  /* Khung ảnh lấy từ assets. Ảnh thật nằm DƯỚI khung (khung có lỗ trong suốt). */
  function photo(src, opts) {
    opts = opts || {};
    var kind = opts.kind || "polaroid"; // polaroid | stack
    var frame = kind === "stack" ? "photo-2" : "photo-1";
    var fb = opts.fallback ? ' data-fallback="' + esc(opts.fallback) + '"' : "";
    return '<figure class="frame frame--' + kind + (opts.cls ? " " + opts.cls : "") + '"' +
      (opts.anim !== false ? ' data-anim="drop" data-rot="' + (opts.rot || 0) + '"' : "") +
      ' style="--rot:' + (opts.rot || 0) + 'deg">' +
      '<div class="frame__slot"><img class="frame__photo" src="' + esc(src) + '" alt="' + esc(opts.alt || "") + '"' + fb + ' loading="lazy">' +
      '<span class="frame__empty"><b>Chèn ảnh</b><code>' + esc(src) + "</code></span></div>" +
      '<img class="frame__img" src="' + IMG + "frames/" + frame + '.webp" alt="" aria-hidden="true">' +
      (opts.caption ? '<figcaption class="frame__cap">' + esc(opts.caption) + "</figcaption>" : "") +
      "</figure>";
  }

  function sticker(name, style, speed, extra) {
    var file = STICKERS[name] || name;
    var dir = /^(st|collage|letters|leaf)-/.test(file) ? "decor/" : "frames/";
    return '<div class="decor ' + (extra || "") + '" style="' + style + '" data-speed="' + (speed || 0) + '" aria-hidden="true">' +
      '<img src="' + IMG + dir + file + '.webp" alt="" data-anim="pop"></div>';
  }

  function tape(i, style) {
    return '<img class="tape" src="' + IMG + "frames/" + pick(TAPES, i) + '.webp" alt="" aria-hidden="true" data-anim="tape" style="' + (style || "") + '">';
  }

  function heading(kicker, title, cls) {
    return '<header class="sec-head ' + (cls || "") + '">' +
      (kicker ? '<p class="kicker" data-anim="fade">' + esc(kicker) + "</p>" : "") +
      '<h2 class="script-title" data-anim="words">' + esc(title) + "</h2>" +
      '<svg class="scribble" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M2 12 C 60 2, 120 18, 180 9 S 270 4, 298 11" data-anim="draw"/></svg>' +
      "</header>";
  }

  function memberUrl(m) { return "ca-nhan.html?m=" + encodeURIComponent(m.id); }

  /* ---------- chrome: header, footer, curtain ---------- */
  function renderChrome() {
    var nav = [
      ["home", "index.html", "Nhóm"],
      ["members", "thanh-vien.html", "Thành viên"],
      ["product", "san-pham.html", "Sản phẩm"],
      ["docs", "tai-lieu.html", "Tài liệu"]
    ];
    var cur = page === "profile" ? "members" : page;
    var header = document.createElement("header");
    header.className = "site-head";
    header.innerHTML =
      '<img class="site-head__tape" src="' + IMG + 'frames/tape-5.webp" alt="" aria-hidden="true">' +
      '<a class="brand" href="index.html">' + esc(S.group.name) + "</a>" +
      '<button class="nav-toggle" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span class="sr">Menu</span></button>' +
      '<nav id="site-nav" class="site-nav">' + nav.map(function (n) {
        return '<a href="' + n[1] + '"' + (n[0] === cur ? ' aria-current="page"' : "") + ">" + n[2] +
          '<svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M2 6 C 30 1, 60 9, 98 4"/></svg></a>';
      }).join("") + "</nav>" +
      '<div class="progress" aria-hidden="true"><i></i></div>';
    document.body.insertBefore(header, document.body.firstChild);

    var t = $(".nav-toggle", header);
    t.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      t.setAttribute("aria-expanded", open);
    });

    var c = S.contact;
    var footer = document.createElement("footer");
    footer.className = "site-foot";
    footer.innerHTML =
      '<div class="foot-card">' +
      '<img class="foot-card__bg" src="' + IMG + 'frames/parch-2.webp" alt="" aria-hidden="true">' +
      '<div class="foot-card__body">' +
      '<h2 class="script-title" data-anim="words">Liên hệ</h2>' +
      '<ul class="contact" data-anim="stagger">' +
      "<li><span>Điện thoại</span><b>" + esc(c.phone) + "</b></li>" +
      "<li><span>Zalo</span><b>" + esc(c.zalo) + "</b></li>" +
      '<li><span>Email</span><b><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a></b></li>" +
      '<li><span>Facebook</span><b><a href="' + esc(c.facebook.url) + '" target="_blank" rel="noopener">' + esc(c.facebook.label) + "</a></b></li>" +
      "</ul></div></div>" +
      sticker("letters-5", "right:4%;bottom:10%;width:min(220px,32vw)", -0.15, "decor--foot") +
      sticker("compass", "left:3%;top:-40px;width:min(120px,20vw)", 0.2) +
      '<p class="foot-note">© ' + new Date().getFullYear() + " " + esc(S.group.name) + " · viết tay bằng cả tấm lòng</p>";
    document.body.appendChild(footer);

    var curtain = document.createElement("div");
    curtain.className = "curtain";
    curtain.setAttribute("aria-hidden", "true");
    curtain.innerHTML = '<span class="curtain__word">' + esc(S.group.name) + "</span>";
    document.body.appendChild(curtain);

    var bg = document.createElement("div");
    bg.className = "group-bg";
    bg.setAttribute("aria-hidden", "true");
    document.body.insertBefore(bg, document.body.firstChild);
    var probe = new Image();
    probe.onload = function () { bg.style.backgroundImage = "url('" + S.group.photo + "')"; bg.classList.add("is-on"); };
    probe.src = S.group.photo;
  }

  /* ---------- pages ---------- */
  var main = $("#main");

  function renderHome() {
    var g = S.group;
    var html = "";
    html += '<section class="hero">' +
      '<div class="hero__text">' +
      '<p class="kicker" data-anim="fade">Sổ tay giới thiệu · tập 01</p>' +
      '<h1 class="hero__title" data-anim="chars">' + esc(g.name) + "</h1>" +
      '<p class="hero__tag" data-anim="lines">' + esc(g.tagline) + "</p>" +
      '<a class="scroll-cue" href="#gioi-thieu" data-anim="fade"><span>Cuộn xuống</span><i></i></a>' +
      "</div>" +
      '<div class="hero__photo" data-speed="-0.08">' + photo(g.photo, { kind: "stack", rot: -3, alt: "Ảnh nhóm", caption: "Đủ bảy người" }) + "</div>" +
      sticker("collage-2", "left:-5%;bottom:-6%;width:min(220px,24vw)", 0.25, "decor--back") +
      sticker("ship", "right:2%;top:4%;width:min(150px,22vw)", 0.35) +
      sticker("compassOpen", "left:36%;bottom:-2%;width:min(130px,20vw)", -0.2) +
      sticker("leaf-1", "right:38%;top:8%;width:min(110px,16vw)", 0.5, "decor--leaf") +
      "</section>";

    html += '<section class="intro" id="gioi-thieu">' +
      '<div class="sheet" data-anim="rise" data-rot="-1.2">' +
      '<div class="sheet__holes" aria-hidden="true"></div>' +
      heading("Trang 1", "Thông tin nhóm") +
      g.intro.map(function (p) { return '<p class="body-text" data-anim="lines">' + esc(p) + "</p>"; }).join("") +
      "</div>" +
      '<ul class="facts">' + g.facts.map(function (f, i) {
        return '<li class="fact" data-anim="slide" data-dir="' + (i % 2 ? 1 : -1) + '" style="--r:' + (i % 2 ? 1.5 : -1.5) + 'deg">' +
          '<img src="' + IMG + "frames/tag-" + ((i % 5) + 1) + '.webp" alt="" aria-hidden="true">' +
          "<span>" + esc(f.label) + "</span><b>" + esc(f.value) + "</b></li>";
      }).join("") + "</ul>" +
      sticker("star", "right:6%;top:6%;width:min(120px,18vw)", 0.3) +
      sticker("letters-1", "left:-3%;bottom:-6%;width:min(200px,28vw)", -0.2, "decor--back") +
      "</section>";

    html += '<section class="strip" id="thanh-vien">' +
      '<div class="strip__head">' + heading("Trang 2", "Bảy gương mặt") +
      '<p class="body-text" data-anim="lines">Mỗi người một mảnh ghép. Kéo xuống để lật qua từng tấm ảnh, bấm vào ảnh để mở trang riêng.</p></div>' +
      '<div class="strip__viewport"><div class="strip__track">' +
      S.members.map(function (m, i) {
        return '<a class="strip__item" href="' + memberUrl(m) + '" style="--tilt:' + (i % 2 ? 3 : -3) + 'deg">' +
          photo("photos/" + m.id + ".jpg", { rot: 0, anim: false, alt: m.name }) +
          '<span class="strip__name">' + esc(m.name) + "</span><span class=\"strip__role\">" + esc(m.role) + "</span></a>";
      }).join("") +
      '<a class="strip__item strip__more" href="thanh-vien.html"><span class="script-title">Xem tất cả</span><span class="arrow">→</span></a>' +
      "</div></div></section>";

    html += '<section class="tiles">' + heading("Trang 3", "Lật tiếp sổ tay") +
      '<div class="tiles__grid">' +
      tile("san-pham.html", "Sản phẩm", "Bộ phim, hậu trường và những lá thư trao đổi", "pinned-1", -2, "letters-2") +
      tile("tai-lieu.html", "Tài liệu", "Biên bản thành lập, quy tắc và kế hoạch", "pinned-5", 2, "books") +
      "</div></section>";
    main.innerHTML = html;
  }

  function tile(href, title, note, paper, rot, st) {
    return '<a class="tile" href="' + href + '" data-anim="rise" data-rot="' + rot + '">' +
      '<img class="tile__bg" src="' + IMG + "frames/" + paper + '.webp" alt="" aria-hidden="true">' +
      '<span class="tile__body"><span class="script-title">' + esc(title) + "</span><span class=\"tile__note\">" + esc(note) + "</span><span class=\"arrow\">→</span></span>" +
      '<img class="tile__st" src="' + IMG + (STICKERS[st] ? "decor/" + STICKERS[st] : "decor/" + st) + '.webp" alt="" aria-hidden="true">' +
      "</a>";
  }

  function renderMembers() {
    var html = '<section class="page-hero">' +
      '<p class="kicker" data-anim="fade">Hồ sơ · 7 thẻ</p>' +
      '<h1 class="page-title" data-anim="chars">Thành viên</h1>' +
      '<p class="body-text center" data-anim="lines">Mỗi tấm thẻ là một người. Bấm vào thẻ để mở trang cá nhân và đọc blog của người đó.</p>' +
      sticker("binoculars", "left:6%;top:30%;width:min(140px,20vw)", 0.3) +
      sticker("leaf-2", "right:8%;top:18%;width:min(110px,16vw)", 0.6, "decor--leaf") +
      "</section>";
    var deco = ["globe", "anchor", "lantern", "wheel", "sextant", "watch", "map"];
    html += '<section class="roster">' + S.members.map(function (m, i) {
      var side = i % 2 ? "right" : "left";
      return '<article class="row row--' + side + '">' +
        '<a class="badge" href="' + memberUrl(m) + '" data-anim="swing" data-dir="' + (i % 2 ? 1 : -1) + '" style="--r:' + (i % 2 ? 2 : -2) + 'deg">' +
        '<span class="badge__strap" aria-hidden="true"></span>' +
        '<img class="badge__bg" src="' + IMG + "frames/" + pick(FOLDERS, i) + '.webp" alt="" aria-hidden="true">' +
        '<span class="badge__no">No. ' + String(i + 1).padStart(2, "0") + "</span>" +
        '<span class="badge__photo">' + photo("photos/" + m.id + ".jpg", { anim: false, alt: m.name, rot: i % 2 ? 3 : -3 }) + "</span>" +
        '<span class="badge__info"><span class="badge__name">' + esc(m.name) + '</span><span class="badge__role">' + esc(m.role) + "</span>" +
        '<span class="badge__open">Mở hồ sơ →</span></span>' +
        "</a>" +
        '<div class="note" data-anim="rise" data-rot="' + (i % 2 ? -2 : 2) + '">' +
        tape(i, "top:-18px;left:30%;width:46%;--tr:" + (i % 2 ? 4 : -4) + "deg") +
        '<img class="note__bg" src="' + IMG + "frames/paper-" + ((i % 4) + 1) + '.webp" alt="" aria-hidden="true">' +
        '<div class="note__body"><p class="kicker">Giới thiệu sơ</p><p class="note__text">' + esc(m.short) + "</p></div></div>" +
        sticker(pick(deco, i), (side === "left" ? "right:2%;" : "left:2%;") + "top:-8%;width:min(110px,16vw)", 0.25) +
        "</article>";
    }).join("") + "</section>";
    main.innerHTML = html;
  }

  function renderProfile() {
    var id = new URLSearchParams(location.search).get("m");
    var idx = Math.max(0, S.members.findIndex(function (m) { return m.id === id; }));
    var m = S.members[idx];
    var prev = S.members[(idx - 1 + S.members.length) % S.members.length];
    var next = S.members[(idx + 1) % S.members.length];
    document.title = m.name + " · " + S.group.name;
    var main_ = "photos/" + m.id + ".jpg";
    var html = '<section class="profile">' +
      '<div class="profile__card" data-anim="swing" data-dir="-1" style="--r:-2deg">' +
      '<span class="badge__strap" aria-hidden="true"></span>' +
      '<img class="badge__bg" src="' + IMG + "frames/" + pick(FOLDERS, idx) + '.webp" alt="" aria-hidden="true">' +
      '<span class="badge__no">No. ' + String(idx + 1).padStart(2, "0") + "</span>" +
      '<span class="profile__photo">' + photo(main_, { anim: false, alt: m.name, rot: -2 }) + "</span>" +
      "</div>" +
      '<div class="profile__info">' +
      '<p class="kicker" data-anim="fade">Trang cá nhân</p>' +
      '<h1 class="page-title left" data-anim="chars">' + esc(m.name) + "</h1>" +
      '<dl class="tags">' +
      [["Tuổi", m.age], ["Ngày sinh", m.birthday], ["Vai trò", m.role]].map(function (r, i) {
        return '<div class="tagrow" data-anim="slide" data-dir="1" style="--r:' + (i % 2 ? 0.8 : -0.8) + 'deg">' +
          '<img src="' + IMG + "frames/tag-" + (i + 1) + '.webp" alt="" aria-hidden="true"><dt>' + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>";
      }).join("") + "</dl>" +
      '<div class="bio" data-anim="rise" data-rot="1">' +
      '<img class="bio__bg" src="' + IMG + 'frames/parch-1.webp" alt="" aria-hidden="true">' +
      '<p class="bio__text">' + esc(m.bio) + "</p></div>" +
      "</div>" +
      sticker("scroll", "right:-2%;top:-4%;width:min(120px,18vw)", 0.3) +
      "</section>" +
      '<svg class="divider" viewBox="0 0 1200 30" preserveAspectRatio="none" aria-hidden="true"><path d="M4 18 C 200 6, 380 26, 600 14 S 1000 6, 1196 16" data-anim="draw"/></svg>' +
      '<section class="blog">' + heading("Nhật ký", "Blog") +
      '<div class="blog__list">' + (m.blogs || []).map(function (b, i) {
        return '<article class="post" data-anim="rise" data-rot="' + (i % 2 ? 1 : -1) + '">' +
          '<div class="post__avatar">' + photo("photos/" + m.id + "-avatar.jpg", { anim: false, fallback: main_, rot: i % 2 ? 4 : -4, alt: "" }) + "</div>" +
          '<div class="post__paper">' + tape(i + 2, "top:-14px;right:12%;width:28%;--tr:6deg") +
          '<img class="post__bg" src="' + IMG + "frames/" + (i % 2 ? "paper-3" : "paper-2") + '.webp" alt="" aria-hidden="true">' +
          '<div class="post__body"><p class="kicker">' + esc(b.date) + '</p><h3 class="post__title">' + esc(b.title) + '</h3><p class="post__text">' + esc(b.body) + "</p></div></div>" +
          "</article>";
      }).join("") + "</div></section>" +
      '<nav class="pager" aria-label="Thành viên khác">' +
      '<a href="' + memberUrl(prev) + '" data-anim="fade">← ' + esc(prev.name) + "</a>" +
      '<a href="thanh-vien.html" data-anim="fade">Tất cả thành viên</a>' +
      '<a href="' + memberUrl(next) + '" data-anim="fade">' + esc(next.name) + " →</a></nav>";
    main.innerHTML = html;
  }

  function renderProduct() {
    var p = S.product;
    var video = p.youtubeId
      ? '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(p.youtubeId) + '" title="' + esc(p.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>'
      : '<div class="video__empty"><b>Chèn video</b><span>Điền <code>youtubeId</code> trong <code>assets/js/data.js</code></span></div>';
    var link = p.youtubeUrl || (p.youtubeId ? "https://youtu.be/" + p.youtubeId : "");
    var html = '<section class="page-hero">' +
      '<p class="kicker" data-anim="fade">Sản phẩm của nhóm</p>' +
      '<h1 class="page-title" data-anim="chars">Sản phẩm</h1>' +
      '<p class="body-text center" data-anim="lines">' + esc(p.title) + "</p>" +
      sticker("lantern", "left:8%;top:24%;width:min(110px,16vw)", 0.3) +
      sticker("letters-3", "right:6%;top:20%;width:min(90px,13vw)", 0.5) +
      "</section>" +
      '<section class="video">' +
      '<div class="video__frame" data-anim="rise" data-rot="-0.6">' +
      tape(0, "top:-20px;left:-3%;width:22%;--tr:-18deg") + tape(2, "top:-20px;right:-3%;width:22%;--tr:16deg") +
      '<div class="video__screen">' + video + "</div></div>" +
      '<p class="video__alt" data-anim="fade">' + (link ? 'Video không load được? <a href="' + esc(link) + '" target="_blank" rel="noopener">Xem trên YouTube</a>' : "Link YouTube dự phòng sẽ hiện ở đây (điền <code>youtubeUrl</code> trong data.js)") + "</p>" +
      "</section>" +
      '<section class="story">' +
      '<div class="story__paper" data-anim="rise" data-rot="0.8">' +
      '<img class="story__bg" src="' + IMG + 'frames/parch-3.webp" alt="" aria-hidden="true">' +
      '<div class="story__body">' + heading("", "Câu chuyện phía sau") +
      p.intro.map(function (t) { return '<p class="body-text" data-anim="lines">' + esc(t) + "</p>"; }).join("") +
      "</div></div>" +
      sticker("collage-4", "right:-4%;bottom:-10%;width:min(220px,30vw)", -0.2, "decor--back") +
      "</section>" +
      '<section class="poster">' +
      '<div class="poster__frame">' + photo(p.poster, { rot: 2, alt: "Poster phim", caption: "Poster" }) + "</div>" +
      sticker("leaf-3", "left:14%;top:10%;width:min(100px,14vw)", 0.6, "decor--leaf") +
      sticker("watch", "right:16%;bottom:4%;width:min(110px,16vw)", 0.25) +
      "</section>" +
      '<section class="letters">' + heading("Ngay dưới poster", "Những lá thư trao đổi") +
      '<p class="body-text center" data-anim="lines">Những chia sẻ của mọi người về quá trình thực hiện bộ phim.</p>' +
      p.letters.map(function (l, i) {
        return '<article class="letter letter--' + (i % 2 ? "r" : "l") + '">' +
          '<div class="letter__env"><img src="' + IMG + "decor/" + (i % 2 ? "letters-5" : "letters-2") + '.webp" alt="" aria-hidden="true"></div>' +
          '<div class="letter__paper">' +
          '<p class="kicker">Thư số ' + (i + 1) + " · từ " + esc(l.from) + "</p>" +
          '<h3 class="letter__title">' + esc(l.title) + "</h3>" +
          '<ol class="qa">' + l.qa.map(function (x) { return "<li><p class=\"q\">" + esc(x.q) + '</p><p class="a">' + esc(x.a) + "</p></li>"; }).join("") + "</ol>" +
          '<p class="letter__sign">Thân gửi,</p>' +
          "</div></article>";
      }).join("") + "</section>";
    main.innerHTML = html;
  }

  function renderDocs() {
    var html = '<section class="page-hero">' +
      '<p class="kicker" data-anim="fade">Lưu trữ</p>' +
      '<h1 class="page-title" data-anim="chars">Tài liệu</h1>' +
      '<p class="body-text center" data-anim="lines">Bấm vào từng tờ giấy để mở file PDF gốc.</p>' +
      sticker("chest", "left:8%;top:26%;width:min(130px,18vw)", 0.3) +
      sticker("letters-6", "right:6%;top:14%;width:min(150px,20vw)", 0.45) +
      "</section>" +
      '<section class="docs">' + S.documents.map(function (d, i) {
        var rot = [-3, 1.5, -1][i % 3];
        return '<a class="doc" href="' + esc(d.file) + '" target="_blank" rel="noopener" data-anim="drop" data-rot="' + rot + '" style="--rot:' + rot + 'deg">' +
          '<img class="doc__bg" src="' + IMG + "frames/" + pick(["pinned-1", "pinned-5", "pinned-2"], i) + '.webp" alt="" aria-hidden="true">' +
          '<span class="doc__body"><span class="doc__no">' + String(i + 1).padStart(2, "0") + '</span><span class="script-title">' + esc(d.title) + '</span><span class="doc__note">' + esc(d.note) + '</span><span class="doc__open">Mở PDF ↗</span></span></a>';
      }).join("") + "</section>" +
      sticker("leaf-5", "left:4%;bottom:2%;width:min(90px,14vw)", 0.6, "decor--leaf");
    main.innerHTML = html;
  }

  /* ---------- photo placeholders ---------- */
  function wirePhotos() {
    $$(".frame__photo").forEach(function (img) {
      function fail() {
        var fb = img.getAttribute("data-fallback");
        if (fb) { img.removeAttribute("data-fallback"); img.src = fb; var c = img.parentNode.querySelector("code"); if (c) c.textContent = fb; return; }
        img.closest(".frame").classList.add("is-empty");
      }
      img.addEventListener("error", fail);
      img.addEventListener("load", function () { img.closest(".frame").classList.remove("is-empty"); });
      if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) fail();
    });
  }

  /* ---------- motion ---------- */
  function initMotion() {
    var gsap = window.gsap, ST = window.ScrollTrigger;
    if (REDUCED || !gsap || !ST) { document.documentElement.classList.remove("motion"); return; }
    gsap.registerPlugin(ST);
    window.__motionReady = true;
    if (window.SplitText) gsap.registerPlugin(window.SplitText);

    var lenis = null;
    if (window.Lenis) {
      lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true });
      lenis.on("scroll", ST.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(function (a) {
        a.addEventListener("click", function (e) {
          var t = $(a.getAttribute("href"));
          if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -40, duration: 1.4 }); }
        });
      });
    }

    var once = function (el, start) { return { trigger: el, start: start || "top 88%", toggleActions: "play none none none" }; };

    /* headings: words / chars */
    $$('[data-anim="chars"]').forEach(function (el) {
      var split = window.SplitText ? new window.SplitText(el, { type: "chars", mask: "chars" }) : null;
      var targets = split ? split.chars : [el];
      gsap.set(el, { autoAlpha: 1 });
      gsap.from(targets, { yPercent: 110, rotate: 8, duration: 1.1, ease: "expo.out", stagger: 0.045, delay: 0.35, scrollTrigger: once(el, "top 92%") });
    });
    $$('[data-anim="words"]').forEach(function (el) {
      var split = window.SplitText ? new window.SplitText(el, { type: "words", mask: "words" }) : null;
      gsap.set(el, { autoAlpha: 1 });
      gsap.from(split ? split.words : el, { yPercent: 105, duration: 1, ease: "power4.out", stagger: 0.08, scrollTrigger: once(el) });
    });
    $$('[data-anim="lines"]').forEach(function (el) {
      var split = window.SplitText ? new window.SplitText(el, { type: "lines", mask: "lines", linesClass: "ln" }) : null;
      gsap.set(el, { autoAlpha: 1 });
      gsap.from(split ? split.lines : el, { yPercent: 100, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.09, scrollTrigger: once(el) });
    });
    $$('[data-anim="fade"]').forEach(function (el) {
      gsap.fromTo(el, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power2.out", scrollTrigger: once(el, "top 95%") });
    });

    /* paper pieces */
    $$('[data-anim="rise"]').forEach(function (el) {
      var r = parseFloat(el.getAttribute("data-rot") || 0);
      gsap.fromTo(el, { autoAlpha: 0, y: 110, rotate: r * 4 }, { autoAlpha: 1, y: 0, rotate: r, duration: 1.3, ease: "expo.out", scrollTrigger: once(el) });
    });
    $$('[data-anim="drop"]').forEach(function (el) {
      var r = parseFloat(el.getAttribute("data-rot") || 0);
      gsap.fromTo(el, { autoAlpha: 0, y: -70, scale: 1.18, rotate: r - 9 },
        { autoAlpha: 1, y: 0, scale: 1, rotate: r, duration: 1.2, ease: "back.out(1.3)", scrollTrigger: once(el) });
    });
    $$('[data-anim="slide"]').forEach(function (el, i) {
      var d = parseFloat(el.getAttribute("data-dir") || 1);
      var r0 = parseFloat(getComputedStyle(el).getPropertyValue("--r")) || 0;
      gsap.fromTo(el, { autoAlpha: 0, x: 120 * d, rotate: 6 * d }, { autoAlpha: 1, x: 0, rotate: r0, duration: 1.1, ease: "expo.out", delay: (i % 4) * 0.08, scrollTrigger: once(el) });
    });
    /* member badges swing in like a lanyard card — scrubbed to scroll */
    $$('[data-anim="swing"]').forEach(function (el) {
      var d = parseFloat(el.getAttribute("data-dir") || 1);
      gsap.fromTo(el, { autoAlpha: 0, xPercent: 18 * d, rotate: 14 * d, y: 80 },
        { autoAlpha: 1, xPercent: 0, rotate: parseFloat(getComputedStyle(el).getPropertyValue("--r")) || 0, y: 0, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 98%", end: "top 55%", scrub: 0.8 } });
    });
    $$('[data-anim="tape"]').forEach(function (el) {
      gsap.fromTo(el, { scaleX: 0, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: 0.6, ease: "power2.out", delay: 0.45, scrollTrigger: once(el.parentNode) });
    });
    $$('[data-anim="pop"]').forEach(function (el) {
      gsap.fromTo(el, { autoAlpha: 0, scale: 0.4, rotate: -25 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1, ease: "back.out(1.8)", scrollTrigger: once(el, "top 95%") });
    });
    $$('[data-anim="stagger"]').forEach(function (el) {
      gsap.set(el, { autoAlpha: 1 });
      gsap.from(el.children, { autoAlpha: 0, x: -30, duration: 0.7, ease: "power2.out", stagger: 0.1, scrollTrigger: once(el) });
    });
    $$('[data-anim="draw"]').forEach(function (p) {
      var len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len, autoAlpha: 1 });
      gsap.to(p, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: p.closest("svg"), start: "top 92%", end: "top 60%", scrub: 0.6 } });
    });

    /* parallax decor */
    $$("[data-speed]").forEach(function (el) {
      var sp = parseFloat(el.getAttribute("data-speed"));
      if (!sp) return;
      var isLeaf = el.classList.contains("decor--leaf");
      gsap.fromTo(el, { y: function () { return innerHeight * sp * 0.5; }, rotate: 0 },
        { y: function () { return -innerHeight * sp * 0.5; }, rotate: isLeaf ? 140 * Math.sign(sp) : sp * 20, ease: "none",
          scrollTrigger: { trigger: el.parentNode, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
    });

    /* home: horizontal strip */
    var strip = $(".strip");
    if (strip) {
      var mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", function () {
        var track = $(".strip__track", strip), vp = $(".strip__viewport", strip);
        var dist = function () { return Math.max(0, track.scrollWidth - vp.clientWidth); };
        var tw = gsap.to(track, { x: function () { return -dist(); }, ease: "none",
          scrollTrigger: { trigger: strip, start: "top top", end: function () { return "+=" + dist(); }, pin: true, scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1 } });
        $$(".strip__item", track).forEach(function (it) {
          gsap.fromTo(it, { rotate: 0, y: 40 }, { rotate: function () { return getComputedStyle(it).getPropertyValue("--tilt").trim() || 0; }, y: 0, ease: "none",
            scrollTrigger: { trigger: it, containerAnimation: tw, start: "left right", end: "center center", scrub: true } });
        });
      });
    }

    /* product: letters slide out of envelopes, tied to scroll */
    $$(".letter").forEach(function (l) {
      var env = $(".letter__env", l), paper = $(".letter__paper", l);
      var tl = gsap.timeline({ scrollTrigger: { trigger: l, start: "top 85%", end: "top 25%", scrub: 0.8 } });
      tl.fromTo(env, { autoAlpha: 0, y: 120, rotate: -14 }, { autoAlpha: 1, y: 0, rotate: -6, duration: 0.4 })
        .fromTo(paper, { autoAlpha: 0, y: 90, clipPath: "inset(100% 0 0 0)" }, { autoAlpha: 1, y: 0, clipPath: "inset(0% 0 0 0)", duration: 0.6 }, 0.25);
    });

    /* header: hide on scroll down, progress line */
    var head = $(".site-head"), bar = $(".progress i");
    ST.create({ start: 0, end: "max", onUpdate: function (self) {
      if (bar) bar.style.transform = "scaleX(" + self.progress.toFixed(4) + ")";
      if (!head.classList.contains("is-open")) head.classList.toggle("is-hidden", self.direction === 1 && self.scroll() > 140);
    } });

    /* page curtain */
    var curtain = $(".curtain");
    gsap.to(curtain, { yPercent: -100, duration: 1, ease: "expo.inOut", delay: 0.05, onComplete: function () { curtain.style.visibility = "hidden"; } });
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || a.hasAttribute("download")) return;
      var href = a.getAttribute("href") || "";
      if (!/^[\w-]+\.html/.test(href) || /\.pdf$/i.test(href)) return;
      e.preventDefault();
      curtain.style.visibility = "visible";
      gsap.fromTo(curtain, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: "expo.inOut", onComplete: function () { location.href = href; } });
    });
    window.addEventListener("pageshow", function (e) { if (e.persisted) { gsap.set(curtain, { yPercent: -100 }); curtain.style.visibility = "hidden"; } });

    /* refresh after images settle (layout heights change) */
    window.addEventListener("load", function () { ST.refresh(); });
  }

  /* ---------- boot ---------- */
  renderChrome();
  ({ home: renderHome, members: renderMembers, profile: renderProfile, product: renderProduct, docs: renderDocs }[page] || renderHome)();
  wirePhotos();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(initMotion); else initMotion();
})();
