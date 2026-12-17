(function () {
  "use strict";

  var view = document.getElementById("view");
  var backBtn = document.getElementById("backBtn");
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");

  var grades = CONTENT.grades;

  /* ترتيب ثابت: الصف، وبعده المادة، وبعده رقم الوحدة — مش بترتيب الإضافة */
  var LEVEL_ORDER = ["ستة ابتدائي", "خامسة ابتدائي", "رابعة ابتدائي", "أولى إعدادي", "تانية إعدادي", "ثالثة إعدادي", "أولى ثانوي", "تانية ثانوي", "ثالثة ثانوي"];
  var SUBJECT_ORDER = ["علوم", "رياضيات", "عربي", "دراسات", "دراسات اجتماعية", "إنجليزي"];

  function rankOf(list, value) {
    var i = list.indexOf(value);
    return i === -1 ? 99 : i;
  }

  function unitNo(item) {
    var text = String((item && item.title) || "") + " " + String((item && item.id) || "");
    var m = text.match(/الوحدة\s*([٠-٩0-9]+)/) || text.match(/unit([0-9]+)/);
    if (!m) return 99;
    var ar = "٠١٢٣٤٥٦٧٨٩";
    return parseInt(String(m[1]).replace(/[٠-٩]/g, function (c) { return String(ar.indexOf(c)); }), 10) || 99;
  }

  /* المراحل: ابتدائي / إعدادي — الصفوف بتتجمّع تحتها في الرئيسية */
  var STAGE_ORDER = ["ابتدائي", "إعدادي", "ثانوي"];
  function stageOf(g) { return (g && g.stage) || "إعدادي"; }

  grades.sort(function (a, b) { return rankOf(LEVEL_ORDER, a.title) - rankOf(LEVEL_ORDER, b.title); });
  grades.forEach(function (g) {
    g.subjects.sort(function (a, b) { return rankOf(SUBJECT_ORDER, a.title) - rankOf(SUBJECT_ORDER, b.title); });
    g.subjects.forEach(function (s) {
      s.lessons.sort(function (a, b) { return unitNo(a) - unitNo(b); });
    });
  });

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function gradeById(id) { return grades.filter(function (g) { return g.id === id; })[0]; }
  function subjectById(g, id) { return g && g.subjects.filter(function (s) { return s.id === id; })[0]; }
  function lessonById(s, id) { return s && s.lessons.filter(function (l) { return l.id === id; })[0]; }

  function countLessons(g) {
    return g.subjects.reduce(function (n, s) { return n + s.lessons.length; }, 0);
  }
  function plural(n, one, two, many) {
    if (n === 1) return one;
    if (n === 2) return two;
    return many;
  }
  function lessonsLabel(n) {
    return n === 1 ? "درس واحد" : n + " " + plural(n, "درس", "دروس", "دروس");
  }
  function subjectsLabel(n) {
    return n === 1 ? "مادة واحدة" : n + " " + plural(n, "مادة", "مواد", "مواد");
  }

  function allLessons() {
    var out = [];
    grades.forEach(function (g) {
      g.subjects.forEach(function (s) {
        s.lessons.forEach(function (l) {
          out.push({ grade: g, subject: s, lesson: l });
        });
      });
    });
    return out;
  }

  var ICONS = {
    cap: '<path d="M3 9.2 12 5l9 4.2-9 4.2z"/><path d="M7 11.6V16c0 1.4 2.2 2.4 5 2.4s5-1 5-2.4v-4.4"/>',
    flask: '<path d="M9.5 3h5"/><path d="M10.5 3v5.4L6.2 16.8A2.2 2.2 0 0 0 8.1 20h7.8a2.2 2.2 0 0 0 1.9-3.2L13.5 8.4V3"/><path d="M8.2 14.4h7.6"/>',
    book: '<path d="M5 5.6A2.6 2.6 0 0 1 7.6 3H19v15.4H7.6A2.6 2.6 0 0 0 5 21z"/><path d="M5 18.4V5.6"/>',
    atom: '<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="4"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(120 12 12)"/>',
    pen: '<path d="M4 20l4-1 10-10a2.1 2.1 0 0 0-3-3L5 16z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18"/>'
  };
  function iconHTML(name) {
    if (!name) return "";
    if (ICONS[name]) return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + "</svg>";
    return '<span class="emoji">' + esc(name) + "</span>";
  }

  var CHEV = '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l-6 6 6 6"/></svg>';
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  var GO = '<svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l-6 6 6 6"/></svg>';

  function embedUrl(url) {
    var m = String(url || "").match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([A-Za-z0-9_-]{11})/);
    return m ? "https://www.youtube.com/embed/" + m[1] + "?rel=0&modestbranding=1&playsinline=1" : "";
  }

  function thumbFor(lesson) {
    if (lesson.poster) return lesson.poster;
    if (lesson.images && lesson.images.length) return lesson.images[0].src;
    return "assets/poster.jpg";
  }

  /* ---------- screens ---------- */
  function stageGroups() {
    var seen = {};
    var order = STAGE_ORDER.slice();
    grades.forEach(function (g) {
      var st = stageOf(g);
      if (order.indexOf(st) === -1 && !seen["_" + st]) { seen["_" + st] = 1; order.push(st); }
    });
    return order.map(function (st) {
      return {
        stage: st,
        grades: grades.filter(function (g) { return stageOf(g) === st && countLessons(g) > 0; })
      };
    }).filter(function (group) { return group.grades.length > 0; });
  }

  function gradeCard(g) {
    return (
      '<a class="card" href="#/grade/' + esc(g.id) + '">' +
        '<span class="tile">' + iconHTML(g.icon || "cap") + "</span>" +
        "<h3>" + esc(g.title) + "</h3>" +
        '<p class="sub">' + esc(g.subtitle || "") + "</p>" +
        '<span class="count">' + esc(subjectsLabel(g.subjects.length)) + " · " + esc(lessonsLabel(countLessons(g))) + "</span>" +
        CHEV +
      "</a>"
    );
  }

  function homeScreen() {
    var groups = stageGroups();
    if (groups.length > 1) {
      var sections = groups.map(function (group) {
        return (
          '<div class="section-head"><h2>' + esc(group.stage) + "</h2><span>" +
            esc(group.grades.length === 1 ? "صف واحد" : group.grades.length + " صفوف") + "</span></div>" +
          '<div class="grid">' + group.grades.map(gradeCard).join("") + "</div>"
        );
      }).join("");
      return (
        '<section class="screen">' +
          '<div class="hero">' +
            "<h1>أهلاً بيك، <em>نبدأ؟</em></h1>" +
            "<p>اختار صفك، وبعدها المادة، وهتلاقي الدروس جاهزة.</p>" +
          "</div>" +
          sections +
        "</section>"
      );
    }
    var cards = grades.map(function (g) {
      return (
        '<a class="card" href="#/grade/' + esc(g.id) + '">' +
          '<span class="tile">' + iconHTML(g.icon || "cap") + "</span>" +
          "<h3>" + esc(g.title) + "</h3>" +
          '<p class="sub">' + esc(g.subtitle || "") + "</p>" +
          '<span class="count">' + esc(subjectsLabel(g.subjects.length)) + " · " + esc(lessonsLabel(countLessons(g))) + "</span>" +
          CHEV +
        "</a>"
      );
    }).join("");

    return (
      '<section class="screen">' +
        '<div class="hero">' +
          "<h1>أهلاً بيك، <em>نبدأ؟</em></h1>" +
          "<p>اختار صفك، وبعدها المادة، وهتلاقي الدروس جاهزة.</p>" +
        "</div>" +
        '<div class="section-head"><h2>الصفوف</h2><span>' + esc(grades.length === 1 ? "صف واحد" : grades.length + " صفوف") + "</span></div>" +
        '<div class="grid">' + cards + "</div>" +
      "</section>"
    );
  }

  function gradeScreen(g) {
    var cards = g.subjects.map(function (s) {
      return (
        '<a class="card" href="#/grade/' + esc(g.id) + "/" + esc(s.id) + '">' +
          '<span class="tile">' + iconHTML(s.icon || "book") + "</span>" +
          "<h3>" + esc(s.title) + "</h3>" +
          '<p class="sub">' + esc(s.subtitle || "") + "</p>" +
          '<span class="count">' + esc(lessonsLabel(s.lessons.length)) + "</span>" +
          CHEV +
        "</a>"
      );
    }).join("");

    return (
      '<section class="screen">' +
        '<div class="hero">' +
          "<h1>" + esc(g.title) + "</h1>" +
          "<p>" + esc(g.subtitle || "") + " · " + esc(subjectsLabel(g.subjects.length)) + "</p>" +
        "</div>" +
        '<div class="section-head"><h2>المواد</h2><span>' + esc(lessonsLabel(countLessons(g))) + "</span></div>" +
        '<div class="grid">' + (cards || '<p class="empty">مفيش مواد لسه.</p>') + "</div>" +
      "</section>"
    );
  }

  function subjectScreen(g, s) {
    var rows = s.lessons.map(function (l) {
      return (
        '<a class="row" href="#/grade/' + esc(g.id) + "/" + esc(s.id) + "/" + esc(l.id) + '">' +
          '<span class="thumb"><img src="' + esc(thumbFor(l)) + '" alt="" loading="lazy"><span class="play">' + PLAY + "</span></span>" +
          '<span class="body"><h3>' + esc(l.title) + "</h3><p>" + esc(l.meta || "") + "</p></span>" +
          GO +
        "</a>"
      );
    }).join("");

    return (
      '<section class="screen">' +
        '<div class="hero">' +
          "<h1>" + esc(s.title) + "</h1>" +
          "<p>" + esc(g.title) + " · " + esc(lessonsLabel(s.lessons.length)) + "</p>" +
        "</div>" +
        '<div class="section-head"><h2>الدروس</h2><span>' + esc(s.lessons.length === 1 ? "درس واحد" : s.lessons.length + " دروس") + "</span></div>" +
        '<div class="rows">' + (rows || '<p class="empty">مفيش دروس لسه.</p>') + "</div>" +
      "</section>"
    );
  }

  function lessonScreen(g, s, l) {
    var gallery = (l.images || []).map(function (img, i) {
      return '<button type="button" data-img="' + i + '"><img src="' + esc(img.src) + '" alt="' + esc(img.alt || "") + '" loading="lazy"></button>';
    }).join("");

    var pdfBtn = l.pdf && l.pdf.url
      ? '<a class="btn btn-primary" href="' + esc(l.pdf.url) + '" target="_blank" rel="noopener" download>' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v10"/><path d="M8 11l4 4 4-4"/><path d="M5 19h14"/></svg>' +
          esc(l.pdf.label || "تحميل الملف") +
        "</a>"
      : "";

    var videoBlock = "";
    if (l.embed) {
      videoBlock = '<div class="player"><iframe src="' + esc(embedUrl(l.embed)) + '" title="' + esc(l.title) + '"' +
        ' allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"' +
        ' referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>';
    } else if (l.video) {
      videoBlock = '<div class="player"><video id="lessonVideo" src="' + esc(l.video) + '" poster="' + esc(l.poster || "") +
        '" controls playsinline preload="metadata" controlsList="nodownload" x-webkit-airplay="allow"></video></div>';
    }

    return (
      '<section class="screen" data-lesson="' + esc(l.id) + '">' +
        videoBlock +
        '<div class="crumbs">' + esc(g.title) + " · " + esc(s.title) + "</div>" +
        '<h1 class="lesson-title">' + esc(l.title) + "</h1>" +
        '<p class="lesson-desc">' + esc(l.description || "") + "</p>" +
        '<div class="actions">' + pdfBtn +
          (gallery
            ? '<button type="button" class="btn btn-ghost" id="jumpGallery">' +
                '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="3"/><circle cx="8.6" cy="9.8" r="1.7"/><path d="M4 17.2l4.8-4.6 3.4 3.2 2.6-2.4L20 18"/></svg>' +
                "صور من الدرس" +
              "</button>"
            : "") +
        "</div>" +
        (gallery
          ? '<div class="section-head" id="galleryAnchor"><h2>صور من الدرس</h2><span>' + esc((l.images || []).length + " صور") + "</span></div>" +
            '<div class="gallery' + ((l.images || []).length === 1 ? " single" : "") + '">' + gallery + "</div>"
          : "") +
      "</section>"
    );
  }

  function lessonsScreen() {
    var items = allLessons();
    var groups = "";
    grades.forEach(function (g) {
      g.subjects.forEach(function (s) {
        if (!s.lessons.length) return;
        var rows = s.lessons.map(function (l) {
          return (
            '<a class="row" href="#/grade/' + esc(g.id) + "/" + esc(s.id) + "/" + esc(l.id) + '">' +
              '<span class="thumb"><img src="' + esc(thumbFor(l)) + '" alt="" loading="lazy"><span class="play">' + PLAY + "</span></span>" +
              '<span class="body"><h3>' + esc(l.title) + "</h3><p>" + esc(g.title) + " · " + esc(s.title) + "</p></span>" +
              GO +
            "</a>"
          );
        }).join("");
        groups +=
          '<div class="section-head"><h2>' + esc(s.title) + "</h2><span>" + esc(g.title) + "</span></div>" +
          '<div class="rows">' + rows + "</div>";
      });
    });

    return (
      '<section class="screen">' +
        '<div class="hero"><h1>كل الدروس</h1><p>' + esc(lessonsLabel(items.length)) + " متاحة دلوقتي، وبتزيد.</p></div>" +
        (groups || '<p class="empty">مفيش دروس لسه.</p>') +
      "</section>"
    );
  }

  function searchScreen() {
    return (
      '<section class="screen">' +
        '<div class="hero"><h1>دوّر على درس</h1><p>اكتب اسم الدرس أو المادة.</p></div>' +
        '<div class="searchbox">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>' +
          '<input id="searchInput" type="search" placeholder="اكتب هنا…" autocomplete="off" enterkeyhint="search">' +
        "</div>" +
        '<div id="searchResults"></div>' +
      "</section>"
    );
  }

  function renderSearchResults(q) {
    var box = document.getElementById("searchResults");
    if (!box) return;
    var term = (q || "").trim().toLowerCase();
    if (!term) {
      box.innerHTML = '<p class="empty">اكتب كلمة وهتلاقي الدرس.</p>';
      return;
    }
    var hits = allLessons().filter(function (it) {
      return (
        it.lesson.title.toLowerCase().indexOf(term) !== -1 ||
        it.subject.title.toLowerCase().indexOf(term) !== -1 ||
        it.grade.title.toLowerCase().indexOf(term) !== -1 ||
        (it.lesson.description || "").toLowerCase().indexOf(term) !== -1
      );
    });
    if (!hits.length) {
      box.innerHTML = '<p class="empty">مفيش نتايج للكلمة دي.</p>';
      return;
    }
    box.innerHTML = '<div class="rows">' + hits.map(function (it) {
      return (
        '<a class="row" href="#/grade/' + esc(it.grade.id) + "/" + esc(it.subject.id) + "/" + esc(it.lesson.id) + '">' +
          '<span class="thumb"><img src="' + esc(thumbFor(it.lesson)) + '" alt="" loading="lazy"><span class="play">' + PLAY + "</span></span>" +
          '<span class="body"><h3>' + esc(it.lesson.title) + "</h3><p>" + esc(it.grade.title) + " · " + esc(it.subject.title) + "</p></span>" +
          GO +
        "</a>"
      );
    }).join("") + "</div>";
  }

  function aboutScreen() {
    var a = CONTENT.app;
    return (
      '<section class="screen">' +
        '<div class="hero"><h1>عن التطبيق</h1><p>' + esc(a.tagline || "") + "</p></div>" +
        '<div class="about-card"><h2>' + esc(a.name) + "</h2><p>" + esc(a.about) + "</p></div>" +
        '<div class="about-card" style="margin-top:12px">' +
          '<div class="kv"><b>الإصدار</b><span>' + esc(a.version) + "</span></div>" +
          '<div class="kv"><b>المحتوى</b><span>' + esc(lessonsLabel(allLessons().length)) + "</span></div>" +
          '<div class="kv"><b>المكتبة على الويب</b><span><a href="' + esc(a.libraryUrl) + '" target="_blank" rel="noopener" style="color:var(--yellow)">افتح</a></span></div>' +
        "</div>" +
      "</section>"
    );
  }

  /* ---------- router ---------- */
  function parseHash() {
    var h = (location.hash || "#/").replace(/^#/, "");
    var parts = h.split("/").filter(Boolean);
    return parts;
  }

  function setActiveTab(name) {
    tabs.forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-tab") === name);
    });
  }

  function render() {
    var p = parseHash();
    var html = "";
    var tab = "home";
    var showBack = false;

    if (!p.length) {
      html = homeScreen();
    } else if (p[0] === "lessons") {
      html = lessonsScreen(); tab = "lessons";
    } else if (p[0] === "search") {
      html = searchScreen(); tab = "search";
    } else if (p[0] === "about") {
      html = aboutScreen(); tab = "about";
    } else if (p[0] === "grade") {
      var g = gradeById(p[1]);
      if (!g) { html = homeScreen(); }
      else if (p.length === 2) { html = gradeScreen(g); showBack = true; }
      else {
        var s = subjectById(g, p[2]);
        if (!s) { html = gradeScreen(g); showBack = true; }
        else if (p.length === 3) { html = subjectScreen(g, s); showBack = true; }
        else {
          var l = lessonById(s, p[3]);
          html = l ? lessonScreen(g, s, l) : subjectScreen(g, s);
          showBack = true;
        }
      }
    } else {
      html = homeScreen();
    }

    view.innerHTML = html;
    view.scrollTop = 0;
    backBtn.hidden = !showBack;
    setActiveTab(tab);

    var input = document.getElementById("searchInput");
    if (input) {
      input.addEventListener("input", function () { renderSearchResults(input.value); });
      renderSearchResults("");
    }

    var jump = document.getElementById("jumpGallery");
    if (jump) {
      jump.addEventListener("click", function () {
        var anchor = document.getElementById("galleryAnchor");
        if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    var gallery = view.querySelector(".gallery");
    if (gallery) {
      gallery.addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-img]");
        if (!btn) return;
        var idx = Number(btn.getAttribute("data-img"));
        var lessonEl = view.querySelector("[data-lesson]");
        var lessonId = lessonEl ? lessonEl.getAttribute("data-lesson") : null;
        var imgs = findLessonImages(lessonId);
        if (imgs[idx]) openLightbox(imgs[idx].src, imgs[idx].alt);
      });
    }
  }

  function findLessonImages(lessonId) {
    var found = [];
    grades.forEach(function (g) {
      g.subjects.forEach(function (s) {
        s.lessons.forEach(function (l) {
          if (l.id === lessonId) found = l.images || [];
        });
      });
    });
    return found;
  }

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.hidden = false;
  }
  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
  }
  lightbox.addEventListener("click", closeLightbox);
  document.getElementById("lightboxClose").addEventListener("click", function (e) {
    e.stopPropagation();
    closeLightbox();
  });

  backBtn.addEventListener("click", function () {
    if (history.length > 1) history.back();
    else location.hash = "#/";
  });

  window.addEventListener("hashchange", render);
  render();

  /* ---------- تنظيف أي service worker قديم ----------
     النسخ القديمة من الصفحة كانت بتسجل service worker ويخزن نسخة قديمة،
     فده بيلغي أي تسجيل قديم ويمسح الكاشات عشان الصفحة تيجي من الشبكة على طول. */
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistrations().then(function (regs) {
      regs.forEach(function (reg) { reg.unregister(); });
    }).catch(function () {});
  }
  if (window.caches && caches.keys) {
    caches.keys().then(function (keys) {
      keys.forEach(function (k) { caches.delete(k); });
    }).catch(function () {});
  }
})();
