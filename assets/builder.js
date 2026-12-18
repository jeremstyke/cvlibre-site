/* Créateur de CV : état, formulaire, aperçu en direct, impression PDF. Tout reste dans le navigateur. */
(function () {
  "use strict";
  var KEY = "cvlibre.v1";
  var COLORS = [["#1f4fd8", "Bleu"], ["#1e3a8a", "Marine"], ["#155e75", "Pétrole"], ["#4338ca", "Indigo"], ["#6d28d9", "Violet"], ["#0f766e", "Vert"], ["#047857", "Émeraude"], ["#14532d", "Sapin"], ["#a16207", "Or"], ["#b45309", "Ambre"], ["#c2410c", "Brique"], ["#be185d", "Framboise"], ["#9d174d", "Prune"], ["#7f1d1d", "Bordeaux"], ["#374151", "Ardoise"], ["#111827", "Noir"]]; /* 16 déc 2026 (Jeremy) : 16 couleurs gratuites, rangées par famille */ /* 15 déc 2026 (Jeremy) : 4 couleurs gratuites + 12 avec CVLibre+, comme l'appli iPhone */
  /* 16 déc 2026 (Jeremy) : les 16 couleurs, toutes gratuites */
  var PCOL = {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };

  var LISTS = {
    exp: { el: "#exp-list", label: "Expérience", blank: { role: "", company: "", city: "", from: "", to: "", desc: "" }, fields: [
      ["role", "Poste", "text", "full", "Ex. Vendeur, Serveuse, Comptable"], ["company", "Entreprise", "text", "half", "Ex. Carrefour"], ["city", "Ville", "text", "half", "Ex. Lyon"],
      ["from", "Début", "text", "half", "Ex. Sept. 2022"], ["to", "Fin", "text", "half", "Ex. Aujourd'hui"],
      ["desc", "Missions (facultatif)", "area", "full", "Une mission par ligne, par exemple : Accueil et conseil des clients"]] },
    edu: { el: "#edu-list", label: "Formation", blank: { degree: "", school: "", from: "", to: "", desc: "" }, fields: [
      ["degree", "Diplôme ou formation", "text", "full", "Ex. Bac pro commerce, BTS, Licence"], ["school", "École ou université", "text", "full", "Ex. Lycée Jean Moulin, Lyon"],
      ["from", "Début", "text", "half", "Ex. 2021"], ["to", "Fin", "text", "half", "Ex. 2023"], ["desc", "Détails (facultatif)", "area", "full"]] },
    langs: { el: "#langs-list", label: "Langue", blank: { name: "", level: "" }, fields: [
      ["name", "Langue", "text", "half", "Ex. Anglais"], ["level", "Niveau", "text", "half", "Ex. Courant, Scolaire"]] }
  };

  /* 11 déc 2026 (Jeremy) : le CV part vide, il se remplit avec ce que la personne écrit (plus de CV d'exemple pré-rempli) */
  function EMPTY() { return { tpl: "moderne", accent: CVR.sample.accent, photo: "", name: "", title: "", email: "", phone: "", city: "", link: "", summary: "", exp: [clone(LISTS.exp.blank)], edu: [clone(LISTS.edu.blank)], skills: "", langs: [clone(LISTS.langs.blank)], hobbies: "" }; }
  var S = load(), saveT = 0;
  function load() {
    try {
      var t = localStorage.getItem(KEY);
      if (t) { var o = JSON.parse(t); if (o && typeof o === "object") {
        var e0 = EMPTY();
        /* ancien brouillon resté sur l'exemple « Camille Martin » : on repart de zéro en gardant le modèle et la couleur */
        if (o.name === CVR.sample.name && o.email === CVR.sample.email) return Object.assign(e0, { tpl: o.tpl || e0.tpl, accent: o.accent || e0.accent });
        return Object.assign(e0, o);
      } }
    } catch (e) {}
    return EMPTY();
  }
  function flush() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function save() { clearTimeout(saveT); saveT = setTimeout(flush, 300); }
  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") flush(); });

  /* ---------- aperçu ---------- */
  var sheet = $("#sheet"), pbox = $("#pbox"), warn = $("#pages-warn"), forceWm = false;
  function wmOn() { return false; } /* 11 déc 2026 (Jeremy) : plus aucune mention en bas du CV. Avant, 10 déc 2026 : petite mention discrète « Créé gratuitement avec cvlibre.com » en bas du CV ; plus tard, 2,99 € pour l'enlever */
  var PREMIUM = { elegant: 1, bandeau: 1, marge: 1, nuit: 1, cadre: 1, ruban: 1, journal: 1, bandes: 1, cartes: 1, aurore: 1, horizon: 1, minimal: 1, pastel: 1, atelier: 1, prestige: 1, standard: 1, compact: 1, diagonale: 1, bulle: 1, papier: 1, pop: 1, affiche: 1, monogramme: 1, sombre: 1, vertical: 1, retro: 1, duo: 1, geometrie: 1, editorial: 1 };
  var FONTS = { inter: '"CVF Inter", Arial, Helvetica, sans-serif', nunito: '"CVF Nunito", Arial, Helvetica, sans-serif', montserrat: '"CVF Montserrat", Arial, Helvetica, sans-serif', sourcesans: '"Source Sans 3", Arial, Helvetica, sans-serif', bricolage: '"Bricolage Grotesque", "Source Sans 3", Arial, sans-serif', lora: '"CVF Lora", Georgia, "Times New Roman", serif', playfair: '"CVF Playfair", Georgia, "Times New Roman", serif', sourceserif: '"Source Serif 4", Georgia, "Times New Roman", serif' };
  /* Mise en forme du Pass : une police par élément (n nom, i intitulé, r rubriques, p postes et diplômes, t texte), taille et espacement */
  var FMT_KEYS = ["n", "i", "r", "p", "t"], SIZES = { s: 1, l: 1 }, SPACES = { t: 1, a: 1 };
  function applyFmt() {
    var f = true && S.fnt ? S.fnt : {};
    FMT_KEYS.forEach(function (k) {
      if (f[k] && FONTS[f[k]]) { sheet.setAttribute("data-f-" + k, ""); sheet.style.setProperty("--f-" + k, FONTS[f[k]]); }
      else { sheet.removeAttribute("data-f-" + k); sheet.style.removeProperty("--f-" + k); }
    });
    if (true && SIZES[S.size]) sheet.setAttribute("data-size", S.size); else sheet.removeAttribute("data-size");
    if (true && SPACES[S.space]) sheet.setAttribute("data-space", S.space); else sheet.removeAttribute("data-space");
    var on = true;
    $$("#fmt-dlg select[data-f]").forEach(function (el) { el.value = on && f[el.dataset.f] && FONTS[f[el.dataset.f]] ? f[el.dataset.f] : ""; });
    $$("#fmt-dlg [data-size]").forEach(function (x) { x.setAttribute("aria-pressed", String((on && S.size || "") === x.dataset.size)); });
    $$("#fmt-dlg [data-space]").forEach(function (x) { x.setAttribute("aria-pressed", String((on && S.space || "") === x.dataset.space)); });
    var fb = $("#fmt-btn"); if (fb) fb.textContent = on ? "Personnaliser" : "Personnaliser";
  }
  var TPLS = [["classique", "Classique"], ["moderne", "Moderne"], ["sobre", "Sobre"], ["chrono", "Chronologie"], ["nuit", "Nuit"], ["pastel", "Pastel"], ["bandeau", "Bandeau"], ["elegant", "Élégant"], ["duo", "Duo"], ["aurore", "Aurore"], ["diagonale", "Diagonale"], ["affiche", "Affiche"], ["geometrie", "Géométrie"], ["prestige", "Prestige"], ["sombre", "Sombre"], ["vertical", "Vertical"]]; /* 15 déc 2026 (Jeremy) : 4 modèles gratuits + 12 avec CVLibre+ (« des modèles plus attrayants »), chacun vérifié en PDF sur 1 page */
  TPLS = TPLS.slice(0, 4); /* 15 déc 2026 (Jeremy) : retour aux 4 modèles gratuits */
  if (!TPLS.some(function (t) { return t[0] === S.tpl; })) S.tpl = "moderne";
  if (!COLORS.some(function (c) { return c[0] === S.accent; })) S.accent = "#1f4fd8"; /* 12 déc 2026 : couleur retirée => bleu */
  /* modèle demandé depuis l'accueil (?modele=duo) ou galerie complète (?modeles=1) */
  try {
    var qs = new URLSearchParams(location.search), qm = qs.get("modele");
    if (qm && TPLS.some(function (t) { return t[0] === qm; })) { S.tpl = qm; flush(); }
  } catch (e) {}
  function paid() { return false; /* 15 déc 2026 (Jeremy) : tout gratuit, 4 modèles et 4 couleurs */ } /* 15 déc 2026 (Jeremy) : CVLibre+ (assets/cvpass.js) débloque les modèles et couleurs premium */
  function offerPlus() { if (window.CVP) window.CVP.offer(); }
  (function hookPlus(n) { if (window.CVP) { window.CVP.on(function () { paint(); }); paint(); } else if (n < 40) setTimeout(function () { hookPlus(n + 1); }, 250); })(0);
  function paint() {
    lockName();
    sheet.className = "sheet t-" + (PREMIUM[S.tpl] && !paid() ? "moderne" : S.tpl);
    sheet.style.setProperty("--acc", PCOL[S.accent] && !paid() ? "#1f4fd8" : S.accent);
    applyFmt();
    sheet.innerHTML = CVR.render(S) + (wmOn() ? '<div class="wm" role="img" aria-label="CV créé gratuitement avec CVLibre"></div>' : "");
    fit();
    $$("#tpls button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.tpl === S.tpl && !(PREMIUM[S.tpl] && !paid()))); b.classList.toggle("locked", !!PREMIUM[b.dataset.tpl] && !paid()); });
    var tm = $("#tpl-more"); if (tm) { var cur = PREMIUM[S.tpl] && paid(); tm.setAttribute("aria-pressed", String(!!cur)); tm.textContent = cur ? (TPLS.filter(function (t) { return t[0] === S.tpl; })[0] || ["", "Plus de modèles"])[1] : "Plus de modèles"; }
    $$("#swatches button").forEach(function (b) { var lk = !!PCOL[b.dataset.c] && !paid(); b.classList.toggle("locked", lk); b.textContent = lk ? "🔒" : ""; b.setAttribute("aria-label", b.title + (lk ? ", CVLibre+" : "")); b.setAttribute("aria-pressed", String(b.dataset.c === S.accent && !lk)); });
    var tc = $("#tpl-cur"); if (tc) tc.textContent = (TPLS.filter(function (t) { return t[0] === S.tpl; })[0] || ["", "Moderne"])[1] + " ▾";
  }
  function fit() {
    var w = pbox.clientWidth, sw = sheet.offsetWidth;
    if (!w || !sw) return;
    var k = w / sw;
    var cvEl = sheet.querySelector(".cv"); sheet.style.minHeight = ""; if (cvEl) cvEl.style.minHeight = "0px"; /* 11 déc 2026 : mesure sans le min-height hérité (comptait 2 pages pour un CV court) */
    /* à l'impression les marges haut et bas se répètent sur chaque page : on en tient compte */
    var cs = getComputedStyle(sheet), mv = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0), pg = 297 * 96 / 25.4;
    var pages = Math.max(1, Math.ceil((sheet.offsetHeight - 3 - mv) / Math.max(pg - mv, pg / 2)));
    /* la feuille remplit un nombre entier de pages : fonds et cadres vont jusqu'en bas de la dernière page */
    if (pages > 1) sheet.style.minHeight = (pages * 297 - 0.4) + "mm"; if (cvEl) cvEl.style.minHeight = Math.floor(pages * (pg - mv) - 4) + "px"; /* 11 déc 2026 : la colonne ne déborde plus des marges (évitait une page blanche en plus) */
    sheet.style.transform = "scale(" + k + ")";
    pbox.style.height = Math.ceil(sheet.offsetHeight * k) + "px";
    if (pages > 1) { warn.hidden = false; warn.textContent = "Votre CV fait " + pages + " pages. Pour la plupart des candidatures, une page suffit : raccourcissez les descriptions ou gardez les expériences les plus récentes."; }
    else warn.hidden = true;
  }
  /* Pass personnel : le nom du CV est celui du titulaire et ne peut plus être modifié. */
  function lockName() {
    var P = window.CVPASS, h = P && P.paid() && P.holder ? P.holder() : null, el = $('[data-k="name"]'), nt = $("#name-lock");
    if (h) {
      if (S.name !== h.name) S.name = h.name;
      if (el) { el.value = h.name; el.readOnly = true; }
      if (nt) { nt.hidden = false; nt.textContent = "Nom verrouillé par votre pass (" + h.name + "). Pour le CV d'une autre personne, ajoutez un deuxième pass dans Mon espace."; }
    } else { if (el) el.readOnly = false; if (nt) nt.hidden = true; }
  }
  function changed() { lockName(); save(); paint(); }

  /* ---------- champs simples ---------- */
  $$("[data-k]").forEach(function (el) {
    el.value = S[el.dataset.k] || "";
    el.addEventListener("input", function () { S[el.dataset.k] = el.value; changed(); });
  });

  /* ---------- listes (expériences, formations, langues) ---------- */
  function renderList(key) {
    var cfg = LISTS[key], box = $(cfg.el), arr = S[key];
    box.innerHTML = "";
    arr.forEach(function (item, i) {
      var card = document.createElement("div"); card.className = "item";
      var head = document.createElement("div"); head.className = "item-head";
      var t = document.createElement("strong"); t.textContent = cfg.label + " " + (i + 1);
      var mini = document.createElement("div"); mini.className = "mini";
      [["↑", "Monter", -1], ["↓", "Descendre", 1], ["×", "Supprimer", 0]].forEach(function (a) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = a[0];
        b.setAttribute("aria-label", a[1] + " : " + cfg.label.toLowerCase() + " " + (i + 1));
        if ((a[2] === -1 && i === 0) || (a[2] === 1 && i === arr.length - 1)) b.disabled = true;
        b.addEventListener("click", function () {
          if (a[2] === 0) arr.splice(i, 1);
          else { var j = i + a[2], tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp; }
          renderList(key); changed();
        });
        mini.appendChild(b);
      });
      head.appendChild(t); head.appendChild(mini); card.appendChild(head);
      var row = null;
      cfg.fields.forEach(function (f) {
        var id = key + "-" + i + "-" + f[0], wrap = document.createElement("div"); wrap.className = "fld";
        var lab = document.createElement("label"); lab.htmlFor = id; lab.textContent = f[1];
        var inp = document.createElement(f[2] === "area" ? "textarea" : "input"); inp.id = id; inp.value = item[f[0]] || "";
        if (f[4] && f[2] !== "area") inp.placeholder = f[4];
        wrap.appendChild(lab); wrap.appendChild(inp);
        if (f[4] && f[2] === "area") { var h = document.createElement("span"); h.className = "hint"; h.textContent = f[4]; wrap.appendChild(h); }
        inp.addEventListener("input", function () { item[f[0]] = inp.value; changed(); });
        if (f[0] === "desc" && false) { /* IA retirée le 11 déc 2026 (Jeremy) */
          var rw = document.createElement("button"); rw.type = "button"; rw.className = "link-btn rw"; rw.textContent = "Reformuler avec l'IA";
          rw.addEventListener("click", function () { window.CVAI.rewrite(rw, function () { return inp.value; }, function (v) { inp.value = v; item.desc = v; changed(); }, key); });
          wrap.appendChild(rw);
        }
        if (f[3] === "half") {
          if (!row) { row = document.createElement("div"); row.className = "row2"; card.appendChild(row); }
          row.appendChild(wrap);
          if (row.children.length === 2) row = null;
        } else { row = null; card.appendChild(wrap); }
      });
      box.appendChild(card);
    });
  }
  $$("[data-add]").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.dataset.add; S[k].push(clone(LISTS[k].blank)); renderList(k); changed();
      var last = $(LISTS[k].el + " .item:last-child input"); if (last) last.focus();
    });
  });
  Object.keys(LISTS).forEach(renderList);

  /* ---------- modèle et couleur ---------- */
  var tdlg = $("#tpl-dlg"), tgrid = $("#tpl-grid"), tmore = $("#tpl-more");
  function openGallery() {
    tgrid.textContent = "";
    TPLS.forEach(function (t) {
      var locked = !!PREMIUM[t[0]] && !paid();
      var card = document.createElement("button"); card.type = "button"; card.className = "tpl-card" + (S.tpl === t[0] ? " on" : ""); card.setAttribute("data-tpl", t[0]); card.setAttribute("data-locked", locked ? "1" : "0");
      var th = document.createElement("span"); th.className = "tpl-thumb";
      var sh = document.createElement("div"); sh.className = "sheet t-" + t[0]; sh.style.setProperty("--acc", S.accent); sh.setAttribute("aria-hidden", "true");
      sh.innerHTML = CVR.render((S.name || "").trim() ? S : Object.assign(clone(CVR.sample), { tpl: t[0], accent: S.accent })); th.appendChild(sh);
      var nm = document.createElement("span"); nm.className = "tpl-name"; nm.textContent = t[1];
      if (locked) { var bd = document.createElement("span"); bd.className = "tpl-badge"; bd.textContent = "CVLibre+"; nm.appendChild(bd); }
      card.appendChild(th); card.appendChild(nm);
      card.addEventListener("click", function () {
        tdlg.close();
        if (locked) { offerPlus(); return; }
        S.tpl = t[0]; changed();
      });
      tgrid.appendChild(card);
    });
    if (tdlg.showModal) tdlg.showModal(); else tdlg.setAttribute("open", "");
  }
  if (tmore && tdlg) tmore.addEventListener("click", openGallery);
  try { if (/[?&]modeles=1/.test(location.search) && tdlg) setTimeout(openGallery, 300); } catch (e) {}
  var tcur = $("#tpl-cur"); if (tcur && tdlg) tcur.addEventListener("click", openGallery);
  /* menu Plus : se ferme après un choix (sauf la 1re pression sur Repartir de zéro) et au clic ailleurs */
  var more = $("#more");
  if (more) {
    more.addEventListener("click", function (e) { var it = e.target.closest && e.target.closest(".tbm-item"); if (!it) return; if (it.id === "reset" && it.dataset.arm === "1") return; setTimeout(function () { more.open = false; }, 0); });
    document.addEventListener("click", function (e) { if (more.open && !more.contains(e.target)) more.open = false; });
    /* sur mobile le menu est fixé à l'écran : on le place juste sous le bouton Plus */
    var place = function () { var m = more.querySelector(".tbm-menu"); if (!more.open || !m) return; if (getComputedStyle(m).position === "fixed") m.style.top = (more.querySelector("summary").getBoundingClientRect().bottom + 6) + "px"; else m.style.top = ""; };
    more.addEventListener("toggle", place); window.addEventListener("scroll", place, { passive: true }); window.addEventListener("resize", place);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && more.open) { more.open = false; more.querySelector("summary").focus(); } });
  }
  $$("#tpls button").forEach(function (b) { b.addEventListener("click", function () {
    if (PREMIUM[b.dataset.tpl] && !paid()) { offerPlus(); return; }
    S.tpl = b.dataset.tpl; changed();
  }); });
  var fdlg = $("#fmt-dlg"), fbtn = $("#fmt-btn");
  if (fbtn && fdlg) {
    fbtn.addEventListener("click", function () {
      if (fdlg.showModal) fdlg.showModal(); else fdlg.setAttribute("open", "");
    });
    $$("#fmt-dlg select[data-f]").forEach(function (el) { el.addEventListener("change", function () { S.fnt = Object.assign({}, S.fnt || {}); S.fnt[el.dataset.f] = el.value; changed(); }); });
    $$("#fmt-dlg [data-size]").forEach(function (x) { x.addEventListener("click", function () { S.size = x.dataset.size; changed(); }); });
    $$("#fmt-dlg [data-space]").forEach(function (x) { x.addEventListener("click", function () { S.space = x.dataset.space; changed(); }); });
    $("#fmt-reset").addEventListener("click", function () { S.fnt = {}; S.size = ""; S.space = ""; changed(); });
  }
  COLORS.forEach(function (c) {
    var b = document.createElement("button"); b.type = "button"; b.dataset.c = c[0]; b.style.background = c[0];
    b.setAttribute("aria-label", c[1]); b.title = c[1]; b.style.fontSize = "11px";
    b.addEventListener("click", function () { if (PCOL[c[0]] && !paid()) { offerPlus(); return; } S.accent = c[0]; changed(); });
    $("#swatches").appendChild(b);
  });

  /* ---------- photo ---------- */
  var prev = $("#photo-prev"), del = $("#photo-del");
  function photoUI() { prev.style.backgroundImage = S.photo ? "url(" + S.photo + ")" : "none"; del.hidden = !S.photo; }
  $("#photo-file").addEventListener("change", function (e) {
    var f = e.target.files && e.target.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      var img = new Image();
      img.onload = function () {
        var s = Math.min(img.width, img.height), c = document.createElement("canvas"); c.width = c.height = 360;
        c.getContext("2d").drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 360, 360);
        S.photo = c.toDataURL("image/jpeg", 0.85); photoUI(); changed();
      };
      img.src = rd.result;
    };
    rd.readAsDataURL(f);
  });
  del.addEventListener("click", function () { S.photo = ""; $("#photo-file").value = ""; photoUI(); changed(); });

  /* ---------- impression PDF ---------- */
  var oldTitle = document.title, passMsg = $("#pass-msg");
  function doPrint() {
    var n = (S.name || "").trim();
    document.title = n ? "CV " + n : "CV";
    paint();
    window.print();
  }
  /* 16 déc 2026 (Jeremy) : « Télécharger en PDF » télécharge un vrai fichier PDF, sans passer par la fenêtre d'impression.
     Image nette du CV (html2canvas) + texte invisible par-dessus (jsPDF) : le texte reste sélectionnable et lisible par les logiciels de recrutement.
     En cas de souci, on revient à l'impression. */
  var libs = null;
  function loadJs(src) { return new Promise(function (ok, ko) { var sc = document.createElement("script"); sc.src = src; sc.onload = ok; sc.onerror = ko; document.head.appendChild(sc); }); }
  function getLibs() {
    if (!libs) libs = Promise.all([loadJs("/assets/vendor/html2canvas.min.js"), loadJs("/assets/vendor/jspdf.umd.min.js")]);
    return libs;
  }
  function pdfDirect() {
    var btn = $("#print"), lab = btn.textContent;
    btn.disabled = true; btn.textContent = "Création du PDF...";
    paint();
    var box = document.createElement("div");
    box.style.cssText = "position:fixed;left:-10000px;top:0;width:210mm;background:#fff;z-index:-1";
    var cl = sheet.cloneNode(true); cl.removeAttribute("id"); cl.style.transform = "none"; cl.style.margin = "0";
    box.appendChild(cl); document.body.appendChild(box);
    function done() { box.remove(); btn.disabled = false; btn.textContent = lab; }
    return getLibs().then(function () { return document.fonts ? document.fonts.ready : null; }).then(function () {
      var W = cl.offsetWidth, H = cl.offsetHeight, pageH = W * 297 / 210;
      var pages = Math.max(1, Math.ceil((H - 4) / pageH));
      return window.html2canvas(cl, { scale: 2.5, backgroundColor: "#ffffff", useCORS: true, logging: false, windowWidth: W }).then(function (cv) {
        var J = window.jspdf.jsPDF, doc = new J({ unit: "mm", format: "a4", compress: true }), k = 210 / W, ratio = cv.width / W;
        var br = cl.getBoundingClientRect();
        /* texte invisible, mot par mot, à sa place */
        var words = [], walker = document.createTreeWalker(cl, NodeFilter.SHOW_TEXT), node;
        while ((node = walker.nextNode())) {
          var t = node.nodeValue, re = /\S+/g, m;
          while ((m = re.exec(t))) {
            var r = document.createRange(); r.setStart(node, m.index); r.setEnd(node, m.index + m[0].length);
            var rc = r.getBoundingClientRect(); if (!rc.width || !rc.height) continue;
            var lw = words[words.length - 1], wy = rc.top - br.top, wx = rc.left - br.left;
            /* mots de la même ligne regroupés, avec leurs espaces (texte propre pour les logiciels de recrutement) */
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
            var fs = w.h * k * 0.75 / 0.3528; /* hauteur de ligne -> taille en points */
            doc.setFontSize(Math.max(4, fs));
            try { doc.text(w.s, w.x * k, (w.y - p * pageH + w.h * 0.8) * k, { renderingMode: "invisible" }); } catch (e) {}
          });
        }
        var n = (S.name || "").trim().replace(/[\\/:*?"<>|]+/g, "");
        doc.save((n ? "CV " + n : "CV") + ".pdf");
        done();
        try { window.cvlHit && window.cvlHit("pdf_direct"); } catch (e) {}
        setTimeout(afterAsk, 800);
      });
    }).catch(function () { done(); doPrint(); });
  }
  $("#print").addEventListener("click", function () { pdfDirect(); });
  var wbtn = $("#word"); if (wbtn) wbtn.addEventListener("click", function () { flush(); if (window.CVWORD) window.CVWORD.cv(S, wbtn); }); /* 18 déc 2026 (Jeremy) : export Word comme l'appli */
  function printNow() {
    passMsg.hidden = true; forceWm = false;
    if (!window.CVPASS || !window.CVPASS.paid()) { doPrint(); return; }
    window.CVPASS.exportPdf(S.name).then(function (r) {
      forceWm = !!r.wm;
      if (r.text) { passMsg.textContent = r.text; passMsg.hidden = false; }
      doPrint();
    });
  }
  var wmSeen = false, wmd = $("#wm-dlg");
  if (wmd) {
    $("#wm-go").addEventListener("click", function () { wmSeen = true; wmd.close(); doPrint(); });
    $("#wm-remove").addEventListener("click", function () { wmd.close(); offerPlus(); });
  }
  window.addEventListener("afterprint", function () { document.title = oldTitle; forceWm = false; paint();
    /* 13 nov 2026 : après le PDF, un mot sur le Pass (sauf si déjà pris) */
    afterAsk();
  });
  /* après le téléchargement : proposer le compte gratuit et le Pass (au plus une fois par jour) */
  var adlg = $("#after-dlg"), asked = false;
  function afterAsk() {
    if (!adlg || asked || !adlg.showModal) return;
    try { var t = +localStorage.getItem("cvlibre.afterAsk") || 0; if (Date.now() - t < 864e5) return; localStorage.setItem("cvlibre.afterAsk", String(Date.now())); } catch (e) {}
    asked = true;
    /* 17 déc 2026 (Jeremy) : après le CV, proposer la lettre et les offres d'emploi (titre et ville du CV) */
    var ao = $("#after-offres"); if (ao) { var qs = new URLSearchParams(); if ((S.title || "").trim()) qs.set("q", S.title.trim()); if ((S.city || "").trim()) qs.set("ville", S.city.trim()); ao.href = "/offres-emploi/" + (qs.toString() ? "?" + qs.toString() : ""); }
    var ab = $("#acc-btn"), logged = ab && /compte/i.test(ab.textContent || "");
    $("#after-acc").hidden = !ab || ab.hidden || logged;
    var tpDone = 0; try { tpDone = +localStorage.getItem("cvlibre.tp") || 0; } catch (e) {}
    $("#after-tp").hidden = !!tpDone;
    /* 18 déc 2026 (Jeremy) : le site amène les gens vers l'appli iPhone. iPhone/iPad : bouton App Store ; ordinateur : QR code ; Android : rien. */
    var ua = navigator.userAgent || "", ios = /iPhone|iPod|iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), mob = /Android|Mobi/.test(ua);
    var ap = $("#after-app");
    if (ap) {
      ap.hidden = !(ios || !mob);
      if (ios) { if (!logged) $("#after-acc").hidden = true; }
      else if (!mob) { $("#after-qr").hidden = false; $("#after-app-go").style.display = "none"; $("#after-app-t").textContent = "Vous avez un iPhone ?"; $("#after-app-p").textContent = "Scannez ce code avec l'appareil photo pour installer l'appli CVLibre : votre CV toujours sur vous, gratuit et sans inscription."; }
      if (!ap.hidden) { try { window.CVSTAT && window.CVSTAT("app_ios", ios ? "vu:apres" : "vu:apres_qr"); } catch (e) {} }
    }
    setTimeout(function () { if (!adlg.open) adlg.showModal(); }, 400);
  }
  if (adlg) {
    var aag = $("#after-app-go"); if (aag) aag.addEventListener("click", function () { try { window.CVSTAT && window.CVSTAT("app_ios", "clic:apres"); } catch (e) {} });
    $("#after-acc-go").addEventListener("click", function () { adlg.close(); var ab = $("#acc-btn"); if (ab) ab.click(); });
    $("#after-tp-go").addEventListener("click", function () { try { localStorage.setItem("cvlibre.tp", String(Date.now())); } catch (e) {} try { window.cvlHit && window.cvlHit("tp"); } catch (e) {} setTimeout(function () { adlg.close(); }, 300); });
    ["lettre", "offres"].forEach(function (k) { var e = $("#after-" + k); if (e) e.addEventListener("click", function () { try { window.cvlHit && window.cvlHit("after_" + k); } catch (er) {} }); });
    $("#after-don").addEventListener("click", function () { setTimeout(function () { adlg.close(); }, 300); });
  }
  if (window.CVPASS) window.CVPASS.onChange(function () { paint(); });

  /* ---------- IA : remplir le CV et reformuler ---------- */
  var AI = "https://cvlibre-ai-production.up.railway.app";
  var ERR = {
    limit: "Vous avez déjà importé 5 CV aujourd'hui. Revenez demain, ou remplissez les cases à la main.",
    busy: "Le service est très demandé en ce moment. Réessayez un peu plus tard.",
    empty: "Choisissez d'abord votre ancien CV (PDF ou photo).",
    net: "Connexion impossible. Vérifiez votre connexion et réessayez.",
    limit_tl: "Vous avez adapté votre CV 30 fois aujourd'hui. Revenez demain pour en adapter d'autres.",
    slow: "Patientez quelques secondes avant de relancer l'adaptation."
  };
  function aiPost(path, payload) {
    /* 13 nov 2026 : Pass CVLibre (assets/cvpass.js) : 50 IA par jour, le jeton du compte sert de clé */
    var PK = window.CVP && window.CVP.tok(); if (PK) payload.key = PK; else if (window.CVPASS && window.CVPASS.key()) payload.key = window.CVPASS.key();
    /* 16 déc 2026 : identifiant d'appareil anonyme (limite par appareil de « Adapter mon CV ») */
    try { var DV = localStorage.getItem("cvlibre.dev"); if (!/^[a-z0-9]{16,40}$/.test(DV || "")) { DV = (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2) + Date.now().toString(36)).replace(/[^a-z0-9]/g, "").slice(0, 32); localStorage.setItem("cvlibre.dev", DV); } payload.dev = DV; } catch (e) {}
    return fetch(AI + path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j.status = r.status; return j; }); })
      .catch(function () { return { error: "net" }; });
  }
  var leftTxt = function (n) { return typeof n === "number" ? " Il vous reste " + n + " utilisation" + (n > 1 ? "s" : "") + " aujourd'hui." : ""; };
  var aiMsg = $("#ai-msg"), aiGo = $("#ai-go"), aiUndo = $("#ai-undo"), aiPrev = null;
  function str(x) { return typeof x === "string" ? x.trim() : ""; }
  function normCV(cv) {
    var list = function (a, max, fn, blank) { var r = (Array.isArray(a) ? a : []).slice(0, max).map(fn); return r.length ? r : [clone(blank)]; };
    var skills = Array.isArray(cv.skills) ? cv.skills.map(str).filter(Boolean).join(", ") : str(cv.skills);
    return {
      tpl: S.tpl, accent: S.accent, fnt: S.fnt || {}, size: S.size || "", space: S.space || "", photo: S.photo,
      name: str(cv.name), title: str(cv.title), email: str(cv.email), phone: str(cv.phone), city: str(cv.city), link: str(cv.link), summary: str(cv.summary),
      exp: list(cv.exp, 6, function (e) { e = e || {}; return { role: str(e.role), company: str(e.company), city: str(e.city), from: str(e.from), to: str(e.to), desc: str(e.desc) }; }, LISTS.exp.blank),
      edu: list(cv.edu, 4, function (e) { e = e || {}; return { degree: str(e.degree), school: str(e.school), from: str(e.from), to: str(e.to), desc: str(e.desc) }; }, LISTS.edu.blank),
      skills: skills,
      langs: list(cv.langs, 5, function (l) { l = l || {}; return { name: str(l.name), level: str(l.level) }; }, LISTS.langs.blank),
      hobbies: str(cv.hobbies)
    };
  }
  function setState(n) {
    S = n; $$("[data-k]").forEach(function (el) { el.value = S[el.dataset.k] || ""; });
    Object.keys(LISTS).forEach(renderList); photoUI(); changed();
  }
  window.CVB = { get: function () { return clone(S); }, set: function (d) { setState(Object.assign(clone(CVR.sample), d)); } };
  function fileToPayload(f) {
    return new Promise(function (ok, ko) {
      if (!f) return ok(null);
      if (f.type === "application/pdf") {
        if (f.size > 4 * 1024 * 1024) return ko("Ce PDF dépasse 4 Mo. Réduisez-le ou collez son texte ci-dessus.");
        var rd = new FileReader(); rd.onload = function () { ok({ type: f.type, data: String(rd.result).split(",")[1] }); }; rd.onerror = function () { ko("Fichier illisible."); }; rd.readAsDataURL(f); return;
      }
      if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return ko("Format non pris en charge. Utilisez un PDF ou une photo (JPEG, PNG).");
      var url = URL.createObjectURL(f), img = new Image();
      img.onload = function () {
        var k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        ok({ type: "image/jpeg", data: c.toDataURL("image/jpeg", 0.85).split(",")[1] });
      };
      img.onerror = function () { URL.revokeObjectURL(url); ko("Image illisible."); };
      img.src = url;
    });
  }
  if (aiGo) aiGo.addEventListener("click", function () {
    var tx = $("#ai-text"), text = tx ? tx.value.trim() : "", f = $("#ai-file").files && $("#ai-file").files[0];
    if (!text && !f) { aiMsg.textContent = "Choisissez d'abord votre ancien CV (PDF ou photo)."; return; }
    aiGo.disabled = true; aiGo.textContent = "Lecture du CV..."; aiMsg.textContent = "Cela prend 5 à 15 secondes.";
    fileToPayload(f).then(function (file) {
      return aiPost("/fill", { text: text, file: file });
    }, function (m) { return { error: "local", msg: m }; }).then(function (j) {
      aiGo.disabled = false; aiGo.textContent = "Pré-remplir mon CV";
      if (j.error || !j.cv) { aiMsg.textContent = j.msg || ERR[j.error] || "L'IA n'a pas réussi cette fois. Réessayez, cette utilisation n'est pas décomptée."; return; }
      aiPrev = clone(S); setState(normCV(j.cv)); aiUndo.hidden = false;
      aiMsg.textContent = "C'est rempli. Relisez tout et corrigez : la lecture automatique peut se tromper." + leftTxt(j.left);
      $("#f-name").scrollIntoView({ block: "nearest" });
    });
  });
  var aiF = $("#ai-file"), aiFn = $("#ai-file-name"); if (aiF && aiFn) aiF.addEventListener("change", function () { aiFn.textContent = aiF.files && aiF.files[0] ? aiF.files[0].name : ""; });
  if (aiUndo) aiUndo.addEventListener("click", function () { if (aiPrev) { setState(aiPrev); aiPrev = null; } aiUndo.hidden = true; aiMsg.textContent = "Votre CV d'avant est de retour."; });

  /* ---------- adapter le CV à une offre (IA) ---------- */
  var tlGo = $("#tl-go"), tlMsg = $("#tl-msg"), tlRes = $("#tl-res"), tlUndo = $("#tl-undo"), tlPrev = null;
  function esc(t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML; }
  if (tlGo) {
    var tlOpen = $("#tailor-open");
    if (tlOpen) tlOpen.addEventListener("click", function () { var d = $("#tailor"); d.open = true; document.body.dataset.tab = "edit"; d.scrollIntoView({ behavior: "smooth", block: "start" }); setTimeout(function () { $("#tl-ad").focus(); }, 400); });
    /* Arrivée depuis une offre d'emploi (/offres-emploi/) : l'annonce est déjà collée dans « Adapter mon CV à une offre ». */
    if (/[?&]offre=1/.test(location.search)) {
      var OF = null; try { OF = JSON.parse(localStorage.getItem("cvlibre.offre") || "null"); } catch (e) {}
      if (OF && OF.ad && Date.now() - (OF.at || 0) < 864e5) {
        var tdet = $("#tailor"), tad = $("#tl-ad");
        if (tdet && tad) { tad.value = OF.ad; tad.dispatchEvent(new Event("input", { bubbles: true })); tdet.open = true; document.body.dataset.tab = "edit"; setTimeout(function () { tdet.scrollIntoView({ behavior: "smooth", block: "start" }); }, 300); }
      }
    }
    tlGo.addEventListener("click", function () {
      var ad = $("#tl-ad").value.trim();
      if (ad.length < 60) { tlMsg.textContent = "Collez le texte complet de l'offre (au moins quelques lignes)."; return; }
      var hasCv = (S.title || S.summary || S.skills || (S.exp || []).some(function (e) { return e.role || e.desc; }));
      if (!hasCv) { tlMsg.textContent = "Remplissez d'abord votre CV (ou utilisez « Remplir avec l'IA » plus haut), puis adaptez-le."; return; }
      var cv = { title: S.title, summary: S.summary, skills: S.skills, exp: (S.exp || []).map(function (e) { return { role: e.role, company: e.company, desc: e.desc }; }), edu: (S.edu || []).map(function (e) { return { degree: e.degree }; }) };
      tlGo.disabled = true; tlGo.textContent = "L'IA analyse l'offre..."; tlMsg.textContent = "Cela prend 5 à 20 secondes."; tlRes.hidden = true;
      aiPost("/tailor", { ad: ad, cv: JSON.stringify(cv) }).then(function (j) {
        tlGo.disabled = false; tlGo.textContent = "Adapter mon CV";
        if (j.error || !j.tailor) { tlMsg.textContent = ERR[j.error] || "L'IA n'a pas réussi cette fois. Réessayez, cette utilisation n'est pas décomptée."; return; }
        showTailor(j.tailor); tlMsg.textContent = "Voici les propositions. Cochez ce que vous gardez, puis appliquez." + leftTxt(j.left);
      });
    });
    tlUndo.addEventListener("click", function () { if (tlPrev) { setState(tlPrev); tlPrev = null; } tlUndo.hidden = true; tlMsg.textContent = "Votre CV d'avant est de retour."; });
  }
  function showTailor(t) {
    var items = [];
    if (str(t.title) && str(t.title) !== S.title) items.push({ k: "title", lab: "Poste visé", old: S.title, val: str(t.title) });
    if (str(t.summary) && str(t.summary) !== S.summary) items.push({ k: "summary", lab: "Profil", old: S.summary, val: str(t.summary) });
    var sk = Array.isArray(t.skills) ? t.skills.map(str).filter(Boolean).join(", ") : str(t.skills);
    if (sk && sk !== S.skills) items.push({ k: "skills", lab: "Compétences", old: S.skills, val: sk });
    (Array.isArray(t.exp) ? t.exp : []).forEach(function (e) {
      var i = parseInt(e && e.i, 10), cur = S.exp && S.exp[i];
      if (cur && str(e.desc) && str(e.desc) !== cur.desc) items.push({ k: "exp", i: i, lab: "Missions : " + (cur.role || "expérience " + (i + 1)) + (cur.company ? " (" + cur.company + ")" : ""), old: cur.desc, val: str(e.desc) });
    });
    var kw = (Array.isArray(t.missing) ? t.missing : []).map(str).filter(Boolean).slice(0, 12);
    var tips = (Array.isArray(t.tips) ? t.tips : []).map(str).filter(Boolean).slice(0, 4);
    var h = "";
    if (typeof t.match === "number") h += '<p class="tl-score">Correspondance avec l\'offre avant adaptation : <strong>' + Math.max(0, Math.min(100, Math.round(t.match))) + ' %</strong> <span class="hint">(indication, pas une garantie)</span></p>';
    if (items.length) {
      h += '<ul class="tl-list">' + items.map(function (it, n) {
        return '<li><label class="tl-item"><input type="checkbox" checked data-n="' + n + '"><span><strong>' + esc(it.lab) + '</strong><span class="tl-new">' + esc(it.val).replace(/\n/g, "<br>") + '</span>' + (it.old ? '<span class="tl-old">Avant : ' + esc(it.old).replace(/\n/g, "<br>") + '</span>' : '') + '</span></label></li>';
      }).join("") + '</ul><div class="ai-actions"><button type="button" class="btn btn-sm" id="tl-apply">Appliquer la sélection</button></div>';
    } else h += '<p class="hint">Votre CV correspond déjà bien à l\'offre : rien à changer dans le texte.</p>';
    if (kw.length) h += '<p class="tl-h">Mots-clés de l\'offre absents de votre CV</p><p class="tl-kw">' + kw.map(function (k) { return '<span>' + esc(k) + '</span>'; }).join("") + '</p><p class="hint">Ajoutez-les seulement s\'ils sont vrais pour vous : un recruteur vérifiera en entretien.</p>';
    if (tips.length) h += '<p class="tl-h">Conseils</p><ul class="tl-tips">' + tips.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    tlRes.innerHTML = h; tlRes.hidden = false;
    var ap = $("#tl-apply");
    if (ap) ap.addEventListener("click", function () {
      var n2 = clone(S), done = 0;
      $$("#tl-res input[data-n]").forEach(function (c) { if (!c.checked) return; var it = items[+c.dataset.n]; if (it.k === "exp") n2.exp[it.i].desc = it.val; else n2[it.k] = it.val; done++; });
      if (!done) { tlMsg.textContent = "Cochez au moins une proposition."; return; }
      tlPrev = clone(S); setState(n2); tlUndo.hidden = false; tlRes.hidden = true;
      tlMsg.textContent = done + " modification" + (done > 1 ? "s appliquées" : " appliquée") + ". Relisez votre CV : l'IA peut se tromper.";
    });
  }

  function rewrite(btn, get, set, field) {  // exposé plus bas pour les listes
    var t = get().trim(); if (t.length < 5) { btn.textContent = "Écrivez d'abord quelques mots"; setTimeout(function () { btn.textContent = "Reformuler avec l'IA"; }, 2500); return; }
    btn.disabled = true; btn.textContent = "Reformulation...";
    aiPost("/rewrite", { text: t, field: field }).then(function (j) {
      btn.disabled = false;
      if (j.error || !j.text) { btn.textContent = ERR[j.error] ? ERR[j.error].split(".")[0] : "Échec, réessayez"; setTimeout(function () { btn.textContent = "Reformuler avec l'IA"; }, 3500); return; }
      set(j.text); btn.textContent = "Reformulé" + (typeof j.left === "number" ? " (reste " + j.left + " utilisation" + (j.left > 1 ? "s" : "") + ")" : "");
      setTimeout(function () { btn.textContent = "Reformuler avec l'IA"; }, 4000);
    });
  }
  window.CVAI = { rewrite: rewrite };
  $$("[data-rw]").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.dataset.rw, el = $('[data-k="' + k + '"]');
      rewrite(b, function () { return el.value; }, function (v) { el.value = v; S[k] = v; changed(); }, k);
    });
  });

  /* ---------- repartir de zéro ---------- */
  var rst = $("#reset"), rstT = 0;
  rst.addEventListener("click", function () {
    if (rst.dataset.arm !== "1") {
      rst.dataset.arm = "1"; rst.textContent = "Confirmer l'effacement";
      rstT = setTimeout(function () { rst.dataset.arm = ""; rst.textContent = "Repartir de zéro"; }, 4000); return;
    }
    clearTimeout(rstT); rst.dataset.arm = ""; rst.textContent = "Repartir de zéro";
    var keepTpl = S.tpl, keepAcc = S.accent, keepFnt = S.fnt || {}, keepSize = S.size || "", keepSpace = S.space || "";
    S = { tpl: keepTpl, accent: keepAcc, fnt: keepFnt, size: keepSize, space: keepSpace, photo: "", name: "", title: "", email: "", phone: "", city: "", link: "", summary: "", exp: [clone(LISTS.exp.blank)], edu: [clone(LISTS.edu.blank)], skills: "", langs: [clone(LISTS.langs.blank)], hobbies: "" };
    $$("[data-k]").forEach(function (el) { el.value = ""; });
    Object.keys(LISTS).forEach(renderList); photoUI(); changed();
  });


  /* ---------- sauvegarde en fichier (sans compte) ---------- */
  $("#export").addEventListener("click", function () {
    var n = (S.name || "").trim().replace(/[^\w\u00C0-\u017F-]+/g, "_") || "cv";
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" }));
    a.download = "cvlibre-" + n + ".json"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  });
  $("#import").addEventListener("click", function () { $("#import-file").click(); });
  $("#import-file").addEventListener("change", function (e) {
    var f = e.target.files && e.target.files[0]; e.target.value = "";
    if (!f) return;
    if (f.size > 3e6) { passMsg.textContent = "Ce fichier est trop volumineux pour être un CV CVLibre."; passMsg.hidden = false; return; }
    var r = new FileReader();
    r.onload = function () {
      try {
        var o = JSON.parse(r.result);
        if (!o || typeof o !== "object" || !Array.isArray(o.exp) || typeof o.name !== "string") throw 0;
        passMsg.hidden = true; setState(Object.assign(clone(CVR.sample), o));
      } catch (x) { passMsg.textContent = "Ce fichier n'est pas un CV exporté depuis CVLibre."; passMsg.hidden = false; }
    };
    r.readAsText(f);
  });

  /* ---------- onglets mobile ---------- */
  $$(".mobile-tabs button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.body.dataset.tab = b.dataset.tab;
      $$(".mobile-tabs button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      setTimeout(fit, 30); window.scrollTo(0, 0);
    });
  });

  window.addEventListener("resize", fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  photoUI(); paint();
})();
