/* Appli CVLibre pour Android (19 déc 2026, Jeremy : « comme pour iOS, sauf que ça installe la PWA »).
   - Android seulement, et pas déjà ouvert comme appli installée.
   - Même encart que sur iPhone (accueil, créateur de CV, articles) + bandeau en haut, fermé avec la croix pour 7 jours.
   - Le bouton Installer lance l'installation de Chrome (beforeinstallprompt). Si le navigateur ne la propose pas,
     on explique comment faire (menu ⋮ puis « Installer l'application » ou « Ajouter à l'écran d'accueil »). */
(function () {
  "use strict";
  if ("serviceWorker" in navigator) addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () {}); });
  var ua = navigator.userAgent || "";
  if (!/Android/i.test(ua)) return;
  if (matchMedia("(display-mode: standalone)").matches || /[?&]src=pwa/.test(location.search)) { stat("ouverte"); return; }
  var ev = null;
  addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); ev = e; });
  addEventListener("appinstalled", function () { stat("installee"); document.querySelectorAll(".aand-sab,.appli-and").forEach(function (x) { x.remove(); }); });
  function stat(x) { try { window.CVSTAT && window.CVSTAT("app_android", x); } catch (e) {} }
  function installer(src) {
    stat("clic:" + src);
    if (ev) { ev.prompt(); ev.userChoice.then(function (c) { stat(c && c.outcome === "accepted" ? "ok:" + src : "refus:" + src); }).catch(function () {}); ev = null; return; }
    aide();
  }
  function aide() {
    if (document.querySelector(".aand-aide")) return;
    var d = document.createElement("div"); d.className = "aand-aide"; d.setAttribute("role", "dialog");
    d.innerHTML = '<button type="button" aria-label="Fermer">×</button><b>Installer CVLibre</b><p>Touchez le menu <b>⋮</b> de votre navigateur (en haut à droite), puis <b>« Installer l\'application »</b> ou <b>« Ajouter à l\'écran d\'accueil »</b>.</p>';
    document.body.appendChild(d); d.querySelector("button").onclick = function () { d.remove(); };
  }
  var ICON = "/assets/icon-192.png";
  var st = document.createElement("style");
  st.textContent = ".appli-and{display:flex;align-items:center;gap:14px;margin:18px 0 0;max-width:560px;padding:12px 14px;border-radius:18px;background:#fff;color:#14213d;text-decoration:none;box-shadow:0 8px 26px rgba(15,27,61,.16);text-align:left;border:0;width:100%;font:inherit;cursor:pointer}" +
    ".appli-and img{flex:none;width:56px;height:56px;border-radius:13px;box-shadow:0 0 0 .5px rgba(0,0,0,.12)}.appli-and .ap-t{flex:1;min-width:0;line-height:1.3}" +
    ".appli-and .ap-t b{display:block;font-size:17px}.appli-and .ap-t span{display:block;font-size:14px;color:#4a5878}" +
    ".appli-and .ap-b{flex:none;background:#01875f;color:#fff;font-weight:700;font-size:14px;padding:9px 14px;border-radius:12px}.appli-and.p{margin:26px 0;border:1.5px solid #d6deef;box-shadow:none}" +
    "@media(max-width:480px){.appli-and{gap:10px;padding:10px 12px;max-width:none}.appli-and img{width:48px;height:48px}.appli-and .ap-t b{font-size:15px}.appli-and .ap-t span{font-size:13px}}" +
    ".aand-sab{position:relative;z-index:2147482000;display:flex;align-items:center;gap:10px;padding:10px 12px 10px 8px;background:#fff;border-bottom:1px solid #e0e0e0;font:13px/1.25 Roboto,system-ui,sans-serif;color:#202124}" +
    ".aand-sab button.x{flex:none;width:24px;height:24px;border:0;background:none;color:#5f6368;font-size:20px;line-height:24px;padding:0}" +
    ".aand-sab img{flex:none;width:48px;height:48px;border-radius:12px}.aand-sab .t{flex:1;min-width:0}.aand-sab .t b{display:block;font-size:14px}.aand-sab .t span{display:block;color:#5f6368;font-size:12px}" +
    ".aand-sab button.i{flex:none;background:#01875f;color:#fff;border:0;font-weight:600;font-size:14px;padding:8px 16px;border-radius:999px}" +
    ".aand-aide{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;background:#fff;color:#14213d;border-radius:16px;padding:16px 44px 16px 16px;box-shadow:0 12px 30px rgba(0,0,0,.3);font-size:15px}.aand-aide p{margin:6px 0 0}.aand-aide button{position:absolute;top:6px;right:6px;border:0;background:none;width:40px;height:40px;font-size:20px}";
  document.head.appendChild(st);
  function carte(src, petit) {
    var a = document.createElement("button"); a.type = "button"; a.className = "appli-and" + (petit ? " p" : "");
    a.innerHTML = '<img src="' + ICON + '" alt="" width="56" height="56"><span class="ap-t"><b>Nouveau : l\'appli Android</b><span>Gratuite, sans inscription, sans Play Store</span></span><span class="ap-b">Installer</span>';
    a.addEventListener("click", function () { installer(src); }); stat("vu:" + src); return a;
  }
  function encart() {
    if (document.querySelector(".appli-and")) return;
    var p = location.pathname, x;
    if (p === "/") { x = document.querySelector(".hero .hero-cta"); if (x) x.parentNode.insertBefore(carte("accueil"), x.nextSibling); }
    else if (p === "/creer-un-cv/") { x = document.querySelector(".cv-lead"); if (x) x.parentNode.insertBefore(carte("createur"), x.nextSibling); }
    else if (/^\/blog\/[^\/]+\/$/.test(p)) {
      var art = document.querySelector("article.prose"); if (!art) return;
      var h = null, hs = art.querySelectorAll("h2");
      for (var i = 0; i < hs.length; i++) if (/questions fr/i.test(hs[i].textContent)) h = hs[i];
      var c = carte("encart", true); if (h) art.insertBefore(c, h); else art.appendChild(c);
    }
  }
  var K = "cvlibre.aand_ferme";
  function bandeau() {
    try { if (Date.now() - (+localStorage.getItem(K) || 0) < 7 * 864e5) return; } catch (e) {}
    if (document.querySelector(".aand-sab")) return;
    var b = document.createElement("div"); b.className = "aand-sab"; b.setAttribute("role", "region"); b.setAttribute("aria-label", "Appli CVLibre pour Android");
    b.innerHTML = '<button type="button" class="x" aria-label="Fermer">×</button><img src="' + ICON + '" alt=""><div class="t"><b>CVLibre - CV et lettre</b><span>Plus simple que le site sur téléphone</span><span>GRATUIT - installation en 1 clic</span></div><button type="button" class="i">Installer</button>';
    document.body.insertBefore(b, document.body.firstChild); stat("vu:banniere");
    b.querySelector(".i").addEventListener("click", function () { installer("banniere"); });
    b.querySelector(".x").addEventListener("click", function () { b.remove(); try { localStorage.setItem(K, String(Date.now())); } catch (e) {} stat("non:banniere"); });
  }
  function go() { encart(); bandeau(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
