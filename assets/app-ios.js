/* Pousse l'appli iPhone CVLibre aux visiteurs sur iPhone ou iPad (11 déc 2026, demande de Jeremy).
   DÉSACTIVÉ tant que APP_ID est vide : mettre ici l'identifiant numérique App Store le jour de la publication. */
(function () {
  "use strict";
  var APP_ID = "6846212912";
  if (!APP_ID) return;
  var ua = navigator.userAgent || "";
  var ios = /iPhone|iPod|iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (!ios || /[?&]app=1/.test(location.search)) return;
  var URL_APP = "https://apps.apple.com/fr/app/id" + APP_ID;
  var K = "cvlibre.aios";
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function stat(x) { try { window.CVSTAT && window.CVSTAT("app_ios", x); } catch (e) {} }
  var css = document.createElement("style");
  css.textContent = ".aios-f{position:fixed;inset:0;background:rgba(10,15,40,.45);z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .2s}.aios-f.on{opacity:1}"
    + ".aios-s{background:#fff;width:100%;max-width:520px;border-radius:24px 24px 0 0;padding:22px 20px calc(18px + env(safe-area-inset-bottom));font:16px/1.45 -apple-system,system-ui,sans-serif;color:#141a3d;text-align:center;transform:translateY(30px);transition:transform .25s}.aios-f.on .aios-s{transform:none}"
    + ".aios-s img{width:72px;height:72px;border-radius:18px;box-shadow:0 6px 18px rgba(20,26,77,.18)}.aios-s img.aios-h{width:100%;max-width:340px;height:auto;border-radius:0;box-shadow:none;display:block;margin:-6px auto 0}.aios-s h2{font-size:21px;margin:12px 0 4px;font-weight:800}.aios-s p{margin:0 0 16px;color:#5b6372}"
    + ".aios-b{display:block;background:#0a6cf0;color:#fff!important;font-weight:800;font-size:17px;padding:15px;border-radius:14px;text-decoration:none}.aios-n{display:inline-block;margin-top:12px;color:#5b6372;font-size:15px;background:none;border:0;padding:6px;cursor:pointer;text-decoration:underline}"
    + ".aios-bar{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:2147482000;background:#141a3d;color:#fff;border-radius:16px;display:flex;align-items:center;gap:10px;padding:9px 10px 9px 12px;font:15px/1.3 -apple-system,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25)}"
    + ".aios-bar img{width:36px;height:36px;border-radius:9px}.aios-bar span{flex:1}.aios-bar a{background:#fff;color:#141a3d!important;font-weight:800;padding:8px 14px;border-radius:10px;text-decoration:none}.aios-bar button{background:none;border:0;color:#aab;font-size:20px;padding:0 4px}";
  document.head.appendChild(css);
  function feuille(titre, texte, raison) {
    if (document.querySelector(".aios-f")) return;
    var f = document.createElement("div"); f.className = "aios-f"; f.setAttribute("role", "dialog"); f.setAttribute("aria-modal", "true"); f.setAttribute("aria-label", titre);
    f.innerHTML = '<div class="aios-s"><img class="aios-h" src="/assets/appli-ios-hero.png" alt="Appli CVLibre sur iPhone"><h2></h2><p></p><a class="aios-b" href="' + URL_APP + '">Télécharger l\'appli gratuite</a><br><button class="aios-n" type="button">Continuer sur le site</button></div>';
    f.querySelector("h2").textContent = titre; f.querySelector("p").textContent = texte;
    document.body.appendChild(f); requestAnimationFrame(function () { f.classList.add("on"); });
    stat("vu:" + raison);
    f.querySelector(".aios-b").addEventListener("click", function () { stat("clic:" + raison); });
    function fermer() { f.classList.remove("on"); setTimeout(function () { f.remove(); barre(); }, 220); ls(K + "_non", String(Date.now())); stat("non:" + raison); }
    f.querySelector(".aios-n").addEventListener("click", fermer);
    f.addEventListener("click", function (e) { if (e.target === f) fermer(); });
  }
  function barre() {
    if (document.querySelector(".aios-bar") || ss(K + "_barre") === "0") return;
    var b = document.createElement("div"); b.className = "aios-bar";
    b.innerHTML = '<img src="/assets/appli-ios-192.png" alt=""><span>CVLibre est aussi en appli</span><a href="' + URL_APP + '">Ouvrir</a><button type="button" aria-label="Fermer">×</button>';
    document.body.appendChild(b);
    b.querySelector("a").addEventListener("click", function () { stat("clic:barre"); });
    b.querySelector("button").addEventListener("click", function () { b.remove(); ss(K + "_barre", "0"); });
  }
  function demarrer() {
    var non = +ls(K + "_non") || 0;
    // Une fois par visite, et pas plus d'une fois par jour si la personne a dit « Continuer sur le site »
    if (!ss(K + "_vu") && Date.now() - non > 864e5) { ss(K + "_vu", "1"); setTimeout(function () { feuille("CVLibre existe en appli", "Plus simple sur iPhone : votre CV et vos lettres toujours sous la main, sauvegardés automatiquement. Gratuit.", "accueil"); }, 1200); }
    else barre();
  }
  // Après une action réussie (téléchargement), on rappelle l'appli
  document.addEventListener("click", function (e) {
    if (!e.target.closest || !e.target.closest("#print") || ss(K + "_apres")) return;
    ss(K + "_apres", "1"); setTimeout(function () { feuille("Retrouvez votre CV dans l’appli", "Avec l’appli CVLibre, votre CV est sauvegardé et modifiable en deux secondes sur votre iPhone. Gratuit.", "apres"); }, 1800);
  }, true);
  window.appIOS = feuille;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer); else demarrer();
})();
