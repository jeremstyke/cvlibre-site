# Traduction de assets/letter.js vers assets/en/letter.js (lettre de motivation américaine). Utilisé par tools/en/build.py.
COMPOSE_FR_START = "  function sent(t) {"
LETTER = [
    ('var w = box.clientWidth || 360, k = Math.min(1, w / 794);', 'var w = box.clientWidth || 360, k = Math.min(1, w / 816);'),
    ('Math.max(sheet.offsetHeight, 1123)', 'Math.max(sheet.offsetHeight, 1056)'),
    ("/* Lettre de motivation : modèle à remplir (sans IA depuis le 11 déc 2026), aperçu A4, PDF, enregistrement dans le compte. */", "/* English (US) copy, made by tools/en/build.py from assets/letter.js. Do not edit by hand. */"),
    ('KEY = "cvlibre.letter", IDK = "cvlibre.letterid"', 'KEY = "cvlibre.en.letter", IDK = "cvlibre.en.letterid"'),
    ('setTimeout(function () { var m = $("#lt-msg"); if (m) m.textContent = "L\'offre « " + S.job + " » est déjà remplie. Décrivez votre expérience et ce qui vous attire dans l\'entreprise, puis cliquez sur Préparer ma lettre."',
     'setTimeout(function () { var m = $("#lt-msg"); if (m) m.textContent = "The job \\"" + S.job + "\\" is already filled in. Describe your experience and what draws you to the company, then click Write my letter."'),
    ('toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })', 'toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" })'),
    ('((S.city || "").trim() ? "Fait à " + S.city.trim() + ", le " : "Le ") + today()', '((S.city || "").trim() ? S.city.trim() + ", " : "") + today()'),
    ('node("strong", "", "Objet : ")', 'node("strong", "", "Re: ")'),
    ('pass: "Le service IA est momentanément indisponible. Réessayez dans un instant."', 'pass: "The AI service is unavailable for a moment. Try again shortly."'),
    ('limit: "Vous avez utilisé vos 10 utilisations gratuites de l\'IA pour aujourd\'hui. Revenez demain."', 'limit: "You have used your 10 free AI uses for today. Come back tomorrow."'),
    ('busy: "Le service est très demandé. Réessayez dans quelques minutes."', 'busy: "The service is very busy. Try again in a few minutes."'),
    ('net: "Connexion impossible. Vérifiez votre connexion et réessayez."', 'net: "Could not connect. Check your connection and try again."'),
    ('parse: "L\'IA n\'a pas réussi cette fois. Réessayez, cette utilisation n\'est pas décomptée."', 'parse: "The AI did not manage this time. Try again, this use is not counted."'),
    ('api: "L\'IA n\'a pas réussi cette fois. Réessayez, cette utilisation n\'est pas décomptée."', 'api: "The AI did not manage this time. Try again, this use is not counted."'),
    ('function de(x) { return (/^[aeiouyhéèêàâîôû]/i.test(x) ? "d\'" : "de ") + x; }', 'function de(x) { return x; }'),
    # modèle de lettre américain
    ('''    var job = o.job.trim(), co = (o.company || "").trim(), chez = co ? de(co) : "de votre entreprise";
    var au = co ? "au sein " + chez : "au sein de votre entreprise";
    var tone = o.tone || "classique", P = [];
    var open = { classique: "Votre offre pour le poste " + de(job) + " " + au + " a retenu toute mon attention. Je vous adresse ma candidature.",
      dynamique: "C'est avec enthousiasme que je vous propose ma candidature au poste " + de(job) + " " + au + ".",
      sobre: "Je vous adresse ma candidature au poste " + de(job) + " " + au + "." }[tone] || "";
    P.push("Madame, Monsieur,");''',
     '''    var job = o.job.trim(), co = (o.company || "").trim(), at = co ? " at " + co : "";
    var tone = o.tone || "classique", P = [];
    var open = { classique: "I am writing to apply for the " + job + " position" + at + ". Your posting caught my attention and I would welcome the chance to join your team.",
      dynamique: "I am excited to apply for the " + job + " position" + at + ".",
      sobre: "I am applying for the " + job + " position" + at + "." }[tone] || "";
    P.push(co ? "Dear " + co + " Hiring Team," : "Dear Hiring Manager,");'''),
    ('''    var end = (o.dispo || "").trim() ? "Je suis disponible " + o.dispo.trim().replace(/[.]$/, "") + ". " : "";
    end += { classique: "Je me tiens à votre disposition pour vous présenter ma motivation lors d'un entretien.",
      dynamique: "J'aimerais beaucoup échanger avec vous lors d'un entretien pour vous montrer ce que je peux apporter à votre équipe.",
      sobre: "Je reste à votre disposition pour un entretien." }[tone] || "";
    P.push(end);
    P.push("Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.");''',
     '''    var end = (o.dispo || "").trim() ? "I am available " + o.dispo.trim().replace(/[.]$/, "") + ". " : "";
    end += { classique: "Thank you for your time and consideration. I would welcome the opportunity to discuss how I can contribute to your team.",
      dynamique: "I would love to talk with you about what I can bring to your team. Thank you for your time!",
      sobre: "Thank you for your consideration. I look forward to hearing from you." }[tone] || "";
    P.push(end);
    P.push("Sincerely,");'''),
    ('msg.textContent = "Indiquez d\'abord le poste visé."', 'msg.textContent = "First enter the job title."'),
    ('gen.textContent = "Remplacer mon texte actuel ?"; msg.textContent = "Cliquez encore pour remplacer le texte de la lettre par une nouvelle version."; setTimeout(function () { gen.dataset.arm = ""; gen.textContent = "Préparer ma lettre"; }, 5000)',
     'gen.textContent = "Replace my current text?"; msg.textContent = "Click again to replace the letter text with a new version."; setTimeout(function () { gen.dataset.arm = ""; gen.textContent = "Write my letter"; }, 5000)'),
    ('gen.dataset.arm = ""; gen.textContent = "Préparer ma lettre";', 'gen.dataset.arm = ""; gen.textContent = "Write my letter";'),
    ('S.subject = "Candidature au poste " + de(job);', 'S.subject = "Application for the " + job + " position";'),
    ('msg.textContent = "Votre lettre est prête. Relisez-la et modifiez-la dans « Texte de la lettre » pour qu\'elle vous ressemble."', 'msg.textContent = "Your letter is ready. Read it and edit it in \\"Letter text\\" so it sounds like you."'),
    ('rwM.textContent = "Écrivez d\'abord votre lettre (quelques phrases au moins), puis cliquez sur Reformuler."', 'rwM.textContent = "First write your letter (at least a few sentences), then click Improve with AI."'),
    ('rw.disabled = true; rw.textContent = "Reformulation..."; rwM.textContent = "Cela prend quelques secondes.";', 'rw.disabled = true; rw.textContent = "Improving..."; rwM.textContent = "This takes a few seconds.";'),
    ('JSON.stringify({ text: t.slice(0, 6000), field: "lettre" })', 'JSON.stringify({ text: t.slice(0, 6000), field: "lettre", lang: "en", cc: "US" })'),
    ('rw.disabled = false; rw.textContent = "Reformuler avec l\'IA";', 'rw.disabled = false; rw.textContent = "Improve with AI";'),
    ('rwM.textContent = j.error === "limit" ? "Vous avez utilisé vos 5 reformulations du jour. Revenez demain." : j.error === "net" ? "Connexion impossible. Vérifiez votre connexion et réessayez." : "La reformulation n\'a pas marché cette fois. Réessayez dans un instant.";',
     'rwM.textContent = j.error === "limit" ? "You have used your 5 rewrites for today. Come back tomorrow." : j.error === "net" ? "Could not connect. Check your connection and try again." : "The rewrite did not work this time. Try again in a moment.";'),
    ('rwM.textContent = "C\'est reformulé. Relisez et gardez ce qui vous ressemble." + (typeof j.left === "number" ? " Il vous reste " + j.left + " utilisation" + (j.left > 1 ? "s" : "") + " aujourd\'hui." : "");',
     'rwM.textContent = "Done. Read it and keep what sounds like you." + (typeof j.left === "number" ? " " + j.left + " use" + (j.left > 1 ? "s" : "") + " left today." : "");'),
    ('rwM.textContent = "Votre texte d\'avant est de retour."', 'rwM.textContent = "Your previous text is back."'),
    ('needPass("L\'enregistrement des lettres est réservé au Pass 1 an.")', 'needPass("")'),
    ('say("Connectez-vous pour enregistrer.")', 'say("Sign in to save.")'),
    ('("Lettre " + ((S.company || S.job || "").trim() || "sans nom"))', '("Letter " + ((S.company || S.job || "").trim() || "untitled"))'),
    ('say(mx === 10 ? "Votre compte garde jusqu\'à 10 lettres en ligne. Supprimez-en une dans Mon espace pour en garder une nouvelle." : "Vous avez atteint la limite de " + mx + " lettres. Supprimez-en une dans Mon espace.")', 'say("You have reached the letter limit.")'),
    ('say(/letter_limit/.test(r.error.message) ? "Vous avez atteint la limite de lettres. Supprimez-en une dans Mon espace." : "Enregistrement impossible. Réessayez.")', 'say("Could not save. Try again.")'),
    ('say("Lettre enregistrée dans Mon espace.")', 'say("Letter saved.")'),
    ('say("Nouvelle lettre.")', 'say("New letter.")'),
    ('b.textContent = "Nouvelle lettre"; return true; } b.dataset.arm = "1"; b.textContent = "Confirmer : tout effacer"; setTimeout(function () { b.dataset.arm = ""; b.textContent = "Nouvelle lettre"; }, 4000)',
     'b.textContent = "New letter"; return true; } b.dataset.arm = "1"; b.textContent = "Confirm: clear everything"; setTimeout(function () { b.dataset.arm = ""; b.textContent = "New letter"; }, 4000)'),
    ('needPass("Le téléchargement des lettres est réservé au Pass 1 an.")', 'needPass("")'),
    ('say("Cliquez d\'abord sur « Préparer ma lettre », ou écrivez votre lettre.")', 'say("First click \\"Write my letter\\", or write your letter.")'),
    ('document.title = "Lettre de motivation" + ((S.name || "").trim() ? " " + S.name.trim() : "");', 'document.title = "Cover letter" + ((S.name || "").trim() ? " " + S.name.trim() : "");'),
    ('say("Cette lettre est introuvable.")', 'say("This letter was not found.")'),
    ('say("Lettre ouverte.")', 'say("Letter opened.")'),
    ('/* 17 déc 2026 : arrivée depuis le CV (?cv=1) ou lettre vide : nom, coordonnées, ville et poste repris du CV */', '/* coming from the resume (?cv=1) or empty letter: name, contact, city and job from the resume */'),
    ('doc.save("Lettre de motivation" + (n ? " " + n : "") + ".pdf");', 'doc.save("Cover letter" + (n ? " " + n : "") + ".pdf");'),
    ('btn.textContent = "Création du PDF...";', 'btn.textContent = "Creating PDF...";'),
]
