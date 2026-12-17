/* 17 déc 2026 (Jeremy) : la lettre de CVLibre (conseils et offres d'emploi, 1 e-mail par semaine au plus).
   Inscription sans compte, confirmée par un e-mail (double opt-in). Proposée après le téléchargement du PDF et en fin d'article. */
(function () {
  var FN = "https://zltqrnflowxkycrjmhbx.supabase.co/functions/v1/cvlibre-mails";
  var K = "cvlibre.nl";
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function stat(ev, x) { try { window.CVSTAT && window.CVSTAT(ev, x); } catch (e) {} }
  var st = document.createElement("style");
  st.textContent = ".cvnl{background:#fff;border:1px solid #d5dbe6;border-radius:16px;padding:18px;color:#14213d;font:15px/1.5 inherit}" +
    ".cvnl b.t{display:block;font-size:18px;margin:0 0 4px}.cvnl p{margin:0 0 12px;color:#46506a}" +
    ".cvnl form{display:flex;flex-wrap:wrap;gap:8px}.cvnl input{flex:1 1 180px;min-width:0;min-height:46px;border:1px solid #c9d2e3;border-radius:10px;padding:0 12px;font:16px inherit;font-family:inherit}" +
    ".cvnl button[type=submit]{min-height:46px;border:0;border-radius:10px;background:#1f4fd8;color:#fff;font-weight:700;padding:0 18px;font-size:15px;cursor:pointer}" +
    ".cvnl small{display:block;margin-top:8px;color:#8a94a6;font-size:12px}.cvnl .m{margin:8px 0 0;font-weight:600;color:#1d7a4b}.cvnl .m.e{color:#b42318}" +
    ".cvnl-sheet{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:520px;margin:0 auto;box-shadow:0 18px 50px rgba(20,33,61,.25);animation:cvnlup .25s ease-out}" +
    "@keyframes cvnlup{from{transform:translateY(20px);opacity:0}to{transform:none;opacity:1}}@media (prefers-reduced-motion:reduce){.cvnl-sheet{animation:none}}" +
    ".cvnl-x{position:absolute;top:8px;right:10px;border:0;background:none;font-size:22px;line-height:1;color:#8a94a6;cursor:pointer;padding:4px}" +
    ".cvnl-in{margin:32px 0}";
  document.head.appendChild(st);

  function carte(src, titre) {
    var d = document.createElement("div"); d.className = "cvnl";
    d.innerHTML = '<b class="t">' + titre + '</b><p>Des conseils pour votre CV et vos candidatures, et des offres d\'emploi pour votre métier. Deux e-mails par mois au plus, gratuit.</p>' +
      '<form novalidate><input type="email" name="e" inputmode="email" autocomplete="email" placeholder="votre@email.fr" aria-label="Votre e-mail" required>' +
      '<input type="text" name="m" autocomplete="organization-title" placeholder="Votre métier (facultatif)" aria-label="Votre métier"><button type="submit">Je m\'inscris</button></form>' +
      '<p class="m" role="status" hidden></p><small>Désinscription en un clic dans chaque e-mail. Voir notre <a href="/confidentialite/">politique de confidentialité</a>.</small>';
    var f = d.querySelector("form"), m = d.querySelector(".m");
    f.onsubmit = function (e) {
      e.preventDefault();
      var em = f.e.value.trim(), b = f.querySelector("button");
      if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(em)) { m.hidden = false; m.className = "m e"; m.textContent = "Cette adresse ne semble pas valide."; f.e.focus(); return; }
      b.disabled = true; b.textContent = "Envoi...";
      fetch(FN, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "inscrire", email: em, metier: f.m.value.trim(), source: src }) })
        .then(function (r) { return r.json(); }).then(function (j) {
          m.hidden = false;
          if (j.ok) { f.hidden = true; m.className = "m"; m.textContent = j.deja ? "Vous êtes déjà inscrit, merci !" : "Presque fini : cliquez sur le lien que nous venons de vous envoyer par e-mail (pensez aux spams)."; ls(K, "ok"); stat("nl_inscrit", src); }
          else { b.disabled = false; b.textContent = "Je m'inscris"; m.className = "m e"; m.textContent = j.raison === "email" ? "Cette adresse ne semble pas valide." : "Ça n'a pas marché, réessayez plus tard."; }
        }).catch(function () { b.disabled = false; b.textContent = "Je m'inscris"; m.hidden = false; m.className = "m e"; m.textContent = "Pas de connexion, réessayez."; });
    };
    return d;
  }

  // 1) Après le téléchargement du PDF : une fenêtre en bas de l'écran, une seule fois (sauf si déjà inscrit ou refusé il y a moins de 30 jours).
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("#print") : null; if (!t) return;
    var v = ls(K); if (v === "ok" || (v && /^non:/.test(v) && Date.now() - +v.slice(4) < 30 * 864e5)) return;
    if (document.querySelector(".cvnl-sheet")) return;
    setTimeout(function () {
      var c = carte("pdf", "📬 Bravo pour votre CV ! Voulez-vous de l'aide pour la suite ?"); c.classList.add("cvnl-sheet");
      var x = document.createElement("button"); x.type = "button"; x.className = "cvnl-x"; x.setAttribute("aria-label", "Fermer"); x.textContent = "×";
      x.onclick = function () { c.remove(); ls(K, "non:" + Date.now()); stat("nl_ferme", "pdf"); };
      c.appendChild(x); document.body.appendChild(c); stat("nl_vu", "pdf");
    }, 2500);
  }, true);

  // 2) En fin d'article du blog.
  function fin() {
    if (!/^\/blog\/[^/]+\/$/.test(location.pathname) || ls(K) === "ok") return;
    var a = document.querySelector("article.prose") || document.querySelector("article"); if (!a) return;
    var c = carte("blog", "📬 Recevez nos conseils pour décrocher un emploi"); c.classList.add("cvnl-in"); a.appendChild(c);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fin); else fin();
})();
