/* 18 déc 2026 (Jeremy) : faire revenir les gens chaque jour.
   1. Accueil : « Bon retour » avec les relances à faire, la dernière recherche d'offres et le CV en cours.
   2. Offres : badge « Nouvelle » sur les offres apparues depuis la dernière visite (même recherche).
   3. Suivi des candidatures : notification du navigateur le jour d'une relance (serveur CVLibre, table cand_push).
   Français et anglais (/en/) dans le même fichier. Rien n'est envoyé au serveur sans l'accord de la personne. */
(function () {
  "use strict";
  var EN = /^\/en\//.test(location.pathname);
  var K = EN ? { cand: "cvl_cand_en", search: "cvlibre.en.jobsearch", cv: "cvlibre.en.v1" } : { cand: "cvl_cand", search: "cvlibre.jobsearch", cv: "cvlibre.v1" };
  var P = EN ? { jobs: "/en/jobs/", trk: "/en/application-tracker/", cv: "/en/resume-builder/" } : { jobs: "/offres-emploi/", trk: "/candidatures/", cv: "/creer-un-cv/" };
  var API = "https://cvlibre-ai-production.up.railway.app";
  var T = EN ? {
    hi: "Welcome back!", due: function (n) { return "🔔 " + n + (n > 1 ? " applications" : " application") + " to follow up"; },
    jobs: function (q, v) { return "💼 New jobs" + (q ? ": " + q : "") + (v ? " near " + v : ""); }, cv: "📄 Continue my resume",
    neu: "New", neuN: function (n) { return n + (n > 1 ? " new jobs" : " new job") + " since your last visit."; },
    sw: "🔔 Notify me in this browser on follow-up day", swOn: "✓ You will get a notification in this browser on follow-up day.",
    swNo: "Notifications are blocked: allow them in your browser settings.", swErr: "It did not work. Please try again later.", wait: "Turning on..."
  } : {
    hi: "Bon retour !", due: function (n) { return "🔔 " + n + (n > 1 ? " candidatures" : " candidature") + " à relancer"; },
    jobs: function (q, v) { return "💼 Nouvelles offres" + (q ? " : " + q : "") + (v ? " à " + v : ""); }, cv: "📄 Reprendre mon CV",
    neu: "Nouvelle", neuN: function (n) { return n + (n > 1 ? " nouvelles offres" : " nouvelle offre") + " depuis votre dernière visite."; },
    sw: "🔔 Me prévenir sur ce navigateur le jour d'une relance", swOn: "✓ Vous recevrez une notification sur ce navigateur le jour de chaque relance.",
    swNo: "Notifications bloquées : autorisez-les dans les réglages du navigateur.", swErr: "Ça n'a pas marché. Réessayez plus tard.", wait: "Activation..."
  };
  function get(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? d : v; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v)); } catch (e) {} }
  function stat(e, x) { try { window.CVSTAT && window.CVSTAT(e, x); } catch (er) {} }
  function pad(n) { return ("0" + n).slice(-2); }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function parse(s) { var p = String(s || "").split("-"); return new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1); }
  var css = document.createElement("style");
  css.textContent = ".rt-bar{max-width:1100px;margin:12px auto 0;padding:0 20px}.rt-hero{max-width:none;margin:0 0 16px;padding:0}.rt-in{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;padding:12px 14px;border-radius:14px;background:#e6ecfb}" +
    ".rt-in strong{font-size:1.02rem;color:#10213f;margin-right:4px}.rt-in a{display:inline-block;padding:7px 12px;border-radius:999px;background:#fff;color:#173ba3;font-weight:700;text-decoration:none;font-size:.95rem;border:1px solid #cfd6e2}" +
    ".rt-in a.rt-due{background:#fdeede;color:#9a3412;border-color:#f5c9a8}.rt-new{display:inline-block;margin:0 0 6px;padding:2px 9px;border-radius:999px;background:#dff3e6;color:#166534;font-size:.8rem;font-weight:800}" +
    ".rt-nn{margin:6px 0 0;font-weight:700;color:#166534}.rt-sw{display:flex;gap:10px;align-items:flex-start;margin:0 0 18px;padding:12px 14px;border-radius:10px;border:1px solid #cfd6e2;background:#fff;cursor:pointer;font-size:.95rem}" +
    ".rt-sw input{width:20px;height:20px;margin:2px 0 0;flex:none}.rt-sw small{display:block;margin-top:4px;color:#44526b}";
  document.head.appendChild(css);

  /* --- Relances à venir (même calcul que le suivi) --- */
  function cands() { var a = get(K.cand, []); return Array.isArray(a) ? a.filter(function (x) { return x && !x.del; }) : []; }
  function relDate(x) { if (!x.delay) return null; var d = parse(x.relance || x.date); if (!x.relance) d.setDate(d.getDate() + x.delay); return d; }
  function open(x) { return (x.st === "envoyee" || x.st === "relancee") && x.delay; }
  function dueNow() { var t = today(); return cands().filter(function (x) { var r = open(x) && relDate(x); return r && r <= t; }).length; }
  function upcoming() {
    var t = today();
    return cands().filter(open).map(function (x) { var r = relDate(x); return r && r >= t ? { d: iso(r), co: String(x.co || "").slice(0, 60), job: String(x.job || "").slice(0, 80) } : null; })
      .filter(Boolean).sort(function (a, b) { return a.d.localeCompare(b.d); }).slice(0, 60);
  }

  /* 1. Accueil */
  var home = location.pathname === "/" || location.pathname === "/index.html" || location.pathname === "/en/";
  if (home) {
    var links = [], n = dueNow(), s = get(K.search, {}) || {}, cv = get(K.cv, {}) || {};
    if (n) links.push(["rt-due", P.trk + "?src=retour", T.due(n), "relance"]);
    if (s.q || s.ville) links.push(["", P.jobs + "?" + new URLSearchParams({ q: s.q || "", ville: s.ville || "", src: "retour" }).toString(), T.jobs(s.q, s.ville), "offres"]);
    var hasCv = cv && (cv.name || cv.title || (cv.exp && cv.exp.length) || (cv.experiences && cv.experiences.length));
    if (hasCv) links.push(["", P.cv + "?src=retour", T.cv, "cv"]);
    if (links.length) {
      var bar = document.createElement("div"); bar.className = "rt-bar";
      var inn = document.createElement("div"); inn.className = "rt-in"; bar.appendChild(inn);
      var h = document.createElement("strong"); h.textContent = T.hi; inn.appendChild(h);
      links.forEach(function (l) { var a = document.createElement("a"); a.className = l[0]; a.href = l[1]; a.textContent = l[2]; a.addEventListener("click", function () { stat("retour_clic", l[3]); }); inn.appendChild(a); });
      var kick = document.querySelector(".hero-kicker");
      if (kick) { bar.className = "rt-bar rt-hero"; kick.parentNode.insertBefore(bar, kick); }
      else { var main = document.querySelector("main") || document.body; main.insertBefore(bar, main.firstChild); }
      stat("retour_vu", links.map(function (l) { return l[3]; }).join("+"));
    }
  }

  /* 2. Offres : nouvelles depuis la dernière visite */
  var list = document.getElementById("jb-list"), msg = document.getElementById("jb-msg");
  if (list) {
    var SEEN = "cvl_seen", key = "", seenBase = null, fresh = 0, tm = null;
    var idOf = function (c) { var h = c.querySelector("h2"), m = c.querySelector(".jb-meta"); return ((h ? h.textContent : "") + "|" + (m ? m.textContent : "")).toLowerCase().replace(/\s+/g, " ").trim().slice(0, 160); };
    var curKey = function () { var q = document.getElementById("jb-q"), v = document.getElementById("jb-ville"); return ((q ? q.value : "") + "|" + (v ? v.value : "")).toLowerCase().replace(/\s+/g, " ").trim(); };
    var scan = function () {
      var cards = list.querySelectorAll(".jb-card:not([data-rt])");
      if (!cards.length) return;
      var k = curKey(); if (k === "|") { Array.prototype.forEach.call(cards, function (c) { c.dataset.rt = "1"; }); return; }
      var all = get(SEEN, {}) || {};
      if (k !== key) { key = k; seenBase = all[k] ? all[k].ids || [] : null; fresh = 0; }
      var ids = all[k] && all[k].ids ? all[k].ids.slice() : [];
      Array.prototype.forEach.call(cards, function (c) {
        c.dataset.rt = "1"; var id = idOf(c);
        if (seenBase && seenBase.indexOf(id) < 0 && !c.classList.contains("jb-own")) { var b = document.createElement("span"); b.className = "rt-new"; b.textContent = T.neu; c.insertBefore(b, c.firstChild); fresh++; }
        if (ids.indexOf(id) < 0) ids.unshift(id);
      });
      all[k] = { ids: ids.slice(0, 300), t: Date.now() };
      var ks = Object.keys(all).sort(function (a, b) { return (all[b].t || 0) - (all[a].t || 0); }); ks.slice(10).forEach(function (x) { delete all[x]; });
      set(SEEN, all);
      if (fresh && msg) { var p = document.getElementById("rt-nn"); if (!p) { p = document.createElement("p"); p.id = "rt-nn"; p.className = "rt-nn"; msg.insertAdjacentElement("afterend", p); } p.textContent = T.neuN(fresh); }
      if (fresh) stat("offres_nouvelles", String(fresh));
    };
    var form = document.getElementById("jb-form");
    if (form) form.addEventListener("submit", function () { var p = document.getElementById("rt-nn"); if (p) p.remove(); }, true);
    new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(scan, 250); }).observe(list, { childList: true });
    scan();
  }

  /* 3. Notification du navigateur le jour d'une relance */
  var ua = navigator.userAgent || "";
  var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  var canPush = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window && !(ios && !standalone);
  if (!canPush) return;
  var ON = "cvl_rpush", HASH = "cvl_rpush_h";
  var isOn = function () { try { return localStorage.getItem(ON) === "1"; } catch (e) { return false; } };
  function reg() { return navigator.serviceWorker.getRegistration(P.trk); }
  function sendList(sub, force) {
    var due = upcoming(), h = JSON.stringify(due);
    if (!force) { try { if (localStorage.getItem(HASH) === h) return Promise.resolve(true); } catch (e) {} }
    return fetch(API + "/rappels/set", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sub: sub.toJSON(), due: due, lang: EN ? "en" : "fr" }) })
      .then(function (r) { return r.json(); }).then(function (j) { if (j && j.ok) { set(HASH, h); return true; } return false; });
  }
  function sync() {
    if (!isOn()) return;
    reg().then(function (r) { return r && r.pushManager.getSubscription(); }).then(function (sub) { if (sub) return sendList(sub, false); }).catch(function () {});
  }
  sync();
  setInterval(sync, 5000);

  var anchor = document.getElementById("cd-sync");
  if (!anchor) return;
  var lab = document.createElement("label"); lab.className = "rt-sw";
  var cb = document.createElement("input"); cb.type = "checkbox"; cb.checked = isOn() && Notification.permission === "granted";
  var txt = document.createElement("span"); txt.textContent = T.sw;
  var sm = document.createElement("small"); txt.appendChild(sm);
  lab.appendChild(cb); lab.appendChild(txt);
  anchor.insertAdjacentElement("afterend", lab);
  if (cb.checked) sm.textContent = T.swOn;
  function ready(r) {
    return new Promise(function (res) {
      if (r.active) return res(r);
      var w = r.installing || r.waiting; if (!w) return res(r);
      w.addEventListener("statechange", function () { if (w.state === "activated") res(r); });
    });
  }
  function turnOn() {
    cb.disabled = true; sm.textContent = T.wait;
    var fail = function (m) { cb.disabled = false; cb.checked = false; sm.textContent = m; };
    var go = function (perm) {
      if (perm !== "granted") return fail(T.swNo);
      Promise.all([navigator.serviceWorker.register(P.trk + "sw.js", { scope: P.trk }).then(ready), fetch(API + "/alerts/key").then(function (r) { return r.json(); })])
        .then(function (r) {
          var key = r[1] && r[1].key; if (!key) throw new Error("key");
          var raw = atob(key.replace(/-/g, "+").replace(/_/g, "/")), arr = new Uint8Array(raw.length);
          for (var i = 0; i < raw.length; i++) arr[i] = raw.charCodeAt(i);
          return r[0].pushManager.getSubscription().then(function (old) { return old || r[0].pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: arr }); });
        })
        .then(function (sub) { return sendList(sub, true); })
        .then(function (ok) { if (!ok) return fail(T.swErr); set(ON, "1"); cb.disabled = false; sm.textContent = T.swOn; stat("relance_push", "on"); })
        .catch(function () { fail(T.swErr); });
    };
    try { var pr = Notification.requestPermission(function (p) { go(p); go = function () {}; }); if (pr && pr.then) pr.then(function (p) { go(p); go = function () {}; }); } catch (e) { go("denied"); }
  }
  function turnOff() {
    set(ON, "0"); set(HASH, ""); sm.textContent = ""; stat("relance_push", "off");
    reg().then(function (r) { return r && r.pushManager.getSubscription(); }).then(function (sub) {
      if (!sub) return;
      fetch(API + "/rappels/del", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sub: sub.toJSON() }) }).catch(function () {});
      sub.unsubscribe().catch(function () {});
    }).catch(function () {});
  }
  cb.addEventListener("change", function () { if (cb.checked) turnOn(); else turnOff(); });
})();
