/* 12 déc 2026 : Mon espace affiche et télécharge en PDF les CV et lettres créés dans l'appli iPhone (même compte). */
(function () {
  "use strict";
  var A = window.CVAUTH, box = document.getElementById("sp-view");
  if (!A || !box || !window.CVR) return;
  var sheet = document.getElementById("sv-sheet"), msg = document.getElementById("sv-msg");
  function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function nl(s) { return esc(s).replace(/\n/g, "<br>"); }
  function lettre(d) {
    var date = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    var paras = String(d.body || "").split(/\n\s*\n/).map(function (p) { return "<p>" + nl(p.trim()) + "</p>"; }).join("");
    return '<div class="sv-l"><div class="sv-l-from"><strong>' + esc(d.name) + "</strong><br>" + nl(d.contact) + "</div>" +
      '<div class="sv-l-to">' + nl(d.rcpt) + "</div>" +
      '<div class="sv-l-date">' + esc(d.city ? d.city + ", le " + date : "Le " + date) + "</div>" +
      (d.subject ? '<div class="sv-l-obj"><strong>Objet : ' + esc(d.subject) + "</strong></div>" : "") +
      '<div class="sv-l-body">' + paras + "</div>" + (d.name ? '<div class="sv-l-sign">' + esc(d.name) + "</div>" : "") + "</div>";
  }
  function close() { box.hidden = true; document.body.classList.remove("sv-on"); sheet.innerHTML = ""; }
  function show() {
    var m = /^#voir-(cv|lettre)-(.+)$/.exec(location.hash);
    if (!m) { close(); return; }
    if (!A.user()) { close(); return; }
    var table = m[1] === "cv" ? "cvs" : "letters";
    box.hidden = false; document.body.classList.add("sv-on"); msg.textContent = "Chargement…"; sheet.innerHTML = ""; sheet.className = "sheet";
    A.sb.from(table).select("title,data").eq("id", m[2]).single().then(function (r) {
      if (r.error || !r.data) { msg.textContent = "Document introuvable."; return; }
      var d = r.data.data || {};
      document.title = (r.data.title || (table === "cvs" ? "CV" : "Lettre de motivation")) + " | CVLibre";
      if (table === "cvs") { sheet.className = "sheet t-" + (d.tpl || "moderne"); sheet.style.setProperty("--acc", d.accent || "#1f4fd8"); sheet.innerHTML = window.CVR.render(d); }
      else { sheet.className = "sheet sv-letter"; sheet.innerHTML = lettre(d); }
      msg.textContent = "";
      window.scrollTo(0, 0);
    });
  }
  document.getElementById("sv-back").addEventListener("click", function () { history.pushState(null, "", location.pathname); close(); });
  document.getElementById("sv-pdf").addEventListener("click", function () { window.print(); });
  window.addEventListener("hashchange", show);
  A.on(function () { show(); });
})();
