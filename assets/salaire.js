/* 18 déc 2026 (Jeremy) : calculateur salaire brut en net. Tout se calcule dans le navigateur, rien n'est envoyé.
   Taux moyens de cotisations salariales : 22 % non-cadre, 25 % cadre, 15 % fonction publique (modifiable).
   SMIC au 1er juin 2026 (service-public.fr F2300) : 12,31 € brut de l'heure, 1 867,02 € brut par mois. */
(function () {
  "use strict";
  var SMIC_H = 12.31, $ = function (id) { return document.getElementById(id); };
  var num = function (id) { var v = parseFloat(String($(id).value).replace(/\s/g, "").replace(",", ".")); return isFinite(v) ? v : 0; };
  var eur = function (v, dec) { return v.toLocaleString("fr-FR", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + " €"; };
  var vu = false, t = null;

  function calc() {
    var sens = document.querySelector('input[name="sens"]:checked').value;
    var montant = num("sl-montant"), per = $("sl-periode").value, taux = Math.min(60, Math.max(0, num("sl-taux"))) / 100;
    var heures = num("sl-heures") || 35, mois = +$("sl-mois").value, pas = Math.min(60, Math.max(0, num("sl-pas"))) / 100;
    var hMois = heures * 52 / 12;
    $("sl-unit").textContent = sens === "bn" ? "brut" : "net";
    // on ramène tout à un brut mensuel
    var m = per === "mois" ? montant : per === "an" ? montant / mois : montant * hMois;
    var bm = sens === "bn" ? m : m / (1 - taux);
    var nm = bm * (1 - taux), im = nm * (1 - pas);
    var set = function (p, v) { $("r-" + p + "h").textContent = eur(v / hMois, 2); $("r-" + p + "m").textContent = eur(v, 0); $("r-" + p + "a").textContent = eur(v * mois, 0); };
    set("b", bm); set("n", nm); set("i", im);
    if (sens === "bn") { $("sl-hero-lab").textContent = "Net par mois avant impôt"; $("sl-hero").textContent = eur(nm, 0); $("sl-hero-sub").textContent = pas ? "soit " + eur(im, 0) + " après impôt" : "soit " + eur(nm * mois, 0) + " net par an"; }
    else { $("sl-hero-lab").textContent = "Brut par mois"; $("sl-hero").textContent = eur(bm, 0); $("sl-hero-sub").textContent = "soit " + eur(bm * mois, 0) + " brut par an"; }
    var bh = bm / hMois, s = $("sl-smic");
    if (!montant) s.textContent = "";
    else if (bh < SMIC_H - 0.005) { s.className = "sl-smic bas"; s.textContent = "⚠️ Ce salaire horaire (" + eur(bh, 2) + " brut) est en dessous du SMIC (12,31 € brut de l'heure depuis le 1er juin 2026)."; }
    else if (bh < SMIC_H * 1.01) { s.className = "sl-smic"; s.textContent = "Ce salaire correspond au SMIC. Au SMIC, les cotisations sont un peu plus faibles : service-public.fr estime le net à 1 477,93 € par mois pour un temps plein."; }
    else { s.className = "sl-smic"; s.textContent = "Ce salaire est " + Math.round((bh / SMIC_H - 1) * 100) + " % au-dessus du SMIC horaire (12,31 € brut)."; }
    clearTimeout(t); t = setTimeout(function () { if (!vu && montant) { vu = true; try { window.CVSTAT && window.CVSTAT("salaire_calc", sens + ":" + per); } catch (e) {} } }, 1500);
  }
  $("sl-statut").addEventListener("change", function () { if (this.value !== "perso") $("sl-taux").value = this.value; calc(); });
  $("sl-taux").addEventListener("input", function () { $("sl-statut").value = ["22", "25", "15"].indexOf(String(num("sl-taux"))) > -1 ? String(num("sl-taux")) : "perso"; });
  $("sl-form").addEventListener("input", calc);
  $("sl-form").addEventListener("change", calc);
  // depuis une offre d'emploi : ?brut=2200&periode=mois
  var p = new URLSearchParams(location.search);
  if (p.get("brut")) $("sl-montant").value = p.get("brut");
  if (p.get("periode") && /^(mois|an|heure)$/.test(p.get("periode"))) $("sl-periode").value = p.get("periode");
  calc();
})();
