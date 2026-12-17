/* Bannière de l'appli iPhone CVLibre (15 déc 2026, Jeremy : « seulement sur iPhone et iPad, et qui ressemble à la bannière officielle d'iOS »).
   - Safari sur iPhone et iPad : la vraie bannière d'Apple (Smart App Banner), grâce à la balise <meta name="apple-itunes-app"> des pages.
   - Les autres navigateurs d'iPhone et iPad (Chrome, Firefox, Edge, applis Google, Instagram, Facebook...) ne l'affichent pas :
     on montre la même bannière en haut de la page, au même style.
   - Rien sur Android, Windows, Mac. Fermée avec la croix : plus affichée pendant 7 jours. */
(function () {
  "use strict";
  var APP_ID = "6846212912";
  if (!APP_ID) return;
  var ua = navigator.userAgent || "";
  var ios = /iPhone|iPod|iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1 && "ontouchend" in document);
  if (!ios || /Android/.test(ua) || /[?&]app=1/.test(location.search)) return;
  var autre = /CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|GSA\/|Instagram|FBAN|FBAV|LinkedInApp|Snapchat|TikTok|Twitter|Line\//.test(ua);
  var safari = /Safari\//.test(ua) && !autre;
  var URL_APP = "https://apps.apple.com/fr/app/id" + APP_ID;
  /* 17 déc 2026 (Jeremy) : encart de l'appli comme sur Qui offre à qui (carte blanche, icône, bouton noir App Store),
     sur iPhone et iPad seulement : accueil (sous les boutons), créateur de CV (sous l'intro), articles du blog (avant la FAQ). */
  var IPAD = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var POMME = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.5-1-2.5-3.9zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1 .1 2.1-.6 2.8-1.4z"/></svg>';
  function carte(src, petit) {
    var a = document.createElement("a"); a.className = "appli" + (petit ? " appli-p" : ""); a.href = URL_APP; a.rel = "noopener";
    a.innerHTML = '<img src="/assets/appli-ios-192.png" alt="" width="56" height="56"><span class="ap-t"><b>Nouveau : l\'appli ' + (IPAD ? "iPad" : "iPhone") + '</b><span>Gratuite, sans inscription</span></span><span class="ap-b">' + POMME + 'App Store</span>';
    a.addEventListener("click", function () { stat("clic:" + src); });
    stat("vu:" + src);
    return a;
  }
  function encart() {
    if (document.querySelector(".appli")) return;
    var st = document.createElement("style");
    st.textContent = ".appli{display:flex;align-items:center;gap:14px;margin:18px 0 0;max-width:560px;padding:12px 14px;border-radius:18px;background:#fff;color:#14213d;text-decoration:none;box-shadow:0 8px 26px rgba(15,27,61,.16);text-align:left}" +
      ".appli img{flex:none;width:56px;height:56px;border-radius:13px;box-shadow:0 0 0 .5px rgba(0,0,0,.12)}.appli .ap-t{flex:1;min-width:0;line-height:1.3}" +
      ".appli .ap-t b{display:block;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.appli .ap-t span{display:block;font-size:14px;color:#4a5878}" +
      ".appli .ap-b{flex:none;display:inline-flex;align-items:center;gap:5px;background:#000;color:#fff;font-weight:700;font-size:14px;padding:9px 13px;border-radius:12px}" +
      ".appli:hover .ap-b{background:#222}.appli-p{margin:26px 0;border:1.5px solid #d6deef;box-shadow:none}" +
      "@media(max-width:480px){.appli{gap:10px;padding:10px 12px;max-width:none}.hero .hero-cta .btn{display:flex;justify-content:center;width:100%}.cv-lead+.appli{margin-bottom:14px}.appli img{width:48px;height:48px;border-radius:11px}.appli .ap-t b{font-size:15px}.appli .ap-t span{font-size:13px}.appli .ap-b{padding:8px 10px;font-size:13px}}";
    document.head.appendChild(st);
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
  function stat(x) { try { window.CVSTAT && window.CVSTAT("app_ios", x); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", encart); else encart();
  if (safari) return; /* Safari affiche la bannière officielle d'Apple */
  var K = "cvlibre.aios_ferme";
  try { if (Date.now() - (+localStorage.getItem(K) || 0) < 7 * 864e5) return; } catch (e) {}
  var css = document.createElement("style");
  css.textContent =
    ".aios-sab{position:relative;z-index:2147482000;display:flex;align-items:center;gap:10px;padding:10px 12px 10px 8px;background:#f7f7f7;border-bottom:.5px solid #c8c7cc;font:13px/1.25 -apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif;color:#000;-webkit-font-smoothing:antialiased}" +
    ".aios-sab button{flex:none;width:22px;height:22px;border:0;background:none;color:#8e8e93;font-size:20px;line-height:22px;padding:0;cursor:pointer}" +
    ".aios-sab img{flex:none;width:60px;height:60px;border-radius:13.5px;box-shadow:0 0 0 .5px rgba(0,0,0,.12)}" +
    ".aios-sab .t{flex:1;min-width:0}.aios-sab b{display:block;font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".aios-sab .t span{display:block;color:#6d6d72;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".aios-sab a{flex:none;background:#e9e9eb;color:#007aff!important;font-size:15px;font-weight:600;text-decoration:none;padding:6px 16px;border-radius:999px}";
  document.head.appendChild(css);
  function montrer() {
    if (document.querySelector(".aios-sab")) return;
    var b = document.createElement("div"); b.className = "aios-sab"; b.setAttribute("role", "region"); b.setAttribute("aria-label", "Appli CVLibre sur l'App Store");
    b.innerHTML = '<button type="button" aria-label="Fermer">×</button><img src="/assets/appli-ios-192.png" alt=""><div class="t"><b>CVLibre - CV et lettre</b><span>Plus simple que le site sur iPhone</span><span>GRATUIT - sur l\'App Store</span></div><a href="' + URL_APP + '">Afficher</a>';
    document.body.insertBefore(b, document.body.firstChild);
    stat("vu:banniere");
    b.querySelector("a").addEventListener("click", function () { stat("clic:banniere"); });
    b.querySelector("button").addEventListener("click", function () { b.remove(); try { localStorage.setItem(K, String(Date.now())); } catch (e) {} stat("non:banniere"); });
  }
  window.appIOS = montrer;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montrer); else montrer();
})();
