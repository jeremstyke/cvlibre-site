/* English (US) copy, made by tools/en/build.py from assets/auth.js. Do not edit by hand. */
(function () {
  "use strict";
  var URL_ = "https://zltqrnflowxkycrjmhbx.supabase.co", PUB = "sb_publishable_KVXGhm7oHvaymjzOZyfp6A_03X6EcXr";
  var $ = function (s) { return document.querySelector(s); };
  var dlg = $("#acc-dlg"), user = null, ready = false, cbs = [];
  if (!dlg || !window.supabase) { window.CVAUTH = null; return; }
  var sb = window.supabase.createClient(URL_, PUB, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  var note = $("#acc-note");
  function say(t, bad) { note.textContent = t || ""; note.className = "pass-note" + (bad ? " bad" : ""); }
  function step(n) { $("#acc-step1").hidden = n !== 1; $("#acc-step2").hidden = n !== 2; if (n === 2) $("#acc-email").focus(); }
  function back() { try { localStorage.setItem("cv_back", JSON.stringify({ p: location.pathname, t: Date.now() })); } catch (e) {} }
  function open() { say(""); step(1); if (dlg.showModal) { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute("open", ""); $("#acc-mail-open").focus({ preventScroll: true }); }
  function close() { dlg.close ? dlg.close() : dlg.removeAttribute("open"); }
  function fire() { linkPass(); findPass(); if (window.CVNAV) window.CVNAV.show(!!user); cbs.forEach(function (f) { f(user); }); }
  var gb = $("#acc-google");
  if (gb) gb.addEventListener("click", function () {
    say("Redirecting to Google..."); back();
    sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname + location.search.replace(/[?&]connexion=1/, "") } }).then(function (r) {
      if (r.error) say("Google sign-in failed. Try with your email.", true);
    });
  });
  $("#acc-mail-open").addEventListener("click", function () { step(2); });
  $("#acc-back").addEventListener("click", function () { say(""); step(1); });
  $("#acc-close").addEventListener("click", close);
  $("#acc-email").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); $("#acc-mail-go").click(); } });
  $("#acc-mail-go").addEventListener("click", function () {
    var m = $("#acc-email").value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)) { say("Enter a valid email address.", true); return; }
    say("Sending..."); back();
    fetch("https://zltqrnflowxkycrjmhbx.supabase.co/functions/v1/cvlibre-mails", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "lien", lang: "en", email: m, redirect: location.origin + location.pathname + location.search.replace(/[?&]connexion=1/, "") }) }).then(function (x) { return x.json().then(function (j) { return { error: j.ok ? null : j }; }); }, function () { return { error: "net" }; }).then(function (r) {
      say(r.error ? "Could not send. Try again in a moment." : "We just sent you a sign-in link. Open it on this device.", !!r.error);
    });
  });

  /* Lie la clé de licence au compte : elle suit la personne sur tous ses appareils. */
  function linkPass() {
    var P = window.CVPASS;
    if (!user || !P || !P.paid() || !P.key()) return;
    sb.rpc("link_pass", { k: P.key(), u: new Date(P.until()).toISOString() });
  }
  if (window.CVPASS) window.CVPASS.onChange(linkPass);
  /* Pass acheté avec la même adresse e-mail : retrouvé et activé automatiquement. */
  var passTried = false;
  function findPass() {
    var P = window.CVPASS;
    if (passTried || !user || !P || P.paid()) return;
    passTried = true;
    sb.rpc("my_pass").then(function (r) { if (!r.error && r.data) P.activate(r.data); else if (!r.error) P.resumeBuy(); });
  }
  var acc = $("#nav-acc");
  if (acc) acc.addEventListener("click", function (e) { if (!user) { e.preventDefault(); open(); } });
  if (window.CVPASS) { window.CVPASS.setUser(function () { return user && user.email ? user.email : ""; }); window.CVPASS.setLogin(open); }
  window.CVAUTH = {
    sb: sb, open: open, close: close, user: function () { return user; },
    on: function (f) { cbs.push(f); if (ready) f(user); },
    signOut: function () { return sb.auth.signOut(); }
  };
  /* Langue des e-mails de connexion (modele Supabase bilingue, lu dans user_metadata.lang). */
  var LANG = "en";
  function syncLang() { if (!user) return; var l = (user.user_metadata || {}).lang; if (l !== LANG && !(LANG === "fr" && !l)) sb.auth.updateUser({ data: { lang: LANG } }); }
  sb.auth.onAuthStateChange(function (ev, s) { user = s && s.user ? s.user : null; if (ev === "SIGNED_IN" || ev === "INITIAL_SESSION") syncLang(); if (ev === "SIGNED_OUT") { passTried = false; if (window.CVPASS) window.CVPASS.forget(); } if (ready) fire(); });

  /* 15 déc 2026 : case « conseils par e-mail » (fonction cvlibre-mails). Cochée avant la connexion, le choix est envoyé une fois connecté. */
  (function () {
    var leg = document.querySelector(".acc-legal");
    if (leg && !document.getElementById("acc-mails")) {
      var l = document.createElement("label");
      l.style.cssText = "display:flex;gap:10px;align-items:flex-start;margin:12px 0 0;font-size:.95rem;cursor:pointer;text-align:left";
      l.innerHTML = '<input type="checkbox" id="acc-mails" style="width:20px;height:20px;margin:2px 0 0;flex:none"> <span>Send me resume tips by email (unsubscribe in one click)</span>';
      leg.parentNode.insertBefore(l, leg);
      l.querySelector("input").addEventListener("change", function (e) { try { if (e.target.checked) localStorage.setItem("cvl_mails", "1"); else localStorage.removeItem("cvl_mails"); } catch (x) {} });
    }
    sb.auth.onAuthStateChange(function (ev, s) {
      var f; try { f = localStorage.getItem("cvl_mails"); } catch (x) {}
      if (f !== "1" || !s || !s.access_token) return;
      try { localStorage.removeItem("cvl_mails"); } catch (x) {}
      fetch("https://zltqrnflowxkycrjmhbx.supabase.co/functions/v1/cvlibre-mails", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + s.access_token }, body: JSON.stringify({ action: "optin", optin: true, source: "site_en", lang: "en" }) }).catch(function () {});
    });
  })();
  sb.auth.getSession().then(function (r) {
    user = r.data && r.data.session ? r.data.session.user : null; ready = true; fire();
    if (/[?&]connexion=1/.test(location.search)) { if (!user) open(); try { history.replaceState(null, "", location.pathname); } catch (e) {} }
  });
})();
