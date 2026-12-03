/* Arha Dental Care v5: International & NRI trip planner (/international-patients/ only).
   Three questions, one at a time (Dec 2026, like the owner's demo); state kept in the URL. Sample timings come from
   content/travel-plans.yaml and stay marked [[TBC]] until the clinic confirms them. Nothing is sent anywhere: the
   visitor chooses to share the plan on WhatsApp. */
(function () {
  "use strict";
  var root = document.querySelector("[data-planner]");
  if (!root) return;
  var D = JSON.parse(document.getElementById("plan-data").textContent);
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var NL = String.fromCharCode(10);
  var track = function (n, p) { if (window.arhaTrack) window.arhaTrack(n, p || {}); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  // [[TBC: note || fallback]]: the tag shows only in review mode (html.review); visitors see the fallback, if any.
  var split = function (b) { var i = b.indexOf("||"); return i < 0 ? [b.trim(), ""] : [b.slice(0, i).trim(), b.slice(i + 2).trim()]; };
  var tbc = function (s) { return esc(s).replace(/\[\[TBC:?\s*([^\]]*)\]\]/g, function (_, b) { var x = split(b);
    return '<mark class="tbc" title="To be confirmed by the clinic">[[TBC: ' + x[0] + ']]</mark>' + (x[1] ? '<span class="tbc-fb">' + x[1] + "</span>" : ""); }); };
  var strip = function (s) { return String(s).replace(/\s*\[\[TBC:?([^\]]*)\]\]/g, function (_, b) { var f = split(b)[1]; return f ? " " + f : ""; }).trim(); };
  var T = {}, C = {};
  D.plans.treatments.forEach(function (t) { T[t.id] = t; });
  D.countries.forEach(function (c) { C[c.id] = c; });

  /* ------------------------------------------------------------ time zones (DST-aware, from the browser's Intl data) */
  var browserTz = (Intl.DateTimeFormat().resolvedOptions().timeZone) || "UTC";
  function offsetMin(tz, date) {
    var p = {};
    new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
      .formatToParts(date).forEach(function (x) { p[x.type] = x.value; });
    return Math.round((Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute) - date.getTime()) / 60000);
  }
  function fmt(mins) {
    var h = Math.floor(mins / 60), m = mins % 60;
    return (h % 12 || 12) + (m ? ":" + (m < 10 ? "0" : "") + m : "") + (h < 12 ? " am" : " pm");
  }
  function tzInfo(tz, label) {
    var now = new Date(); now.setSeconds(0, 0);
    var cOff = offsetMin(D.clinicTz, now), lOff = offsetMin(tz, now), d = cOff - lOff, a = Math.abs(d);
    var gap = Math.floor(a / 60) + (Math.floor(a / 60) === 1 ? " hour" : " hours") + (a % 60 ? " " + (a % 60) + " minutes" : "");
    var diff = d === 0 ? "Mumbai is on the same time as " + label + "." : "Mumbai is " + gap + (d > 0 ? " ahead of " : " behind ") + label + " today.";
    var open = (D.hours || []).filter(Boolean)[0], hrs = "";
    if (open) {
      var conv = function (t) {
        var x = t.split(":"), mins = +x[0] * 60 + +x[1] - d, shift = Math.floor(mins / 1440);
        mins = ((mins % 1440) + 1440) % 1440;
        return fmt(mins) + (shift > 0 ? " (next day)" : shift < 0 ? " (previous day)" : "");
      };
      hrs = "Clinic hours, Monday to Saturday " + fmt(+open[0].split(":")[0] * 60 + +open[0].split(":")[1]) + " to " +
        fmt(+open[1].split(":")[0] * 60 + +open[1].split(":")[1]) + " in Mumbai, are " + conv(open[0]) + " to " + conv(open[1]) + " " + label + " time.";
    }
    return { diff: diff, hours: hrs };
  }

  /* Country tabs further down the page: time difference for every listed city, and keyboard-operable tabs */
  $$("[data-tzdiff]").forEach(function (dd) {
    var tzs = dd.getAttribute("data-tzdiff").split(",").filter(Boolean), labels = dd.getAttribute("data-tzlabels").split("|");
    if (!tzs.length) { tzs = [browserTz]; labels = ["your"]; }
    dd.innerHTML = tzs.map(function (tz, k) {
      var lab = labels[k] === "your" ? "your" : labels[k].replace(/ \(.*\)$/, ""), info = tzInfo(tz, lab === "your" ? "you" : lab);
      return "<span class=\"tzrow\">" + esc(info.diff) + " " + esc(info.hours.replace(" you time", " your time")) + "</span>";
    }).join("");
  });
  var tabs = $$("[data-tab]");
  function selectTab(t, focus) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute("aria-selected", on ? "true" : "false"); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) t.focus();
  }
  tabs.forEach(function (t, k) {
    t.addEventListener("click", function () { selectTab(t); });
    t.addEventListener("keydown", function (e) {
      var n = e.key === "ArrowRight" ? k + 1 : e.key === "ArrowLeft" ? k - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
      if (n === null) return;
      e.preventDefault(); selectTab(tabs[(n + tabs.length) % tabs.length], true);
    });
  });

  /* ------------------------------------------------------------ planner: three questions, one at a time */
  root.hidden = false;
  var form = $(".pform", root), steps = $$(".pstep", root), result = $("[data-presult]", root);
  var back = $("[data-pback]", root), next = $("[data-pnext]", root), nodates = $("[data-pnodates]", root), err = $("[data-perr]", root);
  var bar = $(".planner__bar", root), count = $("[data-pcount]", root), step = 1, started = false, nd = false, busy = false;
  var el = form.elements, N = 3, ADVANCE = 280;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function val(name) { var r = $$('input[name="' + name + '"]:checked', form); return r.length ? r[0].value : ""; }
  function country() { return C[val("c")]; }
  function zone() {
    var c = country();
    if (!c) return null;
    if (!c.zones.length) return { tz: browserTz, label: "you" };
    return { tz: c.zones[0].tz, label: c.zones[0].label.replace(/ \(.*\)$/, "") };
  }
  function saveUrl(showResult) {
    var q = new URLSearchParams();
    if (val("t")) q.set("t", val("t"));
    if (val("c")) q.set("c", val("c"));
    if (nd) q.set("nd", "1"); else q.set("n", el.n.value);
    q.set("step", showResult ? "plan" : String(step));
    history.replaceState(null, "", location.pathname + "?" + q.toString() + "#planner");
  }
  function check(n) {
    if (n === 1 && !val("t")) return "Please choose one option.";
    if (n === 2 && !val("c")) return "Please choose where you're travelling from.";
    if (n === 3 && !nd && !(+el.n.value >= 1)) return "Please add how many days you'll be in Mumbai.";
    return "";
  }
  function progress(n, label) {
    bar.setAttribute("aria-valuenow", Math.min(n, N)); $("span", bar).style.width = (Math.min(n, N) / N * 100) + "%";
    count.textContent = label || "Question " + n + " of " + N;
  }
  function go(n, focus) {
    step = n; err.textContent = "";
    steps.forEach(function (s) { s.hidden = +s.getAttribute("data-step") !== n; s.classList.remove("is-leaving"); });
    form.hidden = false; result.hidden = true;
    progress(n);
    back.hidden = n === 1;
    next.hidden = nodates.hidden = n !== N;
    if (focus) { $('.pstep[data-step="' + n + '"] .pstep__h', root).focus({ preventScroll: true }); scrollIntoViewIfNeeded(); }
    saveUrl(false);
  }
  // leave the current question softly, then show the next one (the CSS fades it in)
  function advance(to) {
    if (busy) return; busy = true;
    var cur = $('.pstep[data-step="' + step + '"]', root);
    if (!reduce) cur.classList.add("is-leaving");
    setTimeout(function () {
      busy = false;
      if (to > N) show(true); else { go(to, true); track("planner_step", { step: to }); }
    }, reduce ? 0 : 220);
  }
  function scrollIntoViewIfNeeded() {
    var r = root.getBoundingClientRect();
    if (r.top < 0 || r.top > innerHeight * 0.4) root.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
  }
  function start() { if (!started) { started = true; track("planner_start", {}); } }

  // single-choice answers: a tap (or Enter / Space) chooses and moves on; arrow keys only move between answers
  var key = "";
  form.addEventListener("keydown", function (e) {
    key = e.key;
    var r = e.target;
    if (e.key === "Enter" && r.type === "radio") {
      e.preventDefault(); r.checked = true; picked(r);
    }
  });
  form.addEventListener("pointerdown", function () { key = ""; });
  // click (not change) so that tapping the answer already chosen, after Back, still moves on; arrow keys also fire a
  // click on radios, so those are skipped
  form.addEventListener("click", function (e) {
    var r = e.target;
    if (r.type !== "radio" || !r.closest("[data-auto]")) return;
    start();
    if (!/^Arrow|^Home$|^End$/.test(key)) picked(r);
    key = "";
    saveUrl(false);
  });
  form.addEventListener("change", function () { start(); saveUrl(false); });
  function picked(r) {
    var lab = r.closest(".pchip");
    $$(".pchip.is-picked", form).forEach(function (x) { x.classList.remove("is-picked"); });
    lab.classList.add("is-picked");
    var from = step;
    setTimeout(function () { lab.classList.remove("is-picked"); if (step === from) advance(step + 1); }, reduce ? 0 : ADVANCE);
  }
  $$("[data-pn]", root).forEach(function (b) {
    b.addEventListener("click", function () {
      start(); nd = false;
      el.n.value = Math.min(120, Math.max(1, (+el.n.value || 0) + +b.getAttribute("data-pn")));
      saveUrl(false);
    });
  });
  nodates.addEventListener("click", function () { start(); nd = true; advance(N + 1); });
  form.addEventListener("submit", function (e) {
    e.preventDefault(); start();
    var msg = check(step);
    if (msg) { err.textContent = msg; return; }
    if (step === N) nd = false;
    advance(step + 1);
  });
  back.addEventListener("click", function () { go(Math.max(1, step - 1), true); });

  /* ------------------------------------------------------------ the plan */
  function verdict(sel) {
    var n = nd ? 0 : +el.n.value;
    if (sel.some(function (t) { return t.fit === "video"; }))
      return { k: "video", h: "Best confirmed after a video consultation", p: "This treatment depends on what the dentist sees, so the number of visits and trips is agreed after a video consultation and your X-rays." };
    if (sel.some(function (t) { return t.fit === "two"; }))
      return { k: "two", h: "Needs two trips", p: "Part of this treatment needs a healing period of some months between visits. Plan one trip to start treatment and a second to finish it." };
    var need = Math.max.apply(null, sel.map(function (t) { return t.min_days; }));
    if (n && n < need)
      return { k: "video", h: "Best confirmed after a video consultation", p: "Your stay may be shorter than this treatment usually needs (about " + need + " days). We can look at what's possible in the time you have." };
    return { k: "one", h: "Fits in one trip", p: "Allow about " + need + (need === 1 ? " day" : " days") + " in Mumbai, with a spare day before you fly. [[TBC: confirm sample durations]]" };
  }
  function uniq(list) { var seen = {}; return list.filter(function (x) { var k = strip(x); if (!k || seen[k]) return false; seen[k] = 1; return true; }); }
  function visitsHtml(trips) {
    return (trips || []).map(function (tr) {
      return '<div class="ptl__trip"><p class="ptl__t">' + esc(tr.title) + '</p><ol>' + tr.visits.map(function (v) {
        return '<li><span class="ptl__day">' + esc(v.day) + "</span><span>" + esc(v.what) + " " + tbc(v.tbc || "") + "</span></li>";
      }).join("") + "</ol></div>";
    }).join("");
  }
  function planText(sel, v) {
    var c = country();
    var lines = ["Hello Arha Dental Care, I'm planning dental treatment during a trip to Mumbai."];
    lines.push("Travelling from: " + c.name);
    lines.push("Treatment: " + sel.map(function (t) { return t.label; }).join(", "));
    lines.push(nd ? "Dates: not fixed yet" : "Days in Mumbai: " + el.n.value);
    lines.push("Planner result: " + v.h);
    return lines.join(NL);
  }
  function show(fresh) {
    var sel = [T[val("t")]].filter(Boolean);
    if (!sel.length || !country()) { go(1, true); return; }
    var v = verdict(sel), z = zone(), g = D.general, info = tzInfo(z.tz, z.label === "you" ? "you" : z.label);
    var own = [].concat.apply([], sel.map(function (t) { return t.before || []; }));
    var xr = /X-rays?/i, ownX = own.some(function (x) { return xr.test(x); });
    var before = uniq(["Send recent X-rays with the secure form below, if you have them"].concat(g.before.filter(function (x) { return !(xr.test(x) && ownX); }), own));
    var here = uniq(["X-rays can be taken at your first visit"].concat(g.here.concat.apply(g.here, sel.map(function (t) { return t.here || []; }))));
    var after = uniq(g.after.concat.apply(g.after, sel.map(function (t) { return t.after || []; })));
    var list = function (a) { return "<ul>" + a.map(function (x) { return "<li>" + tbc(x) + "</li>"; }).join("") + "</ul>"; };
    var when = nd ? "Dates not fixed yet" : el.n.value + " days in Mumbai";
    var waText = planText(sel, v);
    var waUrl = "https://wa.me/" + D.whatsapp + "?text=" + encodeURIComponent(waText);
    var vcUrl = "https://wa.me/" + D.whatsapp + "?text=" + encodeURIComponent(waText + NL + NL + "I'd like to book a video consultation.");
    result.innerHTML =
      '<div class="presult__top presult__top--' + v.k + '"><h3>' + esc(v.h) + "</h3><p>" + tbc(v.p) + "</p>" +
      '<p class="presult__meta">' + esc(sel[0].label) + " · " + esc(country().name) + " · " + esc(when) + "</p>" +
      '<p class="presult__time">' + esc(info.diff) + " " + esc(info.hours.replace(" you time", " your time")) + "</p>" +
      '<p class="presult__note">' + esc(D.plans.note) + "</p></div>" +
      '<div class="presult__tl">' + sel.map(function (t) {
        return '<article class="ptl"><h4>' + esc(t.label) + "</h4>" + visitsHtml(t.trips) +
          (t.gap ? '<p class="ptl__gap">' + tbc(t.gap) + "</p>" : "") + visitsHtml(t.trips_after) + "</article>";
      }).join("") + "</div>" +
      '<div class="presult__cols"><div><h4>Before you fly</h4>' + list(before) + "</div><div><h4>While you're here</h4>" + list(here) +
      "</div><div><h4>After you go home</h4>" + list(after) + "</div></div>" +
      '<div class="presult__btns">' +
      '<a class="btn btn--solid" href="' + esc(waUrl) + '" target="_blank" rel="noopener" data-pa="wa">WhatsApp my plan</a>' +
      '<a class="btn" href="' + esc(vcUrl) + '" target="_blank" rel="noopener" data-pa="vc">Book a video consultation</a>' +
      '<button class="btn" type="button" data-pa="print">Print</button>' +
      '<button class="btn" type="button" data-pa="again">Start again</button></div>';
    form.hidden = true; result.hidden = false;
    progress(N, "Your plan is ready"); $("span", bar).style.width = "100%";
    saveUrl(true);
    if (fresh) { track("planner_complete", { treatments: val("t"), country: val("c"), verdict: v.k }); result.focus({ preventScroll: true }); scrollIntoViewIfNeeded(); }
  }
  result.addEventListener("click", function (e) {
    var b = e.target.closest("[data-pa]");
    if (!b) return;
    var a = b.getAttribute("data-pa");
    if (a === "wa") track("plan_whatsapp", { country: val("c") });
    if (a === "vc") track("video_consult_click", { country: val("c") });
    if (a === "print") {
      track("plan_print", {});
      document.body.classList.add("print-plan");
      window.print();
      setTimeout(function () { document.body.classList.remove("print-plan"); }, 500);
    }
    if (a === "again") { form.reset(); nd = false; go(1, true); }
  });

  /* ------------------------------------------------------------ restore from the URL */
  var q = new URLSearchParams(location.search), hash0 = location.hash; // go() rewrites the URL; a plain visit keeps its own hash
  var pick = function (name, v) { var x = $('input[name="' + name + '"][value="' + String(v || "").replace(/[^a-z-]/g, "") + '"]', form); if (x) x.checked = true; };
  pick("t", (q.get("t") || "").split(",")[0]); pick("c", q.get("c"));
  if (q.get("nd")) nd = true;
  if (+q.get("n") >= 1) el.n.value = Math.min(120, +q.get("n"));
  var want = q.get("step"), reach = 1;
  while (reach < N && !check(reach)) reach++;
  if (want === "plan" && !check(1) && !check(2)) { go(N, false); show(false); }
  else { var sn = Math.min(+want || 1, reach); go(sn, false); if (!want) history.replaceState(null, "", location.pathname + hash0); }
  $$("[data-plan-start]").forEach(function (a) { a.addEventListener("click", start); });
})();
