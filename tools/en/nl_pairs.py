# Traduction de assets/nl.js vers assets/en/nl.js (newsletter anglaise, lang "en"). Utilisé par tools/en/build.py.
NL = [
    ("""/* 17 déc 2026 (Jeremy) : la lettre de CVLibre (conseils et offres d'emploi, 1 e-mail par semaine au plus).
   Inscription sans compte, confirmée par un e-mail (double opt-in). Proposée après le téléchargement du PDF et en fin d'article. */""", "/* English (US) copy, made by tools/en/build.py from assets/nl.js. Do not edit by hand. */"),
    ('var K = "cvlibre.nl";', 'var K = "cvlibre.en.nl";'),
    ("""'</b><p>Des conseils pour votre CV et vos candidatures, et des offres d\\'emploi pour votre métier. Deux e-mails par mois au plus, gratuit.</p>'""",
     """'</b><p>Tips for your resume and job search, and job openings for your field. At most two emails a month, free.</p>'"""),
    ('placeholder="votre@email.fr" aria-label="Votre e-mail"', 'placeholder="you@email.com" aria-label="Your email"'),
    ("""placeholder="Votre métier (facultatif)" aria-label="Votre métier"><button type="submit">Je m\\'inscris</button></form>'""", """placeholder="Your job (optional)" aria-label="Your job"><button type="submit">Sign me up</button></form>'"""),
    ("""<small>Désinscription en un clic dans chaque e-mail. Voir notre <a href="/confidentialite/">politique de confidentialité</a>.</small>'""", """<small>Unsubscribe in one click from any email. See our <a href="/en/privacy/">privacy policy</a>.</small>'"""),
    ('m.textContent = "Cette adresse ne semble pas valide."; f.e.focus(); return; }', 'm.textContent = "This email address does not look valid."; f.e.focus(); return; }'),
    ('b.disabled = true; b.textContent = "Envoi...";', 'b.disabled = true; b.textContent = "Sending...";'),
    ('metier: f.m.value.trim(), source: src })', 'metier: f.m.value.trim(), source: src, lang: "en" })'),
    ('m.textContent = j.deja ? "Vous êtes déjà inscrit, merci !" : "Presque fini : cliquez sur le lien que nous venons de vous envoyer par e-mail (pensez aux spams).";', 'm.textContent = j.deja ? "You are already signed up, thank you!" : "Almost done: click the link we just emailed you (check your spam folder).";'),
    ('else { b.disabled = false; b.textContent = "Je m\'inscris"; m.className = "m e"; m.textContent = j.raison === "email" ? "Cette adresse ne semble pas valide." : "Ça n\'a pas marché, réessayez plus tard."; }', 'else { b.disabled = false; b.textContent = "Sign me up"; m.className = "m e"; m.textContent = j.raison === "email" ? "This email address does not look valid." : "That did not work, please try again later."; }'),
    ('.catch(function () { b.disabled = false; b.textContent = "Je m\'inscris"; m.hidden = false; m.className = "m e"; m.textContent = "Pas de connexion, réessayez."; });', '.catch(function () { b.disabled = false; b.textContent = "Sign me up"; m.hidden = false; m.className = "m e"; m.textContent = "No connection, please try again."; });'),
    ('var c = carte("pdf", "📬 Bravo pour votre CV ! Voulez-vous de l\'aide pour la suite ?");', 'var c = carte("pdf", "📬 Great job on your resume! Want help with what comes next?");'),
    ('x.setAttribute("aria-label", "Fermer");', 'x.setAttribute("aria-label", "Close");'),
    ("if (!/^\\/blog\\/[^/]+\\/$/.test(location.pathname)", "if (!/^\\/en\\/(resume-examples|resume-tips)\\/[^/]+\\/$/.test(location.pathname)"),
    ('var c = carte("blog", "📬 Recevez nos conseils pour décrocher un emploi");', 'var c = carte("blog", "📬 Get our tips to land a job");'),
    ('// 1) Après le téléchargement du PDF : une fenêtre en bas de l\'écran, une seule fois (sauf si déjà inscrit ou refusé il y a moins de 30 jours).', '// 1) After the PDF download: a box at the bottom of the screen, once.'),
    ("// 2) En fin d'article du blog.", "// 2) At the end of resume example articles."),
]
