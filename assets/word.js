/* Export Word (.docx) du CV et de la lettre, gratuit, comme l'appli iPhone (18 déc 2026, Jeremy). Français ou anglais selon la langue de la page. */
(function () {
  "use strict";
  var EN = /^en/i.test(document.documentElement.lang || "");
  var L = EN
    ? { profil: "Summary", exp: "Work experience", edu: "Education", comp: "Skills", langs: "Languages", hob: "Interests", lettre: "Cover letter", err: "The Word file could not be created. Please try again." }
    : { profil: "Profil", exp: "Expérience professionnelle", edu: "Formation", comp: "Compétences", langs: "Langues", hob: "Centres d'intérêt", lettre: "Lettre de motivation", err: "Le fichier Word n'a pas pu être créé. Réessayez." };
  var POLICE = "Calibri";
  var t = function (s) { return String(s || "").trim(); };
  var couleur = function (c) { return /^#[0-9a-f]{6}$/i.test(c || "") ? c.slice(1) : "1F4FD8"; };
  /* format de page : Letter aux États-Unis, A4 en France (en twips) */
  var PAGE = EN ? { width: 12240, height: 15840 } : { width: 11906, height: 16838 };

  var lib = null;
  function load() {
    if (window.docx) return Promise.resolve(window.docx);
    if (lib) return lib;
    lib = new Promise(function (ok, ko) {
      var s = document.createElement("script"); s.src = "/assets/vendor/docx.min.js?v=9.16.2"; s.async = true;
      s.onload = function () { window.docx ? ok(window.docx) : ko(new Error("docx")); };
      s.onerror = function () { lib = null; ko(new Error("docx")); };
      document.head.appendChild(s);
    });
    return lib;
  }

  function build(D, cv) {
    var P = D.Paragraph, R = D.TextRun, acc = couleur(cv.accent), c = [];
    function ligne(txt, o) { o = o || {}; return new P({ spacing: { after: o.after == null ? 40 : o.after }, children: [new R({ text: txt, bold: o.bold, italics: o.italics, size: o.size || 21, color: o.color, font: POLICE })] }); }
    function texte(txt) { return String(txt || "").split("\n").map(t).filter(Boolean).map(function (x) { return ligne(x); }); }
    function titre(txt) { return new P({ spacing: { before: 240, after: 80 }, border: { bottom: { style: D.BorderStyle.SINGLE, size: 6, color: acc, space: 2 } }, children: [new R({ text: txt.toUpperCase(), bold: true, color: acc, size: 22, font: POLICE })] }); }
    function periode(a, b) { return [t(a), t(b)].filter(Boolean).join(" - "); }
    function push(a) { a.forEach(function (x) { c.push(x); }); }
    if (t(cv.name)) c.push(ligne(t(cv.name), { bold: true, size: 40, color: acc }));
    if (t(cv.title)) c.push(ligne(t(cv.title), { size: 26, after: 80 }));
    var coord = [cv.email, cv.phone, cv.city, cv.link].map(t).filter(Boolean).join("  |  ");
    if (coord) c.push(ligne(coord, { size: 19, color: "555555", after: 120 }));
    if (t(cv.summary)) { c.push(titre(L.profil)); push(texte(cv.summary)); }
    var exps = (cv.exp || []).filter(function (e) { return t(e.role) || t(e.company); });
    if (exps.length) {
      c.push(titre(L.exp));
      exps.forEach(function (e) {
        c.push(ligne([t(e.role), [t(e.company), t(e.city)].filter(Boolean).join(", ")].filter(Boolean).join(" - "), { bold: true, after: 20 }));
        if (periode(e.from, e.to)) c.push(ligne(periode(e.from, e.to), { italics: true, size: 19, color: "666666" }));
        push(texte(e.desc));
      });
    }
    var edus = (cv.edu || []).filter(function (e) { return t(e.degree) || t(e.school); });
    if (edus.length) {
      c.push(titre(L.edu));
      edus.forEach(function (e) {
        c.push(ligne([t(e.degree), t(e.school)].filter(Boolean).join(" - "), { bold: true, after: 20 }));
        if (periode(e.from, e.to)) c.push(ligne(periode(e.from, e.to), { italics: true, size: 19, color: "666666" }));
        push(texte(e.desc));
      });
    }
    var comp = String(cv.skills || "").split(/[,\n]/).map(t).filter(Boolean);
    if (comp.length) { c.push(titre(L.comp)); c.push(ligne(comp.join(", "))); }
    var langs = (cv.langs || []).filter(function (l) { return t(l.name); });
    if (langs.length) { c.push(titre(L.langs)); langs.forEach(function (l) { c.push(ligne(t(l.name) + (t(l.level) ? " : " + t(l.level) : ""))); }); }
    if (t(cv.hobbies)) { c.push(titre(L.hob)); push(texte(cv.hobbies)); }
    return new D.Document({ creator: t(cv.name) || "CVLibre", title: "CV", sections: [{ properties: { page: { size: PAGE, margin: { top: 1000, bottom: 1000, left: 1100, right: 1100 } } }, children: c }] });
  }

  /* la lettre est lue depuis son aperçu (#lt-sheet), déjà dans la bonne langue et la bonne mise en page */
  function buildLetter(D, sh) {
    var P = D.Paragraph, R = D.TextRun, A = D.AlignmentType, c = [];
    function run(x, b) { return new R({ text: x, bold: b, size: 21, font: POLICE }); }
    function al(el) { var v = el ? getComputedStyle(el).textAlign : ""; return v === "right" || v === "end" ? A.RIGHT : A.LEFT; }
    Array.prototype.forEach.call(sh.children, function (el) {
      var k = el.className || "", tx = t(el.textContent);
      if (!tx) return;
      if (/lt-from|lt-to/.test(k)) {
        Array.prototype.forEach.call(el.children, function (x, i) { if (t(x.textContent)) c.push(new P({ alignment: al(x), spacing: { after: 20 }, children: [run(t(x.textContent), /lt-name/.test(x.className))] })); });
        c.push(new P({ spacing: { after: 200 }, children: [] }));
      } else if (/lt-obj/.test(k)) {
        var st = el.querySelector("strong"), lab = st ? t(st.textContent) + " " : "";
        c.push(new P({ spacing: { after: 240 }, children: [run(lab, true), run(t(tx.slice(lab.trim().length)))] }));
      } else if (/lt-p/.test(k)) {
        c.push(new P({ alignment: A.JUSTIFIED, spacing: { after: 160 }, children: [run(tx)] }));
      } else if (/lt-sign/.test(k)) {
        c.push(new P({ alignment: al(el), spacing: { before: 300 }, children: [run(tx, true)] }));
      } else {
        c.push(new P({ alignment: al(el), spacing: { after: 240 }, children: [run(tx)] }));
      }
    });
    return new D.Document({ creator: "CVLibre", title: L.lettre, sections: [{ properties: { page: { size: PAGE, margin: { top: 1200, bottom: 1100, left: 1250, right: 1250 } } }, children: c }] });
  }

  function save(D, doc, nom) {
    return D.Packer.toBlob(doc).then(function (blob) {
      var propre = String(nom || "").replace(/[^\p{L}\p{N} _.'-]/gu, "").trim().slice(0, 80) || "CV";
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = propre + ".docx";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    });
  }

  function run(btn, make, nom, ev) {
    var lab = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.textContent = "…"; }
    return load().then(function (D) { return save(D, make(D), nom); })
      .then(function () { try { window.cvlHit && window.cvlHit(ev); } catch (e) {} })
      .catch(function () { alertBox(L.err); })
      .then(function () { if (btn) { btn.disabled = false; btn.textContent = lab; } });
  }
  function alertBox(msg) { var d = document.createElement("div"); d.setAttribute("role", "alert"); d.textContent = msg; d.style.cssText = "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);background:#7f1d1d;color:#fff;padding:10px 16px;border-radius:8px;z-index:9999;font:600 15px/1.3 system-ui,sans-serif"; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 5000); }

  window.CVWORD = {
    cv: function (cv, btn) { return run(btn, function (D) { return build(D, cv); }, (EN ? "Resume " : "CV ") + t(cv.name), "word"); },
    letter: function (sh, nom, btn) { return run(btn, function (D) { return buildLetter(D, sh); }, (EN ? "Cover letter " : "Lettre de motivation ") + t(nom), "word_lettre"); }
  };
})();
