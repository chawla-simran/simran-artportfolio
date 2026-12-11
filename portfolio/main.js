(function () {
  "use strict";

  var VIEWS = [
    { id: "home", label: "Home" },
    { id: "films", label: "Films" },
    { id: "scripts", label: "Scripts" },
    { id: "photography", label: "Photography" },
    { id: "gallery", label: "Gallery" },
  ];

  /* ---------- tiny DOM helper ---------- */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") node.className = attrs[k];
      else if (k === "text") node.textContent = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  /* ---------- YouTube helpers ---------- */
  function youtubeId(url) {
    var m = String(url).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    return m ? m[1] : null;
  }
  function thumbnail(id) {
    var img = el("img", { alt: "", loading: "lazy" });
    var tried = false;
    img.src = "https://i.ytimg.com/vi/" + id + "/maxresdefault.jpg";
    function fallback() {
      if (tried) return;
      tried = true;
      img.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
    }
    img.addEventListener("error", fallback);
    // YouTube returns a tiny placeholder (not an error) when no HD thumbnail exists
    img.addEventListener("load", function () {
      if (img.naturalWidth && img.naturalWidth < 400) fallback();
    });
    return img;
  }

  /* ---------- modal ---------- */
  var modal = document.getElementById("modal");
  var modalBody = document.getElementById("modal-body");
  function openModal(node) {
    modalBody.replaceChildren(node);
    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
  }
  function closeModal() {
    if (modal.open) modal.close();
  }
  modal.addEventListener("close", function () { modalBody.replaceChildren(); });
  document.getElementById("modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });

  function playVideo(id, title) {
    var iframe = el("iframe", {
      src: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0",
      title: title,
      allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
      allowfullscreen: "",
    });
    openModal(el("div", { class: "video-frame" }, [iframe]));
  }
  function showImage(src, alt) {
    openModal(el("img", { class: "modal-img", src: src, alt: alt || "" }));
  }

  /* ---------- renderers ---------- */
  function filmCard(f, showDetails) {
    var id = youtubeId(f.url);
    if (!id) return null;
    var thumb = el("div", { class: "thumb" }, [thumbnail(id)]);
    var kids = [thumb, el("h3", { text: f.title })];
    if (showDetails && f.role) kids.push(el("p", { class: "role", text: f.role }));
    if (showDetails && f.description) kids.push(el("p", { class: "desc", text: f.description }));
    var btn = el("button", { class: "film", type: "button", "aria-label": "Play " + f.title }, kids);
    btn.addEventListener("click", function () { playVideo(id, f.title); });
    return el("li", {}, [btn]);
  }

  function filmGroup(title, films, showDetails) {
    var grid = el("ul", { class: "film-grid", style: "list-style:none;margin:0;padding:0" });
    films.forEach(function (f) {
      var card = filmCard(f, showDetails);
      if (card) grid.appendChild(card);
    });
    return el("div", { class: "film-group" }, [el("h2", { text: title }), grid]);
  }

  function blockHead(label, href, linkText) {
    return el("div", { class: "block-head" }, [
      el("h3", { text: label }),
      el("a", { href: href, text: linkText + " \u2192" }),
    ]);
  }

  function renderFeatured() {
    var F = SITE.featured;
    var kids = [el("h2", { text: "Featured Work" })];
    var id = F.film && youtubeId(F.film.url);
    if (id) {
      var thumb = el("div", { class: "thumb" }, [thumbnail(id)]);
      var btn = el("button", { class: "film", type: "button", "aria-label": "Play " + F.film.title }, [
        thumb,
        el("h3", { text: F.film.title }),
      ]);
      btn.addEventListener("click", function () { playVideo(id, F.film.title); });
      kids.push(el("div", { class: "featured-block featured-film" }, [blockHead("Film", "#films", "All films"), btn]));
    }
    if (F.photos && F.photos.length) {
      var grid = el("div", { class: "featured-photos" });
      F.photos.forEach(function (p) {
        var img = el("img", { src: p.src, alt: p.alt || "", loading: "lazy" });
        if (p.position) img.style.objectPosition = p.position;
        var b = el("button", { type: "button", "aria-label": "View larger: " + (p.alt || "photo") }, [img]);
        b.addEventListener("click", function () { showImage(p.src, p.alt); });
        grid.appendChild(b);
      });
      kids.push(el("div", { class: "featured-block" }, [blockHead("Photography", "#photography", "All photography"), grid]));
    }
    return el("section", { class: "featured" }, kids);
  }

  function renderHome() {
    var hero = el("div", { class: "hero" }, [el("h1", { text: SITE.name })]);
    var parts = [hero];
    if (SITE.about || SITE.aboutPhoto) {
      hero.appendChild(el("div", { class: "rule" }));
      var textCol = el("div", {});
      String(SITE.about || "").split(/\n\s*\n/).forEach(function (p) {
        if (p.trim()) textCol.appendChild(el("p", { text: p.trim() }));
      });
      var about = el("div", { class: "about" + (SITE.aboutPhoto ? " has-photo" : "") }, [textCol]);
      if (SITE.aboutPhoto) about.appendChild(el("img", { src: SITE.aboutPhoto, alt: SITE.name }));
      parts.push(about);
    }
    if (SITE.featured) parts.push(renderFeatured());
    return parts;
  }

  function renderFilms() {
    return [
      el("h1", { text: "Films" }),
      filmGroup("Student Filmmakers Association", SITE.films.sfa, true),
      filmGroup("Personal", SITE.films.personal, false),
    ];
  }

  function renderScripts() {
    var h = el("h1", { text: "Scripts" });
    if (!SITE.scripts.length) return [h, el("p", { class: "empty", text: "Scripts are coming soon." })];
    var list = el("div", { class: "script-list" });
    SITE.scripts.forEach(function (s) {
      var pic = s.thumbnail ? el("img", { src: s.thumbnail, alt: "", loading: "lazy" }) : el("div", { class: "ph" });
      var body = el("div", {}, [
        el("h3", { text: s.title }),
        s.description ? el("p", { text: s.description }) : null,
        s.pdf ? el("a", { class: "btn", href: s.pdf, download: "", text: "Download PDF" }) : null,
      ]);
      list.appendChild(el("article", { class: "script" }, [pic, body]));
    });
    return [h, list];
  }

  function photoGrid(items) {
    var wrap = el("div", { class: "photos" });
    items.forEach(function (p) {
      var img = el("img", { src: p.src, alt: p.alt || "", loading: "lazy" });
      var b = el("button", { type: "button", "aria-label": "View larger: " + (p.alt || "image") }, [img]);
      b.addEventListener("click", function () { showImage(p.src, p.alt); });
      wrap.appendChild(b);
    });
    return wrap;
  }

  // Accepts a flat list of photos, or a list of groups: { title, photos: [...] }
  function renderPhotos(title, items) {
    var h = el("h1", { text: title });
    if (!items.length) return [h, el("p", { class: "empty", text: title + " is coming soon." })];
    if (!items[0].photos) return [h, photoGrid(items)];
    var out = [h];
    items.forEach(function (g) {
      if (!g.photos || !g.photos.length) return;
      out.push(el("div", { class: "photo-group" }, [el("h2", { text: g.title }), photoGrid(g.photos)]));
    });
    return out;
  }

  var RENDER = {
    home: renderHome,
    films: renderFilms,
    scripts: renderScripts,
    photography: function () { return renderPhotos("Photography", SITE.photography); },
    gallery: function () { return renderPhotos("Gallery", SITE.gallery); },
  };

  /* ---------- chrome ---------- */
  var brand = document.getElementById("brand");
  brand.textContent = SITE.name;

  var nav = document.getElementById("nav");
  VIEWS.forEach(function (v) {
    nav.appendChild(el("a", { href: "#" + v.id, "data-view": v.id, text: v.label }));
  });

  var mail = document.getElementById("footer-email");
  mail.href = "mailto:" + SITE.email;
  mail.textContent = SITE.email;

  /* ---------- router (one tab visible at a time) ---------- */
  var rendered = {};
  var shownId = null;
  function currentId() {
    var id = (location.hash || "#home").slice(1);
    return RENDER[id] ? id : "home";
  }
  function route() {
    var id = currentId();
    shownId = id;
    VIEWS.forEach(function (v) {
      document.getElementById("view-" + v.id).hidden = v.id !== id;
    });
    if (!rendered[id]) {
      var section = document.getElementById("view-" + id);
      RENDER[id]().forEach(function (n) { section.appendChild(n); });
      rendered[id] = true;
    }
    nav.querySelectorAll("a").forEach(function (a) {
      if (a.dataset.view === id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    var label = VIEWS.filter(function (v) { return v.id === id; })[0].label;
    document.title = id === "home" ? SITE.name : label + " \u2013 " + SITE.name;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }

  /* ---------- curtain: the opening swipe, replayed on every tab change ---------- */
  var bars = Array.prototype.slice.call(document.querySelectorAll(".bars span"));
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var EASE = "cubic-bezier(.7, 0, .2, 1)";
  var busy = false;

  function sweep(from, to, duration, delay) {
    return Promise.all(bars.map(function (b) {
      var a = b.animate([{ height: from }, { height: to }], {
        duration: duration, delay: delay || 0, easing: EASE, fill: "forwards",
      });
      return a.finished.then(function () { b.style.height = to; a.cancel(); });
    }));
  }

  function go() {
    if (reduceMotion.matches || !bars.length || !bars[0].animate) { route(); return; }
    if (busy) return; // the swap below always reads the newest hash
    busy = true;
    bars.forEach(function (b) { b.style.animation = "none"; b.style.height = "0px"; });
    sweep("0px", "50vh", 380)
      .then(function () { route(); return sweep("50vh", "0px", 1000, 120); })
      .catch(function () { route(); })
      .then(function () {
        busy = false;
        if (currentId() !== shownId) go(); // clicked another tab mid-swipe
      });
  }

  window.addEventListener("hashchange", go);
  route();
})();
