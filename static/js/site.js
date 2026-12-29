/* Arha Dental Care v5: one small script, no dependencies. */
(function () {
  "use strict";
  var cfg = {};
  try { cfg = JSON.parse(document.getElementById("cfg").textContent); } catch (e) {}
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------------------------------------------------------- old links from the previous site */
  var legacy = { "#doctors": "/the-practice/#meet-the-team", "#team": "/the-practice/#meet-the-team", "#about": "/the-practice/#our-story",
    "#services": "/treatments/", "#treatments": "/treatments/", "#contact": "/contact/", "#book": "/contact/#book",
    "#appointment": "/contact/#book", "#faq": "/for-patients/" };
  if (location.pathname === "/" && legacy[location.hash]) { location.replace(legacy[location.hash]); return; }

  /* ---------------------------------------------------------- analytics (only after consent, only on the live domain)
     SEO build (Dec 2026): nothing loads unless the page is served from cfg.liveHosts (arhadentalcare.com), so previews
     and local builds never send data. With cfg.gtm set, Google Tag Manager loads and every event is a dataLayer push
     ({event: name, ...params}) for GTM to forward to GA4 (cfg.ga4); without it, gtag.js sends straight to GA4. */
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  var gaLoaded = false, viaGTM = false;
  var liveHost = (cfg.liveHosts || []).indexOf(location.hostname) > -1;
  function loadGA() {
    if (gaLoaded || !liveHost || !(cfg.gtm || cfg.ga4)) return;
    gaLoaded = true;
    gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" });
    gtag("consent", "update", { analytics_storage: "granted" });
    var s = document.createElement("script");
    s.async = true;
    if (cfg.gtm) {
      viaGTM = true;
      window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      s.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(cfg.gtm);
    } else {
      gtag("js", new Date());
      gtag("config", cfg.ga4, { anonymize_ip: true });
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(cfg.ga4);
    }
    document.head.appendChild(s);
  }
  function track(name, params) {
    if (!gaLoaded) return;
    if (viaGTM) { var o = { event: name }; for (var k in params || {}) o[k] = params[k]; window.dataLayer.push(o); }
    else gtag("event", name, params || {});
  }
  window.arhaTrack = track; // used by planner.js on the international page

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a");
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var where = { link_text: (a.textContent || "").trim().slice(0, 60), page_path: location.pathname };
    if (href.indexOf("tel:") === 0) track("phone_call_click", where);
    else if (href.indexOf("wa.me") > -1) track("whatsapp_click", where);
    else if (href.indexOf("google.com/maps/dir") > -1) track("directions_click", where);
    else if (a.hasAttribute("data-event") || href.indexOf("#book") > -1) track("booking_click", where);
  });

  /* ---------------------------------------------------------- cookie banner + preferences (GA4 only when Analytics is on) */
  var CATS = ["marketing", "personalisation", "analytics"];
  function readConsent() {
    var raw = store.get("arha-consent");
    if (!raw) return null;
    if (raw === "granted" || raw === "denied") { var all = raw === "granted", o = {}; CATS.forEach(function (c) { o[c] = all; }); return o; }
    try { return JSON.parse(raw); } catch (e) { return null; }
  }
  function applyConsent(c) {
    if (c.analytics) loadGA();
    if (gaLoaded) gtag("consent", "update", { analytics_storage: c.analytics ? "granted" : "denied",
      ad_storage: c.marketing ? "granted" : "denied", ad_user_data: c.marketing ? "granted" : "denied", ad_personalization: c.personalisation ? "granted" : "denied" });
  }
  var banner = $("#cookie"), reopen = $("[data-cookie-reopen]"), consent = readConsent();
  if (consent) applyConsent(consent);
  if (banner) {
    var prefs = $("#cookie-prefs", banner), prefBtn = $("[data-cookie-prefs]", banner), saveBtn = $("[data-consent=save]", banner);
    var showPrefs = function (on) {
      prefs.hidden = !on; saveBtn.hidden = !on; prefBtn.hidden = on; prefBtn.setAttribute("aria-expanded", on ? "true" : "false");
      if (on) { var c = readConsent() || {}; $$("[data-pref]", prefs).forEach(function (x) { x.checked = !!c[x.getAttribute("data-pref")]; }); $("[data-pref]", prefs).focus(); }
    };
    if (!consent) banner.hidden = false; else if (reopen) reopen.hidden = false;
    // the bar's real height (it can wrap more at large zoom); CSS reserves max(its own estimate, this) under the heroes
    var root = document.documentElement;
    var syncCk = function () { if (!banner.hidden && prefs.hidden && root.classList.contains("ck")) root.style.setProperty("--ck-live", banner.offsetHeight + "px"); };
    syncCk();
    if ("ResizeObserver" in window) new ResizeObserver(syncCk).observe(banner);
    prefBtn.addEventListener("click", function () { showPrefs(true); });
    $$("[data-consent]", banner).forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-consent"), c = {};
        CATS.forEach(function (k) { c[k] = v === "all" ? true : v === "none" ? false : !!$('[data-pref="' + k + '"]', prefs).checked; });
        store.set("arha-consent", JSON.stringify(c));
        banner.hidden = true; showPrefs(false);
        root.classList.remove("ck"); root.style.removeProperty("--ck-live");
        if (reopen) reopen.hidden = false;
        applyConsent(c);
      });
    });
    var openBanner = function () { banner.hidden = false; if (reopen) reopen.hidden = true; showPrefs(true); };
    if (reopen) reopen.addEventListener("click", openBanner);
    $$("[data-cookie-open]").forEach(function (b) { b.addEventListener("click", openBanner); });
  }

  /* ---------------------------------------------------------- live clock and open / closed status (clinic time) */
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function clinicNow() {
    var parts = {};
    new Intl.DateTimeFormat("en-GB", { timeZone: cfg.timeZone || "Asia/Kolkata", weekday: "short", day: "numeric", month: "short",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    return { dow: DAYS.indexOf(parts.weekday), day: parts.day, month: parts.month, h: +parts.hour, m: +parts.minute, wd: parts.weekday };
  }
  function toMin(t) { var x = t.split(":"); return +x[0] * 60 + +x[1]; }
  function fmt(t) { var x = t.split(":"), h = +x[0], m = +x[1]; return (h % 12 || 12) + (m ? ":" + (m < 10 ? "0" : "") + m : "") + (h < 12 ? " am" : " pm"); }
  function status(n) {
    var hours = cfg.hours || [], mins = n.h * 60 + n.m, today = hours[n.dow];
    if (today && mins >= toMin(today[0]) && mins < toMin(today[1])) return { open: true, text: "Open today until " + fmt(today[1]), sub: "" };
    for (var i = 0; i < 8; i++) {
      var d = (n.dow + i) % 7, h = hours[d];
      if (!h) continue;
      if (i === 0 && mins >= toMin(h[0])) continue;
      return { open: false, text: "Closed now, opens " + (i === 0 ? "today at " : i === 1 ? "tomorrow at " : LONG[d] + " at ") + fmt(h[0]), sub: "" };
    }
    return { open: false, text: "Closed now", sub: "" };
  }
  var st = $("[data-status]");  /* top bar: open / closed status (the date-and-time clock made way for the new links) */
  function tick() {
    if (!st) return;
    var s = status(clinicNow());
    st.classList.toggle("is-closed", !s.open);
    $("[data-status-text]", st).innerHTML = s.text + (s.sub ? " <small>· " + s.sub + "</small>" : "");
    st.classList.add("is-set");  // shown once it holds the real status, so the placeholder never slides (CLS 0)
  }
  tick(); setInterval(tick, 30000);

  /* v8 header strip: date | time IST, a dot and Open now / Closed now, always the clinic's time and hours */
  var ck = $("[data-clock]");
  function clock() {
    if (!ck) return;
    var n = clinicNow(), s = status(n);
    $("[data-clock-date]", ck).textContent = n.wd + " " + n.day + " " + n.month.slice(0, 3);
    $("[data-clock-time]", ck).textContent = (n.h % 12 || 12) + ":" + (n.m < 10 ? "0" : "") + n.m + (n.h < 12 ? " am" : " pm") + " IST";
    $("[data-clock-state]", ck).textContent = s.open ? "Open now" : "Closed now";
    $("[data-clock-ico]", ck).setAttribute("href", n.h >= 6 && n.h < 18 ? "#i-sun" : "#i-moon");
    ck.classList.toggle("is-open", s.open); ck.classList.toggle("is-closed", !s.open); ck.title = s.text; ck.classList.add("is-set");
  }
  clock(); setInterval(clock, 30000);

  /* v8 accordions: <details> that open and close over 0.7 s while the plus turns to a cross */
  $$("[data-acc]").forEach(function (d) {
    var sum = $("summary", d), body = sum.nextElementSibling, an = null;
    if (d.open) d.classList.add("is-on");
    if (!body.animate || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) { d.addEventListener("toggle", function () { d.classList.toggle("is-on", d.open); }); return; }
    sum.addEventListener("click", function (e) {
      e.preventDefault();
      var opening = !d.classList.contains("is-on"), from = d.open ? body.offsetHeight : 0;
      if (an) an.cancel();
      d.classList.toggle("is-on", opening); d.open = true; body.style.overflow = "hidden";
      an = body.animate({ height: [from + "px", opening ? body.scrollHeight + "px" : "0px"], paddingBottom: opening ? ["0px", getComputedStyle(body).paddingBottom] : [getComputedStyle(body).paddingBottom, "0px"] }, { duration: 700, easing: "ease" });
      an.onfinish = function () { an = null; body.style.overflow = ""; if (!opening) d.open = false; };
    });
  });

  /* ---------------------------------------------------------- dropdowns + Discover mega menu (desktop): hover or click, fade/slide in */
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function megaVideo(li, on) {
    var box = $("[data-video-manual]", li);
    if (!box || reduceMotion) return;
    if (on) startVideo(box); else { var v = $("video", box); if (v && !v.paused) v.pause(); }
  }
  function setOpen(li, open) {
    li.classList.toggle("is-open", open);
    $("[data-dd]", li).setAttribute("aria-expanded", open ? "true" : "false");
    megaVideo(li, open);
  }
  function closeDD(except) {
    $$(".navstrip li.is-open").forEach(function (li) { if (li !== except) setOpen(li, false); });
  }
  $$("[data-dd]").forEach(function (b) {
    var li = b.parentNode, timer;
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !li.classList.contains("is-open");
      closeDD(li); setOpen(li, open);
    });
    li.addEventListener("click", function (e) { e.stopPropagation(); });
    if (window.matchMedia && matchMedia("(hover: hover)").matches) {
      li.addEventListener("mouseenter", function () { clearTimeout(timer); closeDD(li); setOpen(li, true); });
      li.addEventListener("mouseleave", function () { timer = setTimeout(function () { setOpen(li, false); }, 150); });
    }
    li.addEventListener("focusout", function (e) { if (!li.contains(e.relatedTarget)) setOpen(li, false); });
  });
  document.addEventListener("click", function () { closeDD(); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var open = $(".navstrip li.is-open");
    closeDD(); closeDrawer();
    if (open) $("[data-dd]", open).focus();
  });

  /* ---------------------------------------------------------- drawer (phones, tablets) */
  var drawer = $("#drawer"), burger = $("[data-drawer-open]");
  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add("is-open"); document.body.classList.add("no-scroll");
    burger.setAttribute("aria-expanded", "true");
    var c = $("[data-drawer-close]", drawer); if (c) c.focus();
  }
  function closeDrawer() {
    if (!drawer || !drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open"); document.body.classList.remove("no-scroll");
    burger.setAttribute("aria-expanded", "false"); burger.focus();
  }
  if (burger) burger.addEventListener("click", openDrawer);
  if (drawer) {
    $("[data-drawer-close]", drawer).addEventListener("click", closeDrawer);
    $$("[data-dr]", drawer).forEach(function (b) {
      b.addEventListener("click", function () {
        var li = b.parentNode, open = !li.classList.contains("is-open");
        li.classList.toggle("is-open", open); b.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
    $$("a", drawer).forEach(function (a) { a.addEventListener("click", function () { if (a.getAttribute("href").indexOf("#") > -1) closeDrawer(); }); });
  }

  /* ---------------------------------------------------------- videos: load and play only when on screen */
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  var vids = $$("[data-video]");
  /* click-to-play film with sound: nothing is downloaded until the visitor presses play */
  $$("[data-embed]").forEach(function (box) {
    var btn = $(".embed__play", box);
    btn.addEventListener("click", function () {
      var v = document.createElement("video");
      v.src = box.getAttribute("data-embed"); v.controls = true; v.playsInline = true; v.autoplay = true;
      if (box.hasAttribute("data-muted")) { v.muted = true; v.loop = false; }
      v.setAttribute("aria-label", btn.getAttribute("aria-label").replace("Play video: ", ""));
      box.appendChild(v); btn.remove();
      var pic = $(".vid__poster", box); if (pic) pic.remove();
      var p = v.play(); if (p && p.catch) p.catch(function () {});
      v.focus();
      track("video_play", { video: box.getAttribute("data-name") || "film", page_path: location.pathname });
    });
  });
  function startVideo(box) {
    var v = $("video", box);
    if (!v.dataset.ready) {
      $$("source", v).forEach(function (s) {
        var mq = s.getAttribute("data-media");
        if (!mq || matchMedia(mq).matches) s.src = s.getAttribute("data-src"); else s.remove();
      });
      v.dataset.ready = "1";
      v.addEventListener("playing", function () { box.classList.add("is-playing"); });
      v.load();
    }
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  if (vids.length && !reduce && !saveData && "IntersectionObserver" in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) startVideo(en.target);
        else { var v = $("video", en.target); if (v && !v.paused) v.pause(); }
      });
    }, { rootMargin: "100px" });
    var watch = function () { vids.forEach(function (b) { vio.observe(b); }); };
    if (document.readyState === "complete") setTimeout(watch, 300); else addEventListener("load", function () { setTimeout(watch, 300); });
  }

  /* ---------------------------------------------------------- main menu dropdowns ("About", "Explore treatments").
     Open on hover (mouse), on click / Enter / Space, and on tap; one at a time. Esc closes and returns focus to the
     button; a click outside or focus leaving the group closes it. ArrowDown opens and moves to the first link. */
  (function () {
    var groups = $$("[data-mnav]");
    if (!groups.length) return;
    var hoverMq = window.matchMedia ? matchMedia("(hover: hover) and (pointer: fine)") : null;
    var set = function (li, open) {
      var btn = $("[data-mnav-btn]", li);
      li.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (!open) { li._hover = false; clearTimeout(li._t); }
    };
    var closeAll = function (except) { groups.forEach(function (g) { if (g !== except && g.classList.contains("is-open")) set(g, false); }); };
    groups.forEach(function (li) {
      var btn = $("[data-mnav-btn]", li);
      btn.addEventListener("click", function () {
        // a mouse user who opened it by hovering and then clicks keeps it open (no flicker shut)
        if (li._hover) { li._hover = false; return; }
        var open = !li.classList.contains("is-open");
        closeAll(li); set(li, open);
      });
      li.addEventListener("mouseenter", function () {
        if (!hoverMq || !hoverMq.matches) return;
        clearTimeout(li._t); closeAll(li);
        if (!li.classList.contains("is-open")) { set(li, true); li._hover = true; setTimeout(function () { li._hover = false; }, 400); }
      });
      li.addEventListener("mouseleave", function () {
        if (!hoverMq || !hoverMq.matches) return;
        clearTimeout(li._t); li._t = setTimeout(function () { set(li, false); }, 160);
      });
      li.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && li.classList.contains("is-open")) { set(li, false); btn.focus(); e.stopPropagation(); }
        else if (e.key === "ArrowDown" && e.target === btn) {
          e.preventDefault(); closeAll(li); set(li, true);
          var first = $(".mnav__link", li); if (first) requestAnimationFrame(function () { first.focus(); });
        }
      });
      li.addEventListener("focusout", function (e) { if (!li.contains(e.relatedTarget)) set(li, false); });
    });
    // Dec 2026 fix: close on any press outside (pointerdown, since iOS fires no click on plain text or images), on Esc
    // from anywhere (a hover-opened panel holds no focus), and as soon as the page scrolls, so an open panel never rides
    // down over the content with the sticky header
    var outside = function (e) { if (!e.target.closest("[data-mnav]")) closeAll(null); };
    document.addEventListener("pointerdown", outside, { passive: true });
    document.addEventListener("click", outside);
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      groups.forEach(function (g) {
        if (!g.classList.contains("is-open")) return;
        var inside = g.contains(document.activeElement);
        set(g, false); if (inside) $("[data-mnav-btn]", g).focus();
      });
    });
    var y0 = window.scrollY;
    groups.forEach(function (li) {
      ["click", "mouseenter", "keydown"].forEach(function (ev) { li.addEventListener(ev, function () { y0 = window.scrollY; }); });
    });
    window.addEventListener("scroll", function () {
      if (Math.abs(window.scrollY - y0) < 8) return;
      y0 = window.scrollY;
      groups.forEach(function (g) {
        if (!g.classList.contains("is-open")) return;
        var btn = $("[data-mnav-btn]", g);
        if (g.contains(document.activeElement) && document.activeElement !== btn) btn.focus({ preventScroll: true });
        set(g, false);
      });
    }, { passive: true });
  })();

  /* ---------------------------------------------------------- sticky menu bar (desktop) / navy header (phones): once the page
     has scrolled past the header it gets a soft shadow; it slides away while scrolling down and back when scrolling up */
  (function () {
    var bar = null, mq = window.matchMedia ? matchMedia("(min-width: 992px)") : null;
    var lastY = window.scrollY, ticking = false;
    function pick() { if (bar) bar.classList.remove("is-stuck", "is-away"); bar = $(".ahdr"); }
    function update() {
      ticking = false; if (!bar) return;
      var prev = bar.previousElementSibling, top = prev ? prev.getBoundingClientRect().bottom + window.scrollY : 0;  // where the bar sits before it sticks
      var y = window.scrollY, stuck = y > top + 4;
      var drawerOpen = !!$(".drawer.is-open") || !!$(".mnav__item.is-open");
      bar.classList.toggle("is-stuck", stuck);
      if (!stuck || drawerOpen || y < lastY - 4) bar.classList.remove("is-away");
      else if (y > lastY + 6 && y > top + 320) bar.classList.add("is-away");
      lastY = y;
    }
    pick();
    if (mq && mq.addEventListener) mq.addEventListener("change", function () { pick(); update(); });
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    // keyboard users: tabbing into the hidden bar brings it back
    document.addEventListener("focusin", function (e) { if (bar && bar.contains(e.target)) bar.classList.remove("is-away"); });
  })();

  /* ---------------------------------------------------------- scroll-in reveals (owner, Dec 2026): start as soon as ~10% of
     the element (or 60px of a tall one) is on screen, 0.32s, at most 12px, stagger capped at 0.08s, so nothing stays hidden
     longer than 0.4s once it is in view. prefers-reduced-motion: no reveal at all (everything visible). */
  var rv = $$("[data-reveal]");
  if (rv.length && !reduceMotion && "IntersectionObserver" in window) {
    var rio = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting || (en.intersectionRatio < 0.1 && en.intersectionRect.height < 60)) return;
        en.target.style.setProperty("--rv-d", Math.min(n++ * 0.04, 0.08) + "s");
        en.target.classList.add("is-in"); rio.unobserve(en.target);
      });
    }, { threshold: [0, 0.02, 0.05, 0.1] });
    rv.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) return; // already on screen at load: never hide it
      el.classList.add("rv"); rio.observe(el);
    });
  }

  /* ---------------------------------------------------------- team bio pop-ups (native <dialog>) */
  $$("[data-dialog]").forEach(function (b) {
    var d = document.getElementById(b.getAttribute("data-dialog"));
    if (!d || !d.showModal) return;
    b.addEventListener("click", function () { d.showModal(); });
    $("[data-dialog-close]", d).addEventListener("click", function () { d.close(); });
    d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
    d.addEventListener("close", function () { b.focus(); });
  });

  /* ---------------------------------------------------------- blog topic filter */
  $$("[data-filter]").forEach(function (b, _, all) {
    b.addEventListener("click", function () {
      var cat = b.getAttribute("data-filter");
      all.forEach(function (x) { var on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-pressed", on ? "true" : "false"); });
      $$(".postcard[data-cat]").forEach(function (c) { c.hidden = !!cat && c.getAttribute("data-cat") !== cat; });
    });
  });

  /* ---------------------------------------------------------- map: load the embed when it comes near the screen */
  var map = $("[data-map]");
  if (map) {
    var loadMap = function () {
      if (map.dataset.loaded) return; map.dataset.loaded = "1";
      var f = document.createElement("iframe");
      f.src = map.getAttribute("data-map"); f.title = "Map showing Arha Dental Care on Peddar Road";
      f.referrerPolicy = "no-referrer-when-downgrade";
      map.insertBefore(f, map.firstChild);
    };
    if ("IntersectionObserver" in window) {
      var mio = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { loadMap(); mio.disconnect(); } }, { rootMargin: "400px" });
      mio.observe(map);
    } else loadMap();
  }

  /* ---------------------------------------------------------- phone call bar: hidden over the first section and the footer */
  var callbar = $("[data-callbar]");
  if (callbar) {
    // also hidden over [data-callbar-hide] blocks (the trip planner has its own buttons at the bottom of the screen)
    var first = $("[data-callbar-first]") || $("#main > section"), foot = $(".ftr"), seen = [];
    var watched = [first, foot].concat($$("[data-callbar-hide]")).filter(Boolean);
    if (!("IntersectionObserver" in window) || !first) callbar.classList.add("is-shown");
    else {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { seen[watched.indexOf(en.target)] = en.isIntersecting; });
        callbar.classList.toggle("is-shown", !seen.some(Boolean));
      });
      watched.forEach(function (w) { cio.observe(w); });
    }
  }

  /* ---------------------------------------------------------- Google reviews: Read more dialog + a slow drift on desktop */
  $$(".reviews").forEach(function (box) {
    var dlg = $(".rdlg", box);
    if (dlg && dlg.showModal) {
      $$("[data-review-open]", box).forEach(function (b) {
        b.addEventListener("click", function () {
          var card = b.closest(".rcard");
          $("[data-review-text]", dlg).innerHTML = $(".rcard__full", card).innerHTML;
          $("[data-review-name]", dlg).textContent = $(".rcard__name", card).textContent;
          dlg._opener = b; dlg.showModal(); $(".rdlg__close", dlg).focus();
        });
      });
      $("[data-dialog-close]", dlg).addEventListener("click", function () { dlg.close(); });
      dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener("close", function () { if (dlg._opener) dlg._opener.focus(); });
    }
    // Drift: on wide screens with a mouse, the row eases one card along every 6 s and loops back at the end.
    // Paused while hovered, focused, off screen or with a dialog open; never with reduced motion.
    var row = $("[data-drift]", box);
    if (!row || reduceMotion || !window.matchMedia) return;
    var desk = matchMedia("(min-width: 992px) and (hover: hover)"), held = false, onScreen = false;
    ["mouseenter", "focusin", "touchstart"].forEach(function (ev) { row.addEventListener(ev, function () { held = true; }, { passive: true }); });
    ["mouseleave", "focusout"].forEach(function (ev) { row.addEventListener(ev, function () { held = false; }); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { onScreen = en[0].isIntersecting; }, { threshold: .4 }).observe(row);
    setInterval(function () {
      if (!desk.matches || held || !onScreen || document.hidden || (dlg && dlg.open)) return;
      var card = $(".rcard", row); if (!card) return;
      var step = card.getBoundingClientRect().width + parseFloat(getComputedStyle($(".reviews__list", row)).columnGap || 0);
      var atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
      row.scrollTo({ left: atEnd ? 0 : row.scrollLeft + step, behavior: "smooth" });
    }, 6000);
  });

  /* ---------------------------------------------------------- forms */
  var params = new URLSearchParams(location.search);
  var pre = params.get("treatment");
  if (pre) { var sel = $("#f-book-treatment"); if (sel && $('option[value="' + pre.replace(/[^a-z-]/g, "") + '"]', sel)) sel.value = pre; }
  /* floating consult buttons: ?reason= pre-fills the booking request */
  var REASONS = { invisalign: "I'd like to book a free Invisalign consultation.", complimentary: "I'd like to book a complimentary consultation." };
  var why = REASONS[params.get("reason")];
  if (why) {
    var bm = $("#f-book-msg"), bc = $("#f-book-concern");
    if (bm && !bm.value) bm.value = why;
    if (bc) bc.value = "Booking an appointment";
  }

  var tsLoaded = false;
  function loadTurnstile() {
    if (tsLoaded || !cfg.formsEndpoint || !cfg.turnstile) return;
    tsLoaded = true;
    var s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js"; s.async = true; s.defer = true;
    document.head.appendChild(s);
  }

  /* booking: the next twelve open days (closed days from site.yaml hours, via cfg) fill the Preferred day list */
  $$("select[data-days]").forEach(function (sel) {
    var d = new Date(), n = 0, guard = 0;
    var fmt = function (x) { return x.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }); };
    while (n < 12 && guard++ < 30) {
      d.setDate(d.getDate() + 1);
      if (!cfg.hours || cfg.hours[d.getDay()]) { var o = document.createElement("option"); o.textContent = o.value = fmt(d); sel.appendChild(o); n++; }
    }
  });

  $$("form[data-form]").forEach(function (f) {
    var started = Date.now();
    var statusEl = $(".form__status", f);
    f.elements.page.value = location.pathname;
    f.addEventListener("focusin", loadTurnstile, { once: true });
    function say(msg, ok) { statusEl.textContent = msg; statusEl.className = "form__status " + (ok ? "is-ok" : "is-err"); }
    /* inline validation (Dec 2026): the message sits under its own field (aria-invalid + aria-describedby), the field
       gets focus, and nothing typed is ever cleared on an error; fields re-check as the visitor fixes them */
    function fieldErr(el, msg) {
      if (!el || !el.id) return;
      var id = el.id + "-err", box = document.getElementById(id), host = el.closest(".check") || el;
      if (!msg) { if (box) box.textContent = ""; el.removeAttribute("aria-invalid"); return; }
      if (!box) { box = document.createElement("p"); box.className = "form__err"; box.id = id; host.insertAdjacentElement("afterend", box); }
      box.textContent = msg; el.setAttribute("aria-invalid", "true");
      var d = (el.getAttribute("aria-describedby") || "").split(" ").filter(Boolean);
      if (d.indexOf(id) < 0) { d.push(id); el.setAttribute("aria-describedby", d.join(" ")); }
    }
    function bad(el, msg) { fieldErr(el, msg); say(msg); if (el && el.focus) el.focus(); }
    function recheck(el) {
      if (!el || !el.getAttribute || el.getAttribute("aria-invalid") !== "true") return;
      var v = (el.value || "").trim();
      var ok = el.type === "checkbox" ? el.checked : el.type === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || (!v && !el.required) :
        el.type === "tel" ? v.replace(/\D/g, "").length >= 8 : !!v;
      if (ok) { fieldErr(el, ""); if (statusEl.classList.contains("is-err")) { statusEl.textContent = ""; statusEl.className = "form__status"; } }
    }
    f.addEventListener("input", function (e) { recheck(e.target); });
    f.addEventListener("change", function (e) { recheck(e.target); });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (f.elements.company.value) return; // honeypot
      var name = f.elements.name.value.trim(), phone = f.elements.phone.value.trim();
      if (!name) { bad(f.elements.name, "Please tell us your name."); return; }
      if (phone.replace(/\D/g, "").length < 8) { bad(f.elements.phone, "Please enter a phone or WhatsApp number we can reach you on."); return; }
      if (f.elements.email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.elements.email.value)) { bad(f.elements.email, "Please check your email address."); return; }
      var kind = f.getAttribute("data-form"), files = [];
      if (f.elements.concern && !f.elements.concern.value) { bad(f.elements.concern, "Please choose what your query is about."); return; }
      if (kind === "referral") {
        var need = [["practice", "Please add the practice name."], ["email", "Please add your email address."], ["patient_name", "Please add the patient's name."],
          ["patient_dob", "Please add the patient's date of birth."], ["patient_phone", "Please add the patient's phone number."],
          ["treatment", "Please choose what the referral is for."], ["urgent", "Please say how urgent the treatment is."], ["history", "Please add a brief patient history."]];
        for (var n = 0; n < need.length; n++) {
          var el = f.elements[need[n][0]];
          if (!el.value.trim()) { bad(el, need[n][1]); return; }
        }
      }
      if (kind === "xray" && !f.elements.email.value.trim()) { bad(f.elements.email, "Please add your email address."); return; }
      if (f.elements.files) {
        // limits come from the input: data-max (files), data-mb (MB each), data-ext (allowed extensions)
        var fin = f.elements.files, maxN = +fin.getAttribute("data-max") || 3, maxMb = +fin.getAttribute("data-mb") || 4;
        var extRe = new RegExp("\\.(" + (fin.getAttribute("data-ext") || "pdf|jpe?g|png") + ")$", "i");
        files = Array.prototype.slice.call(fin.files || []);
        if (fin.required && !files.length) { bad(fin, "Please choose at least one file to upload."); return; }
        if (files.length > maxN) { bad(fin, "Please attach up to " + maxN + " files."); return; }
        for (var k = 0; k < files.length; k++) {
          if (!extRe.test(files[k].name)) { bad(fin, "That file type isn't accepted: " + files[k].name); return; }
          if (files[k].size > maxMb * 1024 * 1024) { bad(fin, files[k].name + " is larger than " + maxMb + " MB. Please attach a smaller file."); return; }
        }
      }
      if (!f.elements.consent.checked) { bad(f.elements.consent, kind === "referral" ? "Please confirm the patient has agreed to this referral." : "Please tick the box so we can contact you about your request."); return; }
      if (Date.now() - started < 3000) { say("Please try again in a moment."); return; }

      if (kind === "callback") f.elements.message.value = "Please call me back. Preferred time: " + (f.elements.when.value || "Any time");
      var data = new URLSearchParams();
      new FormData(f).forEach(function (v, key) { if (typeof v === "string") data.append(key, v); });
      var when = "";
      if (kind === "booking" && f.elements.day) {
        var dv = f.elements.day.value, sv = (f.querySelector("input[name=slot]:checked") || {}).value || "";
        if (dv || sv) when = "Preferred day: " + (dv || "Any day") + ". Preferred time: " + (sv || "Either") + ".";
        if (when) data.set("message", when + (f.elements.message.value.trim() ? "\n" + f.elements.message.value.trim() : ""));
      }
      if (!cfg.formsEndpoint && kind === "xray") {
        // Preview without a forms backend: files can't travel over WhatsApp links, so ask for a secure link instead.
        track("whatsapp_click", { form_type: kind, method: "form_fallback", page_path: location.pathname });
        say("Secure uploads aren't switched on in this preview. Opening WhatsApp so we can send you a secure upload link.", true);
        window.open("https://wa.me/" + cfg.phone.replace(/\D/g, "") + "?text=" + encodeURIComponent("Hello Arha Dental Care, I'd like to send my X-rays before my visit. Name: " + name), "_blank", "noopener");
        return;
      }
      if (!cfg.formsEndpoint && kind === "referral") {
        var rmsg = ["Hello Arha Dental Care, I'd like to refer a patient.",
          "Referring dentist: " + name + ", " + f.elements.practice.value.trim(), "Phone: " + phone, "Email: " + f.elements.email.value.trim(),
          "Patient: " + f.elements.patient_name.value.trim(),
          "Referral for: " + f.elements.treatment.options[f.elements.treatment.selectedIndex].text, "Urgency: " + f.elements.urgent.value]
          .concat(files.length ? ["I'll send the X-rays and reports separately."] : []).join(String.fromCharCode(10));
        track("whatsapp_click", { form_type: kind, method: "form_fallback", page_path: location.pathname });
        say("Opening WhatsApp with the referral details. If it doesn't open, please call us on " + cfg.phone + ".", true);
        window.open("https://wa.me/" + cfg.phone.replace(/\D/g, "") + "?text=" + encodeURIComponent(rmsg), "_blank", "noopener");
        return;
      }
      if (!cfg.formsEndpoint) {
        // Preview without a forms backend: hand the request over to WhatsApp instead of losing it.
        var t = f.elements.treatment && f.elements.treatment.value ? f.elements.treatment.options ? f.elements.treatment.options[f.elements.treatment.selectedIndex].text : f.elements.treatment.value : "";
        var msg = "Hello Arha Dental Care, I'd like to " + (kind === "booking" ? "request an appointment" : kind === "callback" ? "arrange a call back" : "ask a question") +
          ".\nName: " + name + "\nPhone: " + phone + (f.elements.concern && f.elements.concern.value ? "\nQuery: " + f.elements.concern.value : "") + (t ? "\nAbout: " + t : "") + (f.elements.when && f.elements.when.value ? "\nPreferred time: " + f.elements.when.value : "") + (when ? "\n" + when : "") +
          (f.elements.message.value.trim() ? "\n" + f.elements.message.value.trim() : "");
        track("whatsapp_click", { form_type: f.getAttribute("data-form"), method: "form_fallback", page_path: location.pathname });
        say("Opening WhatsApp with your message. If it doesn't open, please call us on " + cfg.phone + ".", true);
        window.open("https://wa.me/" + cfg.phone.replace(/\D/g, "") + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
        return;
      }
      var btn = $("button[type=submit]", f); btn.disabled = true;
      say(files.length ? "Uploading files and sending…" : "Sending…", true);
      // Files go as base64 fields (Apps Script can't read multipart uploads): file1_name, file1_type, file1_data, …
      Promise.all(files.map(function (file) {
        return new Promise(function (ok, bad) {
          var rd = new FileReader();
          var type = file.type || (/\.zip$/i.test(file.name) ? "application/zip" : /\.dcm$/i.test(file.name) ? "application/dicom" : "application/octet-stream");
          rd.onload = function () { ok({ name: file.name, type: type, data: String(rd.result).split(",")[1] || "" }); };
          rd.onerror = bad; rd.readAsDataURL(file);
        });
      })).then(function (enc) {
        enc.forEach(function (x, i) { data.append("file" + (i + 1) + "_name", x.name); data.append("file" + (i + 1) + "_type", x.type); data.append("file" + (i + 1) + "_data", x.data); });
        return fetch(cfg.formsEndpoint, { method: "POST", body: data });
      })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j || !j.ok) throw new Error((j && j.error) || "failed");
          // the only lead event: the forms backend confirmed it received the request (j.ok)
          track("generate_lead", { form_type: f.getAttribute("data-form"), page_path: location.pathname });
          if (kind === "xray") track("xray_upload_submit", { files: files.length });
          f.style.minHeight = f.offsetHeight + "px"; f.classList.add("is-sent");
          f.reset(); started = Date.now();
          say(kind === "referral" ? "Thank you. We've received the referral and will confirm by email or phone." :
            kind === "callback" ? "Thank you. We'll call you back during opening hours." :
            kind === "xray" ? "Thank you. Your files are with us securely; we'll be in touch on WhatsApp or by email." : "Thank you. We've received your request and will call or WhatsApp you during opening hours.", true);
          if (window.turnstile) try { turnstile.reset(); } catch (e) {}
          statusEl.setAttribute("tabindex", "-1"); statusEl.focus();
        })
        .catch(function () { say("Sorry, that didn't go through. Please call us on " + cfg.phone + " or WhatsApp us."); })
        .then(function () { btn.disabled = false; });
    });
  });

  /* ---------------------------------------------------------- Arrange a call back (top bar, drawer): native <dialog> */
  var cbk = $("#callback");
  $$("[data-callback]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (!cbk || !cbk.showModal) { location.href = "/contact/#book"; return; }
      var dr = $("#drawer");
      if (dr && dr.classList.contains("is-open")) { var dc = $("[data-drawer-close]", dr); if (dc) dc.click(); }
      cbk.showModal(); cbk._opener = b;
      var nm = $("input[name=name]", cbk); if (nm) nm.focus();
      track("callback_open");
    });
  });
  if (cbk && cbk.showModal) {
    $("[data-dialog-close]", cbk).addEventListener("click", function () { cbk.close(); });
    cbk.addEventListener("click", function (e) { if (e.target === cbk) cbk.close(); });
    cbk.addEventListener("close", function () { if (cbk._opener && cbk._opener.offsetParent) cbk._opener.focus(); });
  }

  /* ---------------------------------------------------------- floating consult button: one round icon + a two-choice panel */
  var fab = $("[data-fab]");
  if (fab) {
    var tog = $("[data-fab-toggle]", fab), panel = $(".fab__panel", fab), cookieBox = $("#cookie"), callBar = $("[data-callbar]");
    var isOpen = false;
    var setOpen = function (open, focusBtn) {
      isOpen = open; fab.classList.toggle("is-open", open);
      tog.setAttribute("aria-expanded", open ? "true" : "false");
      tog.setAttribute("aria-label", open ? "Close the booking options" : "Book a consultation");
      if (open) { panel.hidden = false; requestAnimationFrame(function () { panel.classList.add("is-in"); }); }
      else { panel.classList.remove("is-in"); setTimeout(function () { if (!isOpen) panel.hidden = true; }, 260); }
      if (!open && focusBtn) tog.focus();
    };
    tog.addEventListener("click", function () { setOpen(!isOpen); if (isOpen) { var f = $(".fab__opt", panel); if (f) setTimeout(function () { f.focus(); }, 30); } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && isOpen) setOpen(false, true); });
    document.addEventListener("click", function (e) { if (isOpen && !fab.contains(e.target)) setOpen(false); });
    fab.addEventListener("focusout", function (e) { if (isOpen && e.relatedTarget && !fab.contains(e.relatedTarget)) setOpen(false); });
    // always shown (CSS); it only lifts clear of the cookie banner and the docked call bar, with a transform
    var syncFab = function () {
      // lift only for a bar or banner docked at the bottom of the screen (on phones the cookie banner sits at the top)
      var h = 0, vh = window.innerHeight;
      var dock = function (el) {
        if (!el || el.hidden || getComputedStyle(el).display === "none") return 0;
        var r = el.getBoundingClientRect();
        return r.bottom >= vh - 2 && r.top > vh / 2 ? Math.round(r.height) : 0;
      };
      if (callBar && callBar.classList.contains("is-shown")) h = Math.max(h, dock(callBar));
      h = Math.max(h, dock(cookieBox));
      fab.style.setProperty("--fab-lift", h + "px");
      fab.classList.toggle("is-lifted", h > 0);
    };
    if ("MutationObserver" in window) {
      if (cookieBox) new MutationObserver(syncFab).observe(cookieBox, { attributes: true, attributeFilter: ["hidden"] });
      if (callBar) new MutationObserver(syncFab).observe(callBar, { attributes: true, attributeFilter: ["class"] });
    }
    if ("ResizeObserver" in window && cookieBox) new ResizeObserver(syncFab).observe(cookieBox);
    window.addEventListener("resize", syncFab);
    syncFab();
  }

  /* ---------------------------------------------------------- accordions opened by a link to them (#id) */
  var openHash = function () {
    var id = location.hash.slice(1), d = id && document.getElementById(id);
    if (d && d.tagName === "DETAILS") { d.open = true; d.classList.add("is-on"); }
  };
  openHash(); window.addEventListener("hashchange", openHash);

  /* ---------------------------------------------------------- before/after drag slider (case pages) */
  /* case close-ups: one BEFORE/AFTER pair at a time, arrows step through them (without JS every pair shows) */
  $$("[data-pairs]").forEach(function (sec) {
    var pairs = $$("[data-pair]", sec), n = $("[data-pair-n]", sec), i = 0;
    if (pairs.length < 2) return;
    sec.classList.add("is-paged");
    var show = function (k) {
      i = (k + pairs.length) % pairs.length;
      pairs.forEach(function (p, j) { p.hidden = j !== i; p.classList.toggle("is-on", j === i); });
      if (n) n.textContent = i + 1;
    };
    $("[data-pair-prev]", sec).addEventListener("click", function () { show(i - 1); });
    $("[data-pair-next]", sec).addEventListener("click", function () { show(i + 1); });
    show(0);
  });
  $$("[data-ba]").forEach(function (box) {
    var r = $(".baslider__range", box);
    var set = function () { box.style.setProperty("--pos", r.value + "%"); };
    r.addEventListener("input", set); set();
    // drag anywhere on the photo (mouse, pen or finger); the range input keeps the keyboard and screen-reader control
    var drag = false;
    var at = function (e) {
      var b = box.getBoundingClientRect(), v = Math.round(((e.clientX - b.left) / b.width) * 100);
      r.value = Math.max(0, Math.min(100, v)); set();
    };
    box.addEventListener("pointerdown", function (e) {
      if (e.button > 0) return;
      drag = true; box.classList.add("is-dragging"); at(e);
      try { box.setPointerCapture(e.pointerId); } catch (x) {}
      r.focus({ preventScroll: true }); e.preventDefault();
    });
    box.addEventListener("pointermove", function (e) { if (drag) at(e); });
    var stop = function () { drag = false; box.classList.remove("is-dragging"); };
    box.addEventListener("pointerup", stop); box.addEventListener("pointercancel", stop);
    box.classList.add("is-ready");
  });

  /* ---------------------------------------------------------- click-to-load map (no Google script until asked) */
  $$("[data-map-load]").forEach(function (b) {
    b.addEventListener("click", function () {
      var box = b.closest("[data-map-facade]");
      if (!box || box.dataset.loaded) return;
      box.dataset.loaded = "1";
      var f = document.createElement("iframe");
      f.src = box.getAttribute("data-map-facade"); f.title = "Map showing Arha Dental Care on Peddar Road";
      f.referrerPolicy = "no-referrer-when-downgrade"; f.setAttribute("allowfullscreen", "");
      box.insertBefore(f, box.firstChild); box.classList.add("is-loaded"); b.hidden = true;
      track("map_load");
    });
  });

  /* ---------------------------------------------------------- 360 view (Pannellum 2.5.6, MIT, self-hosted) */
  $$("[data-pano]").forEach(function (box) {
    var start = $("[data-pano-start]", box), raw = box.getAttribute("data-pano-cfg");
    if (!start || !raw) return;
    var conf = JSON.parse(raw);
    var load = function (tag, attrs) {
      return new Promise(function (ok, bad) {
        var el = document.createElement(tag);
        Object.keys(attrs).forEach(function (k) { el[k] = attrs[k]; });
        el.onload = ok; el.onerror = bad; document.head.appendChild(el);
      });
    };
    start.addEventListener("click", function () {
      var label = start.innerHTML; start.disabled = true; start.textContent = "Loading…";
      // phones get the 4096 px file (the WebGL texture limit on most of them); larger screens the full-size one
      var keys = Object.keys(conf.files), small = Math.max(screen.width, screen.height) < 1400 || !conf.files["6000"];
      var src = small ? (conf.files["4096"] || conf.files[keys[0]]) : conf.files["6000"];
      Promise.all([load("link", { rel: "stylesheet", href: "/static/vendor/pannellum/pannellum.css" }),
                   load("script", { src: "/static/vendor/pannellum/pannellum.js" })])
        .then(function () {
          var v = $(".pano__viewer", box);
          v.hidden = false; box.classList.add("is-live");
          window.pannellum.viewer(v, { type: "equirectangular", panorama: src, autoLoad: true, hfov: conf.hfov || 100, yaw: conf.yaw || 0,
            showZoomCtrl: true, keyboardZoom: true, mouseZoom: false, compass: false });
          v.setAttribute("role", "application");
          v.setAttribute("aria-label", "360 degree view of Arha Dental Care. Drag, swipe or use the arrow keys to look around.");
          v.tabIndex = 0; v.focus();
          track("pano_open");
        })
        .catch(function () { start.disabled = false; start.innerHTML = label; });
    });
  });
})();

