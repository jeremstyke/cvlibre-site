/* 16 déc 2026 : suivi de candidatures. Gardé sur l'appareil (localStorage) et, si la personne est connectée,
   dans son compte (table candidatures, une ligne par compte, fusion par identifiant et date de mise à jour). */
(function () {
  "use strict";
  var KEY = "cvl_cand", $ = function (s) { return document.getElementById(s); };
  var ST = [["envoyee", "Envoyée", ""], ["relancee", "Relancée", "rel"], ["entretien", "Entretien", "ent"], ["offre", "Offre reçue", "off"], ["refus", "Refusée", "ref"]];
  var LAB = {}, CLS = {}; ST.forEach(function (s) { LAB[s[0]] = s[1]; CLS[s[0]] = s[2]; });
  var items = load(), user = null, A = null, saving = null, rappel = false;

  function load() { try { var a = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function saveLocal() { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} }
  function live() { return items.filter(function (x) { return !x.del; }); }
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function iso(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function parse(s) { var p = (s || "").split("-"); return new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1); }
  function fr(s) { try { return parse(s).toLocaleDateString("fr-FR", { day: "numeric", month: "long" }); } catch (e) { return s; } }
  function esc(t) { return String(t || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function relDate(x) { if (!x.delay) return null; var d = parse(x.relance || x.date); if (!x.relance) d.setDate(d.getDate() + x.delay); return d; }
  function isDue(x) { if (x.del || (x.st !== "envoyee" && x.st !== "relancee") || !x.delay) return false; var r = relDate(x); return r && r <= today(); }
  function hit(t) { try { window.cvlHit && window.cvlHit("cand", t); } catch (e) {} }

  function card(x) {
    var due = isDue(x), r = relDate(x), d = document.createElement("article");
    d.className = "cd-item" + (due ? " due" : "");
    var link = x.url && /^https?:\/\//.test(x.url) ? ' · <a href="' + esc(x.url) + '" target="_blank" rel="noopener nofollow">voir l\'offre</a>' : "";
    var relTxt = (x.st === "envoyee" || x.st === "relancee") && r ? (due ? ' · <span class="cd-due">à relancer depuis le ' + fr(iso(r)) + "</span>" : " · relance le " + fr(iso(r))) : "";
    d.innerHTML = "<div><h3>" + esc(x.co) + "</h3><div class=\"meta\">" + esc(x.job) + " · envoyée le " + fr(x.date) + relTxt + link + "</div></div>" +
      '<span class="cd-badge ' + (CLS[x.st] || "") + '">' + esc(LAB[x.st] || "Envoyée") + "</span>" +
      (x.note ? '<div class="note">' + esc(x.note) + "</div>" : "") +
      '<div class="acts"><select aria-label="Statut de la candidature">' + ST.map(function (s) { return '<option value="' + s[0] + '"' + (s[0] === x.st ? " selected" : "") + ">" + s[1] + "</option>"; }).join("") + "</select>" +
      (due ? '<button type="button" class="btn btn-sm" data-a="rel">J\'ai relancé</button>' : "") +
      '<button type="button" class="link-btn" data-a="del">Supprimer</button></div>';
    d.querySelector("select").onchange = function () { upd(x, { st: this.value, relance: this.value === "relancee" ? iso(plus(today(), x.delay || 7)) : x.relance }); hit("statut:" + this.value); };
    var rb = d.querySelector('[data-a="rel"]');
    if (rb) rb.onclick = function () { upd(x, { st: "relancee", relance: iso(plus(today(), x.delay || 7)) }); hit("relance"); };
    var del = d.querySelector('[data-a="del"]');
    del.onclick = function () { if (del.dataset.arm) { upd(x, { del: 1 }); hit("suppr"); } else { del.dataset.arm = "1"; del.textContent = "Confirmer la suppression"; } };
    return d;
  }
  function plus(d, n) { var c = new Date(d); c.setDate(c.getDate() + n); return c; }
  function upd(x, ch) { for (var k in ch) x[k] = ch[k]; x.u = Date.now(); commit(); }

  function render() {
    var L = live().sort(function (a, b) { return (b.date || "").localeCompare(a.date || "") || b.u - a.u; });
    var due = L.filter(isDue), rest = L.filter(function (x) { return !isDue(x); });
    $("st-tot").textContent = L.length; $("st-due").textContent = due.length;
    $("st-ent").textContent = L.filter(function (x) { return x.st === "entretien" || x.st === "offre"; }).length;
    $("st-off").textContent = L.filter(function (x) { return x.st === "offre"; }).length;
    var bd = $("cd-due"), bl = $("cd-list"); bd.innerHTML = ""; bl.innerHTML = "";
    $("cd-due-t").hidden = !due.length;
    due.forEach(function (x) { bd.appendChild(card(x)); });
    if (!rest.length && !due.length) bl.innerHTML = '<p class="cd-empty">Aucune candidature pour l\'instant. Ajoutez la première ci-dessus.</p>';
    rest.forEach(function (x) { bl.appendChild(card(x)); });
  }

  function commit() { saveLocal(); render(); push(); }

  /* --- Compte --- */
  function merge(a, b) {
    var m = {}; a.concat(b).forEach(function (x) { if (x && x.id && (!m[x.id] || (x.u || 0) > (m[x.id].u || 0))) m[x.id] = x; });
    var out = Object.keys(m).map(function (k) { return m[k]; });
    var old = Date.now() - 90 * 864e5; /* les suppressions sont oubliées après 90 jours */
    return out.filter(function (x) { return !x.del || (x.u || 0) > old; }).slice(0, 500);
  }
  function push() {
    if (!user || !A) return;
    clearTimeout(saving);
    saving = setTimeout(function () {
      A.sb.from("candidatures").upsert({ user_id: user.id, data: items, updated_at: new Date().toISOString() }).then(function (r) {
        syncTxt(r.error ? "err" : "ok");
      });
    }, 600);
  }
  function pull() {
    A.sb.from("candidatures").select("data,rappel").eq("user_id", user.id).maybeSingle().then(function (r) {
      if (r.error) { syncTxt("err"); return; }
      rappel = !!(r.data && r.data.rappel); syncTxt("ok");
      var srv = r.data && Array.isArray(r.data.data) ? r.data.data : [];
      items = merge(items, srv); saveLocal(); render(); push();
    });
  }
  function syncTxt(s) {
    var el = $("cd-sync");
    if (!user) { el.innerHTML = "Vos candidatures sont gardées sur cet appareil. <button type=\"button\" class=\"link-btn\" id=\"cd-login\">Connectez-vous</button> pour les retrouver aussi sur votre téléphone et votre ordinateur (gratuit, sans mot de passe)."; var b = $("cd-login"); if (b) b.onclick = function () { A && A.open(); }; return; }
    if (s === "err") { el.textContent = "Connecté, mais l'enregistrement en ligne n'a pas marché. Vos candidatures restent sur cet appareil."; return; }
    el.innerHTML = "✓ Connecté : vos candidatures sont aussi gardées dans votre compte (" + esc(user.email || "") + ")." +
      '<label style="display:flex;gap:10px;align-items:flex-start;margin-top:10px;cursor:pointer"><input type="checkbox" id="cd-rappel" style="width:20px;height:20px;margin:2px 0 0;flex:none"' + (rappel ? " checked" : "") + '> <span>📧 Me prévenir par e-mail le jour où une candidature est à relancer (arrêt en un clic)</span></label>';
    var cb = $("cd-rappel");
    cb.onchange = function () {
      var on = cb.checked; cb.disabled = true;
      A.sb.from("candidatures").upsert({ user_id: user.id, data: items, rappel: on, updated_at: new Date().toISOString() }).then(function (r) {
        cb.disabled = false; if (r.error) { cb.checked = !on; return; } rappel = on; hit(on ? "rappel:on" : "rappel:off");
      });
    };
  }

  /* --- Formulaire --- */
  $("f-date").value = iso(today());
  $("cd-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var co = $("f-co").value.trim(), job = $("f-job").value.trim();
    if (!co || !job) return;
    items.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), co: co, job: job, date: $("f-date").value || iso(today()), delay: +$("f-delay").value, url: $("f-url").value.trim(), note: $("f-note").value.trim(), st: "envoyee", u: Date.now() });
    ["f-co", "f-job", "f-url", "f-note"].forEach(function (k) { $(k).value = ""; });
    $("f-date").value = iso(today());
    commit(); hit("ajout"); $("f-co").focus();
  });
  $("cd-csv").addEventListener("click", function () {
    var rows = [["Entreprise", "Poste", "Envoyée le", "Statut", "Relance", "Lien", "Notes"]].concat(live().map(function (x) { var r = relDate(x); return [x.co, x.job, x.date, LAB[x.st] || "", r ? iso(r) : "", x.url || "", x.note || ""]; }));
    var csv = "﻿" + rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(";"); }).join("\r\n");
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" })); a.download = "mes-candidatures.csv"; document.body.appendChild(a); a.click(); a.remove(); hit("csv");
  });

  render();
  A = window.CVAUTH || null;
  if (A) A.on(function (u) { user = u; syncTxt(); if (u) pull(); });
  else syncTxt();
})();
