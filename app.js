(function () {
  "use strict";
  var G = window.GIFT;
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function img(src, alt) { var i = el("img"); i.src = src; i.alt = alt || ""; i.loading = "lazy"; return i; }

  var allPhotos = [];
  G.albums.forEach(function (a, ai) { a.photos.forEach(function (p, pi) { allPhotos.push({ a: ai, i: pi, p: p }); }); });
  var signing = /[?&]sign\b/.test(location.search);

  // shared text
  document.querySelectorAll(".siteName").forEach(function (n) { n.textContent = G.site; });
  document.querySelectorAll(".yr").forEach(function (n) { n.textContent = new Date().getFullYear(); });

  // ---------- splash ----------
  $("splashImg").src = G.albums[1] ? G.albums[1].photos[2 % G.albums[1].photos.length].src : allPhotos[0].p.src;
  $("splashImg").alt = "";
  $("splashDate").textContent = G.date + "!";
  $("splashLogo").textContent = G.site;
  $("splashSub").textContent = signing
    ? "shh! sign the guestbook before " + G.to + " sees this"
    : "a birthday portal made by " + G.from + ", just for you";
  document.title = signing ? "sign the guestbook — " + G.site : G.occasion + ", " + G.to;

  var pct = 0, btn = $("enterBtn");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  (function tick() {
    pct = Math.min(100, pct + (reduce ? 100 : 3 + Math.random() * 9));
    $("barFill").style.width = pct + "%";
    $("loadPct").textContent = Math.round(pct) + "%";
    if (pct < 100) setTimeout(tick, 90);
    else { btn.disabled = false; btn.focus({ preventScroll: true }); }
  })();

  btn.addEventListener("click", function () {
    var s = $("splash");
    s.classList.add("out");
    setTimeout(function () {
      s.hidden = true;
      $("page").hidden = false;
      window.scrollTo(0, 0);
      if (signing) setTimeout(function () { $("guestbook").scrollIntoView(); $("gbName").focus({ preventScroll: true }); }, 60);
    }, reduce ? 0 : 450);
  });

  // ---------- header ----------
  $("footFrom").textContent = G.from;
  $("welcomeName").textContent = signing ? "friend" : G.to;
  $("updated").textContent = G.date;
  var total = 10000 + allPhotos.length * 7 + G.guestbook.length * 3;
  var today = 1 + G.guestbook.length;
  try {
    var seen = +localStorage.getItem("cyberVisits") || 0;
    localStorage.setItem("cyberVisits", seen + 1);
    today += seen; total += seen;
  } catch (e) {}
  $("cToday").textContent = String(today).padStart(4, "0");
  $("cTotal").textContent = String(total).padStart(6, "0");

  // ---------- banner ----------
  var bg = $("bannerGrid");
  var main = el("button", "bn main"); main.type = "button";
  main.appendChild(img(allPhotos[0].p.src, ""));
  var shade = el("span", "shade");
  var big = el("span", "bigtitle");
  var words = G.occasion.split(" ");
  big.appendChild(document.createTextNode(words.slice(0, -1).join(" ") || words[0]));
  big.appendChild(el("br"));
  var em = el("em", null, words.length > 1 ? words[words.length - 1] : "");
  big.appendChild(em);
  big.appendChild(document.createTextNode(" " + G.to));
  shade.appendChild(big); shade.appendChild(el("br"));
  shade.appendChild(el("span", "issue", "SPECIAL ISSUE · " + G.date));
  main.appendChild(shade);
  main.setAttribute("aria-label", "Open album " + G.albums[0].title);
  main.addEventListener("click", function () { openAlbum(0, 0); });
  bg.appendChild(main);
  [1, 2].forEach(function (ai) {
    var a = G.albums[ai] || G.albums[0];
    var real = G.albums[ai] ? ai : 0;
    var b = el("button", "bn"); b.type = "button";
    b.appendChild(img(a.photos[a.photos.length - 1].src, ""));
    b.appendChild(el("span", "small", a.title + "!"));
    b.setAttribute("aria-label", "Open album " + a.title);
    b.addEventListener("click", function () { openAlbum(real, 0); });
    bg.appendChild(b);
  });

  $("ticker").textContent = G.ticker.join("   ·   ") + "   ·   ";

  // ---------- left column ----------
  $("profPhoto").src = G.profile.photo; $("profPhoto").alt = G.to;
  $("profName").textContent = G.to;
  G.profile.lines.forEach(function (l) {
    $("profLines").appendChild(el("dt", null, l[0] + ":"));
    $("profLines").appendChild(el("dd", null, l[1]));
  });
  var st = $("stats");
  [["albums", G.albums.length], ["photos", allPhotos.length], ["letters", G.letter.length], ["wishes", G.guestbook.length]].forEach(function (r) {
    var d = el("div"); d.appendChild(document.createTextNode(r[0] + ": ")); d.appendChild(el("b", null, r[1])); st.appendChild(d);
  });

  // ---------- letterboard ----------
  $("letterCount").textContent = G.letter.length + " new";
  G.letter.forEach(function (p) {
    var a = el("article", "post");
    var m = el("div", "post-meta");
    var left = el("span"); left.appendChild(el("b", null, p.title)); left.appendChild(document.createTextNode(" · from " + G.from));
    m.appendChild(left); m.appendChild(el("span", null, G.date));
    a.appendChild(m); a.appendChild(el("p", null, p.text));
    $("posts").appendChild(a);
  });
  $("posts").appendChild(el("p", "sig", "— FROM " + G.from.toUpperCase()));

  // ---------- archive ----------
  G.albums.forEach(function (a, ai) {
    var b = el("button", "alb"); b.type = "button";
    b.appendChild(img(a.photos[0].src, ""));
    var t = el("span"); t.appendChild(el("b", null, a.title)); t.appendChild(document.createTextNode(a.photos.length + " photos"));
    b.appendChild(t);
    b.addEventListener("click", function () { openAlbum(ai, 0); });
    $("archive").appendChild(b);
  });

  // ---------- latest photos (captioned first) ----------
  var picks = allPhotos.filter(function (x) { return x.p.caption; }).slice(0, 5);
  if (picks.length < 5) allPhotos.forEach(function (x) { if (picks.length < 5 && picks.indexOf(x) < 0) picks.push(x); });
  picks.forEach(function (x) {
    var b = el("button", "th"); b.type = "button";
    var f = el("span", "frame"); f.appendChild(img(x.p.src, x.p.caption || G.albums[x.a].title)); b.appendChild(f);
    b.appendChild(el("b", null, x.p.caption || G.albums[x.a].title));
    b.addEventListener("click", function () { openAlbum(x.a, x.i); });
    $("thumbs").appendChild(b);
  });
  $("viewAll").addEventListener("click", function () { openAlbum(0, 0); });

  // ---------- guestbook ----------
  function renderEntries(list) {
    var ol = $("entries"); ol.textContent = "";
    list.forEach(function (g) {
      var li = el("li", "entry");
      var m = el("div", "entry-meta"); m.appendChild(el("b", null, g.name)); m.appendChild(el("span", null, g.date || ""));
      li.appendChild(m); li.appendChild(el("p", null, g.text));
      ol.appendChild(li);
    });
    $("gbCount").textContent = list.length + (list.length === 1 ? " WISH" : " WISHES");
  }
  var entries = G.guestbook.slice();
  renderEntries(entries);

  if (signing) {
    var form = $("signForm");
    form.hidden = false;
    $("gbSubject").value = "guestbook wish for " + G.to;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("gbName").value.trim(), wish = $("gbWish").value.trim();
      if (!name || !wish) return;
      var status = $("signStatus"); status.className = "sign-status";
      var send = form.querySelector(".send");
      if (!G.collectEmail) { status.className = "sign-status err"; status.textContent = "the guestbook isn't connected yet (no collectEmail in gift.js)."; return; }
      send.disabled = true; status.textContent = "sending...";
      var d = new Date();
      var data = new FormData(form);
      data.append("date", String(d.getDate()).padStart(2, "0") + "." + String(d.getMonth() + 1).padStart(2, "0"));
      fetch("https://formsubmit.co/ajax/" + encodeURIComponent(G.collectEmail), { method: "POST", headers: { Accept: "application/json" }, body: data })
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function () {
          entries.unshift({ name: name, text: wish, date: "just now" });
          renderEntries(entries);
          form.reset();
          status.textContent = "signed! thank you, it'll be on the site on the big day.";
        })
        .catch(function () { status.className = "sign-status err"; status.textContent = "couldn't send, try again in a bit."; })
        .then(function () { send.disabled = false; });
    });
  }

  // ---------- slideshow ----------
  var cur = { a: 0, i: 0 }, lastFocus = null;
  var viewer = $("viewer");
  function show() {
    var a = G.albums[cur.a], p = a.photos[cur.i];
    $("vTitle").textContent = a.title.toUpperCase() + ".JPG";
    $("vImg").src = p.src; $("vImg").alt = p.caption || a.title + " photo " + (cur.i + 1);
    $("vCap").textContent = p.caption || "";
    $("vNum").textContent = (cur.i + 1) + " / " + a.photos.length;
    $("vStrip").querySelectorAll("button").forEach(function (b, k) {
      b.setAttribute("aria-current", k === cur.i ? "true" : "false");
      if (k === cur.i) b.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
  }
  function openAlbum(ai, i) {
    lastFocus = document.activeElement;
    cur = { a: ai, i: i };
    var strip = $("vStrip"); strip.textContent = "";
    G.albums[ai].photos.forEach(function (p, k) {
      var b = el("button"); b.type = "button"; b.setAttribute("aria-label", "Photo " + (k + 1));
      b.appendChild(img(p.src, ""));
      b.addEventListener("click", function () { cur.i = k; show(); });
      strip.appendChild(b);
    });
    viewer.hidden = false;
    document.body.style.overflow = "hidden";
    show();
    $("vClose").focus();
  }
  function close() {
    viewer.hidden = true; document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  function step(d) { var n = G.albums[cur.a].photos.length; cur.i = (cur.i + d + n) % n; show(); }
  $("vPrev").addEventListener("click", function () { step(-1); });
  $("vNext").addEventListener("click", function () { step(1); });
  $("vClose").addEventListener("click", close);
  viewer.addEventListener("click", function (e) { if (e.target === viewer) close(); });
  document.addEventListener("keydown", function (e) {
    if (viewer.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "Tab") {
      var f = viewer.querySelectorAll("button"); var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var sx = null;
  $("vImg").addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  $("vImg").addEventListener("touchend", function (e) {
    if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  });
})();