/* Featured reviews carousel ([data-rspot]): arrows, dots, keyboard arrows, swipe / drag, 7 s auto-advance that pauses on
   hover, focus, while off-screen or in a background tab, and never runs with reduced motion. */
(function () {
  var root = document.querySelector("[data-rspot]");
  if (!root) return;
  var slides = [].slice.call(root.querySelectorAll("[data-rspot-slide]"));
  var dots = [].slice.call(root.querySelectorAll("[data-rspot-dot]"));
  var stage = root.querySelector("[data-rspot-stage]");
  var n = slides.length, i = 0, timer = null, hover = false, focus = false, seen = true;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (n < 2) return;
  slides.forEach(function (s, k) { if (k) s.inert = true; });
  function show(k, dir, user) {
    k = (k + n) % n; if (k === i) return;
    if (dir === undefined) dir = k > i ? 1 : -1;
    var from = slides[i], to = slides[k];
    to.classList.remove("is-out-l", "is-from-l");
    if (dir < 0) { to.style.transition = "none"; to.classList.add("is-from-l"); void to.offsetWidth; to.style.transition = ""; }
    from.classList.remove("is-on", "is-from-l"); if (dir > 0) from.classList.add("is-out-l"); else from.classList.remove("is-out-l");
    from.setAttribute("aria-hidden", "true"); from.inert = true;
    to.classList.remove("is-from-l"); to.classList.add("is-on"); to.removeAttribute("aria-hidden"); to.inert = false;
    dots[i] && dots[i].removeAttribute("aria-current"); dots[k] && dots[k].setAttribute("aria-current", "true");
    i = k;
    if (user) { stage.setAttribute("aria-live", "polite"); restart(); }
  }
  function tick() { if (!hover && !focus && seen && !document.hidden) show(i + 1, 1); }
  function restart() { if (reduce) return; clearInterval(timer); timer = setInterval(tick, 7000); }
  root.querySelector("[data-rspot-prev]").addEventListener("click", function () { show(i - 1, -1, true); });
  root.querySelector("[data-rspot-next]").addEventListener("click", function () { show(i + 1, 1, true); });
  dots.forEach(function (d, k) { d.addEventListener("click", function () { show(k, undefined, true); }); });
  root.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); show(i + 1, 1, true); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); show(i - 1, -1, true); }
  });
  root.addEventListener("mouseenter", function () { hover = true; });
  root.addEventListener("mouseleave", function () { hover = false; });
  root.addEventListener("focusin", function () { focus = true; });
  root.addEventListener("focusout", function (e) { if (!root.contains(e.relatedTarget)) focus = false; });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { seen = en[0].isIntersecting; }).observe(root);
  // swipe on touch, drag with the mouse: a 40px horizontal move changes the review
  var x0 = null, y0 = 0, pid = null;
  stage.addEventListener("pointerdown", function (e) { if (e.button) return; x0 = e.clientX; y0 = e.clientY; pid = e.pointerId; });
  stage.addEventListener("pointermove", function (e) {
    if (x0 === null || e.pointerId !== pid) return;
    if (Math.abs(e.clientX - x0) > 8 && Math.abs(e.clientX - x0) > Math.abs(e.clientY - y0)) { root.classList.add("is-drag"); if (e.pointerType === "mouse") e.preventDefault(); }
  });
  function end(e) {
    if (x0 === null || e.pointerId !== pid) return;
    var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; root.classList.remove("is-drag");
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1, true);
  }
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", function () { x0 = null; root.classList.remove("is-drag"); });
  stage.addEventListener("dragstart", function (e) { e.preventDefault(); });
  restart();
})();

