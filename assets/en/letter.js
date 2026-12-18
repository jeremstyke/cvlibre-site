/* English (US) copy, made by tools/en/build.py from assets/letter.js. Do not edit by hand. */
(function () {
  "use strict";
  var AI = "https://cvlibre-ai-production.up.railway.app", KEY = "cvlibre.en.letter", IDK = "cvlibre.en.letterid";
  var $ = function (s) { return document.querySelector(s); };
  var F = ["job", "company", "why", "dispo", "profile", "tone", "name", "contact", "rcpt", "city", "subject", "body", "title"];
  var S = {}, curId = null, cvs = [], user = null;
  try { S = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; curId = localStorage.getItem(IDK) || null; } catch (e) { S = {}; }
  function store() { try { localStorage.setItem(KEY, JSON.stringify(S)); if (curId) localStorage.setItem(IDK, curId); else localStorage.removeItem(IDK); } catch (e) {} }
  function el(id) { return $("#lt-" + id); }
  function fillFields() { F.forEach(function (id) { var e = el(id); if (e) e.value = S[id] || (id === "tone" ? "classique" : ""); }); }
  F.forEach(function (id) { var e = el(id); if (e) e.addEventListener("input", function () { S[id] = e.value; store(); paint(); }); });
  fillFields();
  /* coming from the resume (?cv=1) or empty letter: name, contact, city and job from the resume */
  try {
    var cv0 = JSON.parse(localStorage.getItem("cvlibre.en.v1") || "null");
    if (cv0 && (cv0.name || "").trim() && (/[?&]cv=1/.test(location.search) || !(S.name || "").trim())) {
      if (!(S.name || "").trim()) S.name = cv0.name.trim();
      if (!(S.contact || "").trim()) S.contact = [cv0.city, cv0.phone, cv0.email].filter(function (v) { return v && String(v).trim(); }).join("\n");
      if (!(S.city || "").trim() && cv0.city) S.city = String(cv0.city).trim().slice(0, 60);
      if (!(S.job || "").trim() && cv0.title) S.job = String(cv0.title).trim().slice(0, 100);
      store(); fillFields();
    }
  } catch (e) {}
  /* Arrivée depuis une offre d'emploi (/offres-emploi/) : poste, entreprise et annonce pré-remplis. */
  var FROM = null;
  if (/[?&]offre=1/.test(location.search)) {
    try { FROM = JSON.parse(localStorage.getItem("cvlibre.offre") || "null"); } catch (e) {}
    if (FROM && Date.now() - (FROM.at || 0) < 864e5) {
      S.job = String(FROM.titre || "").slice(0, 100); S.company = String(FROM.entreprise || "").slice(0, 100); S.ad = String(FROM.ad || "").slice(0, 4000);
      if (S.company && !(S.rcpt || "").trim()) S.rcpt = S.company;
      S.subject = ""; S.body = ""; curId = null; store(); fillFields();
      setTimeout(function () { var m = $("#lt-msg"); if (m) m.textContent = "The job \"" + S.job + "\" is already filled in. Describe your experience and what draws you to the company, then click Write my letter."; var pr = $("#lt-profile"); if (pr) pr.focus(); }, 300);
    } else FROM = null;
  }

  /* aperçu */
  var sheet = $("#lt-sheet"), box = $("#lt-box");
  function node(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
  function lines(txt, cls) { var d = node("div", cls); String(txt || "").split("\n").forEach(function (l) { if (l.trim()) d.appendChild(node("div", "", l.trim())); }); return d; }
  function today() { return new Date().toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" }); }
  function paint() {
    sheet.textContent = "";
    var from = node("div", "lt-from"); if ((S.name || "").trim()) from.appendChild(node("div", "lt-name", S.name.trim())); lines(S.contact).childNodes.forEach(function (c) { from.appendChild(c.cloneNode(true)); });
    sheet.appendChild(from);
    sheet.appendChild(lines(S.rcpt, "lt-to"));
    sheet.appendChild(node("div", "lt-date", ((S.city || "").trim() ? S.city.trim() + ", " : "") + today()));
    if ((S.subject || "").trim()) { var o = node("div", "lt-obj"); o.appendChild(node("strong", "", "Re: ")); o.appendChild(document.createTextNode(S.subject.trim())); sheet.appendChild(o); }
    String(S.body || "").split(/\n\s*\n/).forEach(function (p) { if (p.trim()) sheet.appendChild(node("p", "lt-p", p.trim().replace(/\n/g, " "))); });
    if ((S.name || "").trim()) sheet.appendChild(node("div", "lt-sign", S.name.trim()));
    fit();
  }
  function fit() {
    var w = box.clientWidth || 360, k = Math.min(1, w / 816);
    sheet.style.transform = "scale(" + k + ")"; box.style.height = Math.ceil(Math.max(sheet.offsetHeight, 1056) * k) + "px";
  }
  window.addEventListener("resize", fit);
  window.addEventListener("beforeprint", function () { sheet.style.transform = "none"; box.style.height = "auto"; });
  window.addEventListener("afterprint", fit);

  /* IA */
  var gen = $("#lt-gen"), msg = $("#lt-msg");
  var ERR = {
    pass: "The AI service is unavailable for a moment. Try again shortly.",
    limit: "You have used your 10 free AI uses for today. Come back tomorrow.",
    busy: "The service is very busy. Try again in a few minutes.",
    net: "Could not connect. Check your connection and try again.",
    parse: "The AI did not manage this time. Try again, this use is not counted.",
    api: "The AI did not manage this time. Try again, this use is not counted."
  };
  function passKey() { try { var o = JSON.parse(localStorage.getItem("cvlibre.pass")); return o && o.key ? o.key : ""; } catch (e) { return ""; } }
  function compact(d) {
    if (!d) return null;
    var c = { name: d.name, title: d.title, summary: d.summary, skills: d.skills, exp: (d.exp || []).slice(0, 6).map(function (x) { return { role: x.role, company: x.company, from: x.from, to: x.to, desc: x.desc }; }), edu: (d.edu || []).slice(0, 4).map(function (x) { return { degree: x.degree, school: x.school }; }), langs: d.langs };
    return JSON.stringify(c).slice(0, 4000);
  }
  function selCv() { var id = $("#lt-cv").value; for (var i = 0; i < cvs.length; i++) if (cvs[i].id === id) return cvs[i]; return null; }
  var P = window.CVPASS, lock = $("#lt-lock");
  function needPass(txt) { return false; /* 10 déc 2026 : pas de Pass */ if (P && P.paid()) return false; if (txt) { msg.textContent = txt; } lock.hidden = false; var b = $("#pass-btn"); if (b) b.focus({ preventScroll: true }); lock.scrollIntoView({ behavior: "smooth", block: "center" }); return true; }
  function syncLock() { lock.hidden = true; }
  if (P) { P.onChange(syncLock); } syncLock();
  function sent(t) { t = String(t || "").trim().replace(/\s+/g, " "); if (!t) return ""; t = t.charAt(0).toUpperCase() + t.slice(1); return /[.!?…]$/.test(t) ? t : t + "."; }
  function de(x) { return x; }
  function compose(o) {
    var job = o.job.trim(), co = (o.company || "").trim(), at = co ? " at " + co : "";
    var tone = o.tone || "classique", P = [];
    var open = { classique: "I am writing to apply for the " + job + " position" + at + ". Your posting caught my attention and I would welcome the chance to join your team.",
      dynamique: "I am excited to apply for the " + job + " position" + at + ".",
      sobre: "I am applying for the " + job + " position" + at + "." }[tone] || "";
    P.push(co ? "Dear " + co + " Hiring Team," : "Dear Hiring Manager,");
    P.push(open);
    if ((o.profile || "").trim()) P.push(sent(o.profile));
    if ((o.why || "").trim()) P.push(sent(o.why));
    var end = (o.dispo || "").trim() ? "I am available " + o.dispo.trim().replace(/[.]$/, "") + ". " : "";
    end += { classique: "Thank you for your time and consideration. I would welcome the opportunity to discuss how I can contribute to your team.",
      dynamique: "I would love to talk with you about what I can bring to your team. Thank you for your time!",
      sobre: "Thank you for your consideration. I look forward to hearing from you." }[tone] || "";
    P.push(end);
    P.push("Sincerely,");
    return P.join("\n\n");
  }
  gen.addEventListener("click", function () {
    var job = (S.job || "").trim();
    if (!job) { msg.textContent = "First enter the job title."; el("job").focus(); return; }
    var cv = selCv();
    if (cv && cv.data) {
      if (!(S.profile || "").trim() && cv.data.summary) S.profile = cv.data.summary;
      if (!(S.name || "").trim()) S.name = cv.data.name || "";
      if (!(S.contact || "").trim()) S.contact = [cv.data.city, cv.data.phone, cv.data.email].filter(Boolean).join("\n");
      if (!(S.city || "").trim()) S.city = cv.data.city || "";
    }
    if ((S.body || "").trim() && gen.dataset.arm !== "1") { gen.dataset.arm = "1"; gen.textContent = "Replace my current text?"; msg.textContent = "Click again to replace the letter text with a new version."; setTimeout(function () { gen.dataset.arm = ""; gen.textContent = "Write my letter"; }, 5000); return; }
    gen.dataset.arm = ""; gen.textContent = "Write my letter";
    S.subject = "Application for the " + job + " position"; S.body = compose(S);
    if (!(S.rcpt || "").trim() && (S.company || "").trim()) S.rcpt = S.company.trim();
    fillFields(); store(); paint();
    msg.textContent = "Your letter is ready. Read it and edit it in \"Letter text\" so it sounds like you.";
    $("#lt-result").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* 11 déc 2026 (Jeremy) : la personne écrit sa lettre, puis peut la faire reformuler par l'IA si elle veut (5 fois par jour) */
  var rw = $("#lt-rw"), rwU = $("#lt-rw-undo"), rwM = $("#lt-rw-msg"), rwPrev = null;
  if (rw) rw.addEventListener("click", function () {
    var t = (S.body || "").trim();
    if (t.length < 40) { rwM.textContent = "First write your letter (at least a few sentences), then click Improve with AI."; el("body").focus(); return; }
    rw.disabled = true; rw.textContent = "Improving..."; rwM.textContent = "This takes a few seconds.";
    fetch(AI + "/rewrite", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: t.slice(0, 6000), field: "lettre", lang: "en", cc: "US" }) })
      .then(function (r) { return r.json().catch(function () { return {}; }); }).catch(function () { return { error: "net" }; })
      .then(function (j) {
        rw.disabled = false; rw.textContent = "Improve with AI";
        if (j.error || !j.text) { rwM.textContent = j.error === "limit" ? "You have used your 5 rewrites for today. Come back tomorrow." : j.error === "net" ? "Could not connect. Check your connection and try again." : "The rewrite did not work this time. Try again in a moment."; return; }
        rwPrev = S.body; S.body = String(j.text).replace(/\u2014|\u2013/g, ","); fillFields(); store(); paint(); rwU.hidden = false;
        rwM.textContent = "Done. Read it and keep what sounds like you." + (typeof j.left === "number" ? " " + j.left + " use" + (j.left > 1 ? "s" : "") + " left today." : "");
      });
  });
  if (rwU) rwU.addEventListener("click", function () { if (rwPrev != null) { S.body = rwPrev; rwPrev = null; fillFields(); store(); paint(); } rwU.hidden = true; rwM.textContent = "Your previous text is back."; });

  /* compte : PDF, enregistrement, CV */
  var sm = $("#lt-save-msg"), A = window.CVAUTH;
  function say(t) { sm.textContent = t; }
  function save(asNew) {
    if (needPass("")) return;
    if (!A || !A.user()) { say("Sign in to save."); if (A) A.open(); return; }
    var title = (S.title || "").trim().slice(0, 60) || ("Letter " + ((S.company || S.job || "").trim() || "untitled")).slice(0, 60);
    S.title = title; el("title").value = title; store();
    var data = {}; F.forEach(function (id) { data[id] = S[id] || ""; });
    var u = A.user(), t = A.sb.from("letters");
    if (!curId || asNew) {
      var mx = 10; /* 16 déc 2026 : tout gratuit, 10 lettres en ligne */
      t.select("id", { count: "exact", head: true }).then(function (c) {
        if (!c.error && (c.count || 0) >= mx) { say("You have reached the letter limit."); if (mx === 3 && window.CVP) window.CVP.offer(); return; }
        write_(title, data, asNew);
      });
      return;
    }
    write_(title, data, asNew);
  }
  function write_(title, data, asNew) {
    var u = A.user(), t = A.sb.from("letters");
    var q = (curId && !asNew) ? t.update({ title: title, data: data }).eq("id", curId).select("id") : t.insert({ user_id: u.id, title: title, data: data }).select("id");
    q.then(function (r) {
      if (r.error) { say("Could not save. Try again."); return; }
      if (!r.data || !r.data.length) { curId = null; save(true); return; }
      curId = r.data[0].id; store(); say("Letter saved.");
    });
  }
  $("#lt-save").addEventListener("click", function () { save(false); });
  $("#lt-new").addEventListener("click", function () {
    if (!confirm_()) return; S = { tone: "classique" }; curId = null; store(); fillFields(); paint(); say("New letter."); window.scrollTo({ top: 0, behavior: "smooth" });
  });
  function confirm_() { var b = $("#lt-new"); if (b.dataset.arm === "1") { b.dataset.arm = ""; b.textContent = "New letter"; return true; } b.dataset.arm = "1"; b.textContent = "Confirm: clear everything"; setTimeout(function () { b.dataset.arm = ""; b.textContent = "New letter"; }, 4000); return false; }
  var ltw = $("#lt-word"); if (ltw) ltw.addEventListener("click", function () { paint(); if (window.CVWORD) window.CVWORD.letter(sheet, S.name || "", ltw); }); /* 18 déc 2026 (Jeremy) : export Word */
  $("#lt-print").addEventListener("click", function () {
    if (needPass("")) return;
    if (!(S.body || "").trim()) { say("First click \"Write my letter\", or write your letter."); return; }
    ltPdf();
  });
  /* 18 déc 2026 : « Télécharger en PDF » télécharge un vrai fichier, comme le CV (image + texte invisible sélectionnable). Repli sur l'impression en cas de souci. */
  function ltPrint() {
    var old = document.title; document.title = "Cover letter" + ((S.name || "").trim() ? " " + S.name.trim() : "");
    window.print(); setTimeout(function () { document.title = old; }, 500);
  }
  var ltLibs = null;
  function ltJs(src) { return new Promise(function (ok, ko) { var sc = document.createElement("script"); sc.src = src; sc.onload = ok; sc.onerror = ko; document.head.appendChild(sc); }); }
  function ltPdf() {
    var btn = $("#lt-print"), lab = btn.textContent;
    btn.disabled = true; btn.textContent = "Creating PDF...";
    paint();
    var wrap = document.createElement("div");
    wrap.style.cssText = "position:fixed;left:-10000px;top:0;width:210mm;background:#fff;z-index:-1";
    var cl = sheet.cloneNode(true); cl.removeAttribute("id"); cl.style.transform = "none"; cl.style.margin = "0";
    wrap.appendChild(cl); document.body.appendChild(wrap);
    function done() { wrap.remove(); btn.disabled = false; btn.textContent = lab; }
    if (!ltLibs) ltLibs = Promise.all([ltJs("/assets/vendor/html2canvas.min.js"), ltJs("/assets/vendor/jspdf.umd.min.js")]);
    ltLibs.then(function () { return document.fonts ? document.fonts.ready : null; }).then(function () {
      var W = cl.offsetWidth, H = cl.offsetHeight, pageH = W * 297 / 210;
      var pages = Math.max(1, Math.ceil((H - 4) / pageH));
      return window.html2canvas(cl, { scale: 2.5, backgroundColor: "#ffffff", useCORS: true, logging: false, windowWidth: W }).then(function (cv) {
        var J = window.jspdf.jsPDF, doc = new J({ unit: "mm", format: "a4", compress: true }), k = 210 / W, ratio = cv.width / W;
        var br = cl.getBoundingClientRect(), words = [], walker = document.createTreeWalker(cl, NodeFilter.SHOW_TEXT), node;
        while ((node = walker.nextNode())) {
          var t = node.nodeValue, re = /\S+/g, m;
          while ((m = re.exec(t))) {
            var r = document.createRange(); r.setStart(node, m.index); r.setEnd(node, m.index + m[0].length);
            var rc = r.getBoundingClientRect(); if (!rc.width || !rc.height) continue;
            var lw = words[words.length - 1], wy = rc.top - br.top, wx = rc.left - br.left;
            if (lw && lw.n === node && Math.abs(lw.y - wy) < rc.height / 2 && wx >= lw.x) { lw.s += " " + m[0]; lw.w = wx + rc.width - lw.x; }
            else words.push({ s: m[0], x: wx, y: wy, w: rc.width, h: rc.height, n: node });
          }
        }
        for (var p = 0; p < pages; p++) {
          if (p) doc.addPage();
          var sh = Math.min(pageH, H - p * pageH), c = document.createElement("canvas");
          c.width = cv.width; c.height = Math.round(pageH * ratio);
          var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
          g.drawImage(cv, 0, Math.round(p * pageH * ratio), cv.width, Math.round(sh * ratio), 0, 0, cv.width, Math.round(sh * ratio));
          doc.addImage(c.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, 210, 297, undefined, "FAST");
          words.forEach(function (w) {
            if (w.y < p * pageH || w.y >= (p + 1) * pageH) return;
            doc.setFontSize(Math.max(4, w.h * k * 0.75 / 0.3528));
            try { doc.text(w.s, w.x * k, (w.y - p * pageH + w.h * 0.8) * k, { renderingMode: "invisible" }); } catch (e) {}
          });
        }
        var n = (S.name || "").trim().replace(/[\\/:*?"<>|]+/g, "");
        doc.save("Cover letter" + (n ? " " + n : "") + ".pdf");
        done();
      });
    }).catch(function () { done(); ltPrint(); });
  }
  function loadCvs() {
    A.sb.from("cvs").select("id,title,data").order("updated_at", { ascending: false }).then(function (r) {
      if (r.error || !r.data) return; cvs = r.data; var s = $("#lt-cv"); s.length = 1;
      cvs.forEach(function (c) { var o = document.createElement("option"); o.value = c.id; o.textContent = c.title || "CV"; s.appendChild(o); });
      $("#lt-cvrow").hidden = !cvs.length;
    });
  }
  function loadLetter(id) {
    A.sb.from("letters").select("title,data").eq("id", id).single().then(function (r) {
      if (r.error || !r.data) { say("This letter was not found."); return; }
      S = r.data.data || {}; S.title = r.data.title || S.title || ""; curId = id; store(); fillFields(); paint(); say("Letter opened.");
    });
  }
  if (A) A.on(function (u) {
    var was = user; user = u; if (!u) { cvs = []; $("#lt-cvrow").hidden = true; return; }
    if (was) return;
    loadCvs();
    if (P && !P.paid()) A.sb.rpc("my_pass").then(function (r) { if (!r.error && r.data) P.activate(r.data); });
    var m = /[?&]l=([0-9a-f-]{36})/.exec(location.search);
    if (m) { loadLetter(m[1]); try { history.replaceState(null, "", location.pathname); } catch (e) {} }
  });
  paint();
})();
