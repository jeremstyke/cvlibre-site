# Comptes en anglais : assets/account.js (créateur), assets/auth.js (lettre, suivi, Mon compte), assets/space.js (Mon compte). Utilisé par tools/en/build.py.
OPTIN_FR = """'<input type="checkbox" id="acc-mails" style="width:20px;height:20px;margin:2px 0 0;flex:none"> <span>Recevoir des conseils pour mon CV par e-mail (désinscription en un clic)</span>'"""
OPTIN_EN = """'<input type="checkbox" id="acc-mails" style="width:20px;height:20px;margin:2px 0 0;flex:none"> <span>Send me resume tips by email (unsubscribe in one click)</span>'"""
COMMON_ACC = [
    ('var LANG = "fr";', 'var LANG = "en";'),
    ('say("Redirection vers Google...");', 'say("Redirecting to Google...");'),
    ('say("Connexion Google impossible. Essayez avec votre e-mail.", true);', 'say("Google sign-in failed. Try with your email.", true);'),
    ('say("Saisissez une adresse email valide.", true);', 'say("Enter a valid email address.", true);'),
    ('say("Envoi en cours...");', 'say("Sending...");'),
    ('say(r.error ? "Envoi impossible. Réessayez dans un instant." : "Un lien de connexion vient de vous être envoyé. Ouvrez-le sur cet appareil.", !!r.error);', 'say(r.error ? "Could not send. Try again in a moment." : "We just sent you a sign-in link. Open it on this device.", !!r.error);'),
    (OPTIN_FR, OPTIN_EN),
    ('body: JSON.stringify({ action: "optin", optin: true, source: "site" })', 'body: JSON.stringify({ action: "optin", optin: true, source: "site_en", lang: "en" })'),
]
ACCOUNT = [
    ("/* Compte gratuit requis pour télécharger le PDF : connexion Google ou lien par email, CV enregistrés en ligne (Supabase). Sans compte, tout reste dans ce navigateur. */", "/* English (US) copy, made by tools/en/build.py from assets/account.js. Do not edit by hand. */"),
    ('var CK = "cvlibre.cvid";', 'var CK = "cvlibre.en.cvid";'),
    ('toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" })', 'toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })'),
    ('btn.textContent = user ? "Mon compte" : "Se connecter";', 'btn.textContent = user ? "My account" : "Sign in";'),
    ('say("Votre Pass 1 an a été retrouvé grâce à votre adresse e-mail.");', 'say("");'),
    ('say("Impossible de charger vos CV pour le moment.", true);', 'say("Could not load your resumes right now.", true);'),
    ('p.textContent = "Aucun CV enregistré pour l\'instant.";', 'p.textContent = "No saved resumes yet.";'),
    ('(c.id === curId ? " - en cours" : "")', '(c.id === curId ? " - open" : "")'),
    ('o.textContent = "Ouvrir";', 'o.textContent = "Open";'),
    ('d.textContent = "Supprimer";\n        d.onclick = function () { if (d.dataset.arm !== "1") { d.dataset.arm = "1"; d.textContent = "Confirmer"; setTimeout(function () { d.dataset.arm = ""; d.textContent = "Supprimer"; }, 4000); return; } del(c.id); };',
     'd.textContent = "Delete";\n        d.onclick = function () { if (d.dataset.arm !== "1") { d.dataset.arm = "1"; d.textContent = "Confirm"; setTimeout(function () { d.dataset.arm = ""; d.textContent = "Delete"; }, 4000); return; } del(c.id); };'),
    ('say("Ce CV est introuvable.", true);', 'say("This resume was not found.", true);'),
    ('say("CV ouvert.");', 'say("Resume opened.");'),
    ('say("Suppression impossible. Réessayez.", true);', 'say("Could not delete. Try again.", true);'),
    ('say("CV supprimé.");', 'say("Resume deleted.");'),
    ('say(m === 10 ? "Votre compte garde jusqu\'à 10 CV en ligne. Supprimez-en un dans Mon espace pour en garder un nouveau." : "Vous avez atteint la limite de " + m + " CV. Supprimez-en un.", true);', 'say("Your account keeps up to 10 resumes. Delete one to save a new one.", true);'),
    ('var title = typed || ((data.name || "").trim() ? "CV " + data.name.trim() : "Mon CV");', 'var title = typed || ((data.name || "").trim() ? "Resume " + data.name.trim() : "My resume");'),
    ('say(/cv_limit/.test(r.error.message) ? "Vous avez atteint la limite de CV. Supprimez-en un." : "Enregistrement impossible. Réessayez.", true);', 'say(/cv_limit/.test(r.error.message) ? "You reached the resume limit. Delete one." : "Could not save. Try again.", true);'),
    ('say("CV enregistré.");', 'say("Resume saved.");'),
    ('delAcc.textContent = "Confirmer : supprimer mon compte et tous mes CV"; setTimeout(function () { delAcc.dataset.arm = ""; delAcc.textContent = "Supprimer mon compte"; }, 5000); return; }', 'delAcc.textContent = "Confirm: delete my account and all my resumes"; setTimeout(function () { delAcc.dataset.arm = ""; delAcc.textContent = "Delete my account"; }, 5000); return; }'),
    ('say("Suppression impossible. Écrivez-nous à contact@cvlibre.com.", true);', 'say("Could not delete. Email us at contact@cvlibre.com.", true);'),
    ('say("Votre compte et vos CV ont été supprimés.");', 'say("Your account and resumes have been deleted.");'),
    ('delAcc.dataset.arm = ""; delAcc.textContent = "Supprimer mon compte";\n  });', 'delAcc.dataset.arm = ""; delAcc.textContent = "Delete my account";\n  });'),
] + COMMON_ACC
AUTH = [
    ("/* Connexion partagée (lettre de motivation, Mon espace) : lien par e-mail via Supabase. */", "/* English (US) copy, made by tools/en/build.py from assets/auth.js. Do not edit by hand. */"),
] + COMMON_ACC
SPACE = [
    ('    t.textContent = !P.paid() ? "Offre gratuite : 1 CV gardé en ligne, PDF avec bandeau. Le Pass 1 an (4,99 € TTC) retire le bandeau et ouvre les lettres IA et 20 CV." :\n      P.plan() === "pro" ? "Offre Pro active : CV de plusieurs personnes, 30 PDF et 60 utilisations IA par jour, jusqu\'à 200 CV et 200 lettres." :\n      "Pass 1 an actif jusqu\'au " + new Date(P.until()).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) + " : PDF sans bandeau, lettres IA, jusqu\'à 20 CV et 30 lettres.";', ''),
    ("/* Mon espace : liste des CV et des lettres enregistrés. */", "/* English (US) copy, made by tools/en/build.py from assets/space.js. Do not edit by hand. */"),
    ('$("#sp-who").textContent = "Cette page n\'a pas pu se charger. Rechargez-la.";', '$("#sp-who").textContent = "This page could not load. Please reload it.";'),
    ('toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" })', 'toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })'),
    ('s.textContent = "Modifié le " + fmt(r.updated_at);', 's.textContent = "Edited " + fmt(r.updated_at);'),
    ('del.textContent = "Supprimer";\n    del.addEventListener("click", function () {\n      if (del.dataset.arm !== "1") { del.dataset.arm = "1"; del.textContent = "Confirmer"; setTimeout(function () { del.dataset.arm = ""; del.textContent = "Supprimer"; }, 4000); return; }',
     'del.textContent = "Delete";\n    del.addEventListener("click", function () {\n      if (del.dataset.arm !== "1") { del.dataset.arm = "1"; del.textContent = "Confirm"; setTimeout(function () { del.dataset.arm = ""; del.textContent = "Delete"; }, 4000); return; }'),
    ('else del.textContent = "Échec"; });', 'else del.textContent = "Failed"; });'),
    ('lab.appendChild(document.createTextNode(" Visible des recruteurs (CVthèque)"));', 'lab.appendChild(document.createTextNode(""));'),
    ('p.textContent = table === "cvs" ? "Aucun CV enregistré pour l\'instant." : "Aucune lettre enregistrée pour l\'instant.";', 'p.textContent = table === "cvs" ? "No saved resumes yet." : "No saved letters yet.";'),
    ('p.textContent = "Chargement impossible pour le moment.";', 'p.textContent = "Could not load right now.";'),
    ('function offer() {\n    var P = window.CVPASS, t = $("#sp-offer-txt"); if (!P || !t) return;', 'function offer() {\n    return;'),
    ('a.textContent = x.holder_p ? "Pass de " + x.holder_p + " " + x.holder_n : "Pass " + (i + 1) + " (nom à définir)";', 'a.textContent = "Pass " + (i + 1);'),
    ('s.textContent = (ok ? "Valable jusqu\'au " : "Expiré le ") + fmt(x.until);', 's.textContent = (ok ? "Valid until " : "Expired ") + fmt(x.until);'),
    ('b.textContent = "Définir le nom";', 'b.textContent = "Set name";'),
    ('m.hidden = false; m.textContent = "Paiement reçu. Activation de votre pass en cours...";', 'm.hidden = false; m.textContent = "";'),
    ('m.textContent = "Votre pass est activé. Merci !";', 'm.textContent = "";'),
    ('else m.textContent = "Le paiement est bien reçu, l\'activation prend plus de temps que prévu. Rechargez cette page dans une minute, ou écrivez-nous : contact@cvlibre.com.";', 'else m.textContent = "";'),
    ('sdel.dataset.arm = "1"; sdel.textContent = "Confirmer : supprimer mon compte et tous mes CV";\n      setTimeout(function () { sdel.dataset.arm = ""; sdel.textContent = "Supprimer mon compte"; }, 5000); return;',
     'sdel.dataset.arm = "1"; sdel.textContent = "Confirm: delete my account and all my resumes";\n      setTimeout(function () { sdel.dataset.arm = ""; sdel.textContent = "Delete my account"; }, 5000); return;'),
    ('sdel.disabled = false; sdel.dataset.arm = ""; sdel.textContent = "Supprimer mon compte"; smsg.hidden = false;', 'sdel.disabled = false; sdel.dataset.arm = ""; sdel.textContent = "Delete my account"; smsg.hidden = false;'),
    ('smsg.textContent = "Suppression impossible. Écrivez-nous à contact@cvlibre.com."; return; }', 'smsg.textContent = "Could not delete. Email us at contact@cvlibre.com."; return; }'),
    ('try { localStorage.removeItem("cvlibre.cvid"); } catch (e) {}', 'try { localStorage.removeItem("cvlibre.en.cvid"); } catch (e) {}'),
    ('smsg.textContent = "Votre compte et vos données ont été supprimés."; A.signOut();', 'smsg.textContent = "Your account and your data have been deleted."; A.signOut();'),
    ('$("#sp-who").textContent = "Vous n\'êtes pas connecté."; A.open(); return; }', '$("#sp-who").textContent = "You are not signed in."; A.open(); return; }'),
    ('$("#sp-who").textContent = "Connecté : " + (user.email || "");', '$("#sp-who").textContent = "Signed in: " + (user.email || "");'),
    ('fill($("#sp-cvs"), "cvs", "/creer-un-cv/?cv=", "CV");', 'fill($("#sp-cvs"), "cvs", "/en/resume-builder/?cv=", "Resume");'),
    ('fill($("#sp-letters"), "letters", "/lettre-de-motivation/?l=", "Lettre");', 'fill($("#sp-letters"), "letters", "/en/cover-letter/?l=", "Letter");'),
    ('/* CVthèque : mise en pause le 13 nov 2026 (Jeremy), case cachée. Remettre CVT à true pour la réactiver. */', ''),
    ('/* Liste des pass du compte : un pass par personne, un pass par personne. */', ''),
    ('/* Retour de Stripe : le pass est créé quelques secondes après le paiement. */', ''),
]

# 18 déc 2026 : le lien de connexion anglais part de cvlibre-mails (e-mail en anglais, même design que les autres e-mails CVLibre)
FN_LIEN = 'fetch("https://zltqrnflowxkycrjmhbx.supabase.co/functions/v1/cvlibre-mails", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "lien", lang: "en", email: m, redirect: %s }) }).then(function (x) { return x.json().then(function (j) { return { error: j.ok ? null : j }; }); }, function () { return { error: "net" }; })'
ACCOUNT.append(('sb.auth.signInWithOtp({ email: m, options: { data: { lang: LANG }, emailRedirectTo: location.origin + location.pathname } })', FN_LIEN % 'location.origin + location.pathname'))
AUTH.append(('sb.auth.signInWithOtp({ email: m, options: { data: { lang: LANG }, emailRedirectTo: location.origin + location.pathname + location.search.replace(/[?&]connexion=1/, "") } })', FN_LIEN % 'location.origin + location.pathname + location.search.replace(/[?&]connexion=1/, "")'))
