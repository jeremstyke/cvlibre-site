/* 18 déc 2026 (Jeremy) : « on fait son CV, sa lettre, on postule, on suit ses candidatures ».
   Un clic sur « Postuler » n'ajoute rien tout de suite (regarder une offre n'est pas postuler, remarque de Jeremy) :
   au retour sur la page, on demande « Avez-vous postulé ? » ; si oui, l'offre est ajoutée au suivi de candidatures (même stockage que /candidatures/ : localStorage "cvl_cand",
   synchronisé avec le compte à la prochaine ouverture du suivi). Relance prévue à 7 jours. Annulable tout de suite. */
(function () {
  var KEY = "cvl_cand";
  function load() { try { var a = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); return true; } catch (e) { return false; } }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function stat(x) { try { window.CVSTAT && window.CVSTAT("cand_auto", x); } catch (e) {} }
  function toast(item) {
    var old = document.getElementById("cand-toast"); if (old) old.remove();
    var t = document.createElement("div"); t.id = "cand-toast"; t.setAttribute("role", "status");
    t.style.cssText = "position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:2147483000;width:min(92vw,460px);box-sizing:border-box;background:#10213f;color:#fff;border-radius:12px;padding:12px 14px;box-shadow:0 8px 24px rgba(16,33,63,.25);font:15px/1.4 inherit;display:flex;gap:12px;align-items:center;flex-wrap:wrap";
    var p = document.createElement("span"); p.style.flex = "1 1 200px";
    p.textContent = "Candidature ajoutée à votre suivi. Nous vous rappellerons de relancer dans 7 jours.";
    var v = document.createElement("a"); v.href = "/candidatures/"; v.textContent = "Voir mon suivi"; v.style.cssText = "color:#fff;font-weight:700;text-decoration:underline";
    v.addEventListener("click", function () { stat("voir"); });
    var u = document.createElement("button"); u.type = "button"; u.textContent = "Annuler";
    u.style.cssText = "background:transparent;color:#cdd8f5;border:1px solid #5a6b8f;border-radius:8px;padding:4px 10px;cursor:pointer;font:inherit";
    u.addEventListener("click", function () { save(load().filter(function (x) { return x.id !== item.id; })); t.remove(); stat("annule"); });
    t.appendChild(p); t.appendChild(v); t.appendChild(u); document.body.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.remove(); }, 12000);
  }
  var pending = null;
  function ask() {
    if (!pending) return; var o = pending; pending = null;
    var old = document.getElementById("cand-toast"); if (old) old.remove();
    var t = document.createElement("div"); t.id = "cand-toast"; t.setAttribute("role", "dialog"); t.setAttribute("aria-label", "Avez-vous postulé ?");
    t.style.cssText = "position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:2147483000;width:min(92vw,460px);box-sizing:border-box;background:#10213f;color:#fff;border-radius:12px;padding:12px 14px;box-shadow:0 8px 24px rgba(16,33,63,.25);font:15px/1.4 inherit;display:flex;gap:10px;align-items:center;flex-wrap:wrap";
    var p = document.createElement("span"); p.style.flex = "1 1 100%";
    p.textContent = "Avez-vous postulé" + (o.job ? " à l'offre « " + o.job + " »" : "") + (o.co ? " chez " + o.co : "") + " ? Ajoutez-la à votre suivi pour ne pas oublier de relancer.";
    var y = document.createElement("button"); y.type = "button"; y.textContent = "Oui, ajouter à mon suivi";
    y.style.cssText = "background:#fff;color:#10213f;border:0;border-radius:8px;padding:6px 12px;cursor:pointer;font:inherit;font-weight:700";
    var n = document.createElement("button"); n.type = "button"; n.textContent = "Non, pas encore";
    n.style.cssText = "background:transparent;color:#cdd8f5;border:1px solid #5a6b8f;border-radius:8px;padding:6px 12px;cursor:pointer;font:inherit";
    y.addEventListener("click", function () { t.remove(); window.CVLCAND.add(o); });
    n.addEventListener("click", function () { t.remove(); stat("non"); });
    t.appendChild(p); t.appendChild(y); t.appendChild(n); document.body.appendChild(t);
    stat("question");
  }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") setTimeout(ask, 400); });
  window.addEventListener("focus", function () { setTimeout(ask, 400); });
  window.CVLCAND = {
    later: function (o) { pending = o; setTimeout(function () { if (pending === o && document.visibilityState === "visible" && document.hasFocus()) ask(); }, 8000); },
    add: function (o) {
      var a = load(), url = (o.url || "").slice(0, 500), lim = Date.now() - 30 * 864e5;
      var dup = a.filter(function (x) { return !x.del && url && x.url === url && (x.u || 0) > lim; })[0];
      if (dup) { toast(dup); return; }
      var item = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), co: (o.co || "Entreprise non précisée").slice(0, 120), job: (o.job || "").slice(0, 160), date: iso(new Date()), delay: 7, url: url, note: o.lieu ? "Offre à " + o.lieu : "", st: "envoyee", u: Date.now() };
      a.unshift(item);
      if (save(a)) { toast(item); stat("ajout"); }
    }
  };
})();
