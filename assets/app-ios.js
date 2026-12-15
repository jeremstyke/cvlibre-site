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
  if (safari) return; /* Safari affiche la bannière officielle d'Apple */
  var URL_APP = "https://apps.apple.com/fr/app/id" + APP_ID;
  var K = "cvlibre.aios_ferme";
  try { if (Date.now() - (+localStorage.getItem(K) || 0) < 7 * 864e5) return; } catch (e) {}
  function stat(x) { try { window.CVSTAT && window.CVSTAT("app_ios", x); } catch (e) {} }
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