/* ============================================================ v5 world-class pass (Dec 2026)
   Ported from v7 and matched to v5: treatment finder, implant / bridge / denture comparison, how an implant is built,
   driving-route tabs. Plus analytics through the same consent-gated track(): scroll_depth (50 / 90), form_start,
   treatment_finder_use. Nothing here moves layout after load (CLS 0). */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var track = function (n, p) { if (window.arhaTrack) window.arhaTrack(n, p || {}); };
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* treatment finder: one question, one follow-up, then the page (no diagnosis wording) */
  $$("[data-finder]").forEach(function (box) {
    var steps = $$("[data-finder-step]", box);
    function show(el) {
      steps.forEach(function (s) { s.hidden = s !== el; });
      var f = $("button, a", el); if (f) f.focus({ preventScroll: true });
      var top = box.getBoundingClientRect().top;
      if (top < 80) window.scrollBy({ top: top - 120, behavior: reduceMotion ? "auto" : "smooth" });
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-finder-pick")) {
        var id = b.getAttribute("data-finder-pick");
        show($('[data-finder-direct="' + id + '"]', box) || $('[data-finder-for="' + id + '"]', box));
        track("treatment_finder_use", { step: "pick", choice: id, page_path: location.pathname });
      } else if (b.hasAttribute("data-finder-answer")) {
        var r = b.getAttribute("data-finder-answer");
        show($('[data-finder-res="' + r + '"]', box));
        track("treatment_finder_use", { step: "result", choice: r, page_path: location.pathname });
      } else if (b.hasAttribute("data-finder-back")) show(steps[0]);
    });
  });

  /* implant vs bridge vs denture: highlight one column (desktop) or show only it (phones) */
  $$("[data-compare]").forEach(function (ui) {
    var btns = $$("[data-compare-pick]", ui);
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        ui.setAttribute("data-pick", b.getAttribute("data-compare-pick"));
        btns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      });
    });
  });

  /* how an implant is built: plays implant -> abutment -> crown once in view; the three buttons show one stage */
  var ia = $("[data-ianim]");
  if (ia) {
    var iaBtns = $$("[data-ianim-go]"), iaTimers = [];
    var iaSet = function (n) {
      ia.classList.toggle("is-s1", n === 1); ia.classList.toggle("is-s2", n === 2); ia.classList.toggle("is-s3", n === 3);
      iaBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-ianim-go") === String(n) ? "true" : "false"); });
    };
    var iaStop = function () { iaTimers.forEach(clearTimeout); iaTimers = []; };
    var iao = null;
    iaBtns.forEach(function (b) { b.addEventListener("click", function () { if (iao) iao.disconnect(); iaStop(); iaSet(+b.getAttribute("data-ianim-go")); }); });
    if (!reduceMotion && "IntersectionObserver" in window) {
      iaSet(0);
      iao = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return;
        iao.disconnect();
        [1, 2, 3].forEach(function (n, i) { iaTimers.push(setTimeout(function () { iaSet(n); }, 250 + i * 1300)); });
      }, { threshold: 0.4 });
      iao.observe(ia);
    }
  }

  /* tabs (driving routes): WAI-ARIA tabs with arrows, Home / End; without JavaScript every panel shows */
  $$("[data-tabs]").forEach(function (ui) {
    var list = $("[role=tablist]", ui), tabs = $$("[role=tab]", ui), panels = $$("[data-tabpanel]", ui);
    if (!list || !tabs.length) return;
    list.hidden = false;
    panels.forEach(function (p, i) { p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", tabs[i].id); p.tabIndex = 0; });
    var pick = function (i, focus) {
      tabs.forEach(function (t, j) { t.setAttribute("aria-selected", i === j ? "true" : "false"); t.tabIndex = i === j ? 0 : -1; panels[j].hidden = i !== j; });
      if (focus) tabs[i].focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { pick(i); });
      t.addEventListener("keydown", function (e) {
        var k = e.key, n = tabs.length, j = k === "ArrowRight" ? (i + 1) % n : k === "ArrowLeft" ? (i - 1 + n) % n : k === "Home" ? 0 : k === "End" ? n - 1 : -1;
        if (j > -1) { e.preventDefault(); pick(j, true); }
      });
    });
    pick(0);
  });

  /* phone contact bar: out of the way while the on-screen keyboard is up (a text field has focus, or the visual
     viewport is much shorter than the window) */
  var mbar = $("[data-mbar]");
  if (mbar) {
    var typing = function (el) { return el && (el.tagName === "TEXTAREA" || el.tagName === "SELECT" || (el.tagName === "INPUT" && !/^(checkbox|radio|submit|button|hidden|range|file)$/.test(el.type))); };
    var kbd = function () {
      var vv = window.visualViewport, small = vv ? vv.height < window.innerHeight * 0.78 : false;
      mbar.classList.toggle("is-kbd", typing(document.activeElement) || small);
    };
    document.addEventListener("focusin", kbd);
    document.addEventListener("focusout", function () { setTimeout(kbd, 60); });
    if (window.visualViewport) visualViewport.addEventListener("resize", kbd);
  }

  /* print: every accordion prints open, then goes back to how the visitor left it */
  var shut = [];
  addEventListener("beforeprint", function () { shut = $$("details:not([open])"); shut.forEach(function (d) { d.open = true; }); });
  addEventListener("afterprint", function () { shut.forEach(function (d) { d.open = false; }); shut = []; });

  /* B&W tiles on touch screens (no hover): colour a tile while it is mostly in view (round 5) */
  if ("IntersectionObserver" in window && window.matchMedia && matchMedia("(hover: none)").matches) {
    var czio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var seen = e.intersectionRect.height / Math.max(1, Math.min(e.boundingClientRect.height, window.innerHeight));
        e.target.classList.toggle("is-colour", e.isIntersecting && seen >= 0.6);
      });
    }, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] });
    $$(".xtile, .atile, .acard, .ework__card, .postcard, .epost, .edoc, .eperson, .eteam__card, .egal__grid figure").forEach(function (t) {
      if (t.querySelector("img")) czio.observe(t);
    });
  }

  /* 404: type to narrow the treatment list (the list stays complete without JavaScript) */
  $$("[data-filter]").forEach(function (box) {
    var q = $("[data-filter-q]", box), items = $$("[data-filter-list] li", box), none = $("[data-filter-none]", box);
    if (!q) return;
    q.hidden = false;
    q.addEventListener("input", function () {
      var v = q.value.trim().toLowerCase(), shown = 0;
      items.forEach(function (li) { var on = !v || li.textContent.toLowerCase().indexOf(v) > -1; li.hidden = !on; if (on) shown++; });
      none.hidden = shown > 0;
    });
  });

  /* scroll_depth: once per page at 50 % and 90 % of the document */
  var marks = [50, 90], sent = {}, ticking = false;
  var depth = function () {
    ticking = false;
    var h = document.documentElement.scrollHeight - innerHeight; if (h <= 0) return;
    var pct = (scrollY / h) * 100;
    marks.forEach(function (m) { if (!sent[m] && pct >= m) { sent[m] = 1; track("scroll_depth", { percent: m, page_path: location.pathname }); } });
  };
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(depth); } }, { passive: true });

  /* form_start: the first time a visitor types into or changes a field of each form */
  $$("form[data-form]").forEach(function (f) {
    var done = false;
    var go = function () { if (done) return; done = true; track("form_start", { form_type: f.getAttribute("data-form"), page_path: location.pathname }); };
    f.addEventListener("input", go); f.addEventListener("change", go);
  });
})();

