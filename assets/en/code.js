/* English (US) site, 18 Dec 2026 (Jeremy): sign in with a 6-digit code sent by email (Supabase function cvlibre-code), like the iPhone app. */
(function () {
  "use strict";
  var FN = "https://zltqrnflowxkycrjmhbx.supabase.co/functions/v1/cvlibre-code";
  function post(b) { return fetch(FN, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j.status = r.status; return j; }); }, function () { return { ok: false, raison: "net" }; }); }
  window.CVCODE = function (sb, email, say) {
    var s2 = document.getElementById("acc-step2"), s3 = document.getElementById("acc-step3");
    post({ action: "envoyer", email: email, lang: "en" }).then(function (j) {
      if (!j.ok) { say(j.raison === "trop" ? "Too many codes requested. Try again in an hour." : j.raison === "email" ? "Enter a valid email address." : "Could not send the code. Try again in a moment.", true); return; }
      say("We emailed you a 6-digit code (check your spam folder too).");
      if (s2) s2.hidden = true; if (!s3) return; s3.hidden = false;
      var inp = document.getElementById("acc-code"), go = document.getElementById("acc-code-go"), bk = document.getElementById("acc-code-back");
      inp.value = ""; inp.focus();
      function check() {
        var c = (inp.value || "").replace(/\D/g, "");
        if (c.length !== 6) { say("Enter the 6 digits of the code.", true); return; }
        go.disabled = true; say("Checking...");
        post({ action: "verifier", email: email, code: c }).then(function (v) {
          if (!v.ok || !v.token_hash) { go.disabled = false; say(v.raison === "expire" ? "This code has expired. Ask for a new one." : "Wrong code. Check it and try again.", true); return; }
          sb.auth.verifyOtp({ token_hash: v.token_hash, type: "magiclink" }).then(function (r) {
            go.disabled = false;
            if (r.error) { say("Sign-in failed. Ask for a new code.", true); return; }
            say("You are signed in."); s3.hidden = true;
            try { sb.auth.updateUser({ data: { lang: "en" } }); } catch (e) {}
            try { window.cvlHit && window.cvlHit("login_code"); } catch (e) {}
          });
        });
      }
      go.onclick = check;
      inp.onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); check(); } };
      inp.oninput = function () { if ((inp.value || "").replace(/\D/g, "").length === 6) check(); };
      bk.onclick = function () { s3.hidden = true; if (s2) s2.hidden = false; say(""); };
    });
  };
})();
