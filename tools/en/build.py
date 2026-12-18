# Version anglaise (US) de CVLibre, cvlibre.com/en/ (18 déc 2026, Jeremy).
# Les scripts anglais sont fabriqués à partir des scripts français : on relance ce fichier
# après chaque changement de builder.js, render.js ou letter.js pour garder les deux versions pareilles.
#   python3 tools/en/build.py
# Le script s'arrête s'il reste du français dans un fichier anglais (liste affichée).
import re, sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)

COMMON = [
    ("cvlibre.v1", "cvlibre.en.v1"),
]

RENDER = [
    ("/* Génère le HTML de la feuille de CV à partir de l'état. Partagé par l'accueil et le créateur. */", "/* English (US) copy, made by tools/en/build.py from assets/render.js. Do not edit by hand. */"),
    ('sec("Profil"', 'sec("Summary"'),
    ('sec("Expérience professionnelle"', 'sec("Work experience"'),
    ('sec("Formation"', 'sec("Education"'),
    ('sec("Compétences"', 'sec("Skills"'),
    ('sec("Langues"', 'sec("Languages"'),
    ('sec("Centres d\'intérêt"', 'sec("Interests"'),
    ('"Votre nom"', '"Your name"'),
    ('name: "Camille Martin", title: "Chargée de communication digitale"', 'name: "Jordan Taylor", title: "Digital Marketing Specialist"'),
    ('email: "camille.martin@exemple.fr", phone: "06 12 34 56 78", city: "Lyon (69)", link: "linkedin.com/in/camille-martin"',
     'email: "jordan.taylor@example.com", phone: "(555) 012-3456", city: "Denver, CO", link: "linkedin.com/in/jordan-taylor"'),
    ("summary: \"Chargée de communication avec 5 ans d'expérience en agence et en entreprise. J'aide les marques à se faire connaître grâce à des contenus clairs et des campagnes mesurées. Je cherche un poste de responsable communication.\"",
     'summary: "Marketing specialist with 5 years of agency and in-house experience. I help brands grow with clear content and measurable campaigns. Looking for a marketing manager role."'),
    ("{ role: \"Chargée de communication digitale\", company: \"Atelier Rhône\", city: \"Lyon\", from: \"Sept. 2022\", to: \"Aujourd'hui\", desc: \"- Animation de 4 réseaux sociaux (+38 % d'abonnés en un an)\\n- Rédaction de la newsletter mensuelle (6 200 inscrits)\\n- Pilotage d'un budget publicitaire de 12 000 € par an\" }",
     '{ role: "Digital Marketing Specialist", company: "Northfield Studio", city: "Denver, CO", from: "Sep 2022", to: "Present", desc: "- Grew 4 social media accounts (+38% followers in one year)\\n- Wrote the monthly newsletter (6,200 subscribers)\\n- Managed a $12,000 yearly ad budget" }'),
    ('{ role: "Assistante communication", company: "Agence Lumière", city: "Villeurbanne", from: "Sept. 2020", to: "Août 2022", desc: "- Création de contenus pour 12 clients\\n- Suivi des statistiques et rapports mensuels" }',
     '{ role: "Marketing Assistant", company: "Brightline Agency", city: "Boulder, CO", from: "Sep 2020", to: "Aug 2022", desc: "- Created content for 12 clients\\n- Tracked analytics and wrote monthly reports" }'),
    ('{ degree: "Master Communication et médias numériques", school: "Université Lyon 2", from: "2018", to: "2020", desc: "" }',
     '{ degree: "M.A. in Digital Media", school: "State University", from: "2018", to: "2020", desc: "" }'),
    ('{ degree: "Licence Information-Communication", school: "Université Lyon 2", from: "2015", to: "2018", desc: "" }',
     '{ degree: "B.A. in Communications", school: "State University", from: "2014", to: "2018", desc: "" }'),
    ('skills: "Stratégie de contenu, Réseaux sociaux, Rédaction web, Canva, Google Analytics, Mailchimp"', 'skills: "Content strategy, Social media, Copywriting, Canva, Google Analytics, Mailchimp"'),
    ('[{ name: "Français", level: "Langue maternelle" }, { name: "Anglais", level: "Courant (C1)" }, { name: "Espagnol", level: "Intermédiaire" }]',
     '[{ name: "English", level: "Native" }, { name: "Spanish", level: "Fluent" }]'),
    ('hobbies: "Photographie, randonnée, bénévolat dans une association de quartier"', 'hobbies: "Photography, hiking, volunteering at a local food bank"'),
    ("// Texte libre : les lignes qui commencent par \"-\" ou \"•\" deviennent une liste à puces.", "// Free text: lines starting with \"-\" or \"•\" become a bullet list."),
]

BUILDER = [
    ("/* Créateur de CV : état, formulaire, aperçu en direct, impression PDF. Tout reste dans le navigateur. */", "/* English (US) copy, made by tools/en/build.py from assets/builder.js. Do not edit by hand. */"),
    ('[["#1f4fd8", "Bleu"], ["#1e3a8a", "Marine"], ["#155e75", "Pétrole"], ["#4338ca", "Indigo"], ["#6d28d9", "Violet"], ["#0f766e", "Vert"], ["#047857", "Émeraude"], ["#14532d", "Sapin"], ["#a16207", "Or"], ["#b45309", "Ambre"], ["#c2410c", "Brique"], ["#be185d", "Framboise"], ["#9d174d", "Prune"], ["#7f1d1d", "Bordeaux"], ["#374151", "Ardoise"], ["#111827", "Noir"]]',
     '[["#1f4fd8", "Blue"], ["#1e3a8a", "Navy"], ["#155e75", "Petrol"], ["#4338ca", "Indigo"], ["#6d28d9", "Purple"], ["#0f766e", "Teal"], ["#047857", "Emerald"], ["#14532d", "Forest"], ["#a16207", "Gold"], ["#b45309", "Amber"], ["#c2410c", "Brick"], ["#be185d", "Raspberry"], ["#9d174d", "Plum"], ["#7f1d1d", "Burgundy"], ["#374151", "Slate"], ["#111827", "Black"]]'),
    ('label: "Expérience"', 'label: "Job"'),
    ('["role", "Poste", "text", "full", "Ex. Vendeur, Serveuse, Comptable"], ["company", "Entreprise", "text", "half", "Ex. Carrefour"], ["city", "Ville", "text", "half", "Ex. Lyon"]',
     '["role", "Job title", "text", "full", "E.g. Sales Associate, Server, Accountant"], ["company", "Employer", "text", "half", "E.g. Target"], ["city", "City", "text", "half", "E.g. Austin, TX"]'),
    ('["from", "Début", "text", "half", "Ex. Sept. 2022"], ["to", "Fin", "text", "half", "Ex. Aujourd\'hui"]', '["from", "Start", "text", "half", "E.g. Sep 2022"], ["to", "End", "text", "half", "E.g. Present"]'),
    ('["desc", "Missions (facultatif)", "area", "full", "Une mission par ligne, par exemple : Accueil et conseil des clients"]', '["desc", "Duties and achievements (optional)", "area", "full", "One per line, for example: Helped customers find the right products"]'),
    ('label: "Formation"', 'label: "Education"'),
    ('["degree", "Diplôme ou formation", "text", "full", "Ex. Bac pro commerce, BTS, Licence"], ["school", "École ou université", "text", "full", "Ex. Lycée Jean Moulin, Lyon"]',
     '["degree", "Degree or training", "text", "full", "E.g. High school diploma, Associate degree, B.S."], ["school", "School or university", "text", "full", "E.g. Lincoln High School, Austin, TX"]'),
    ('["from", "Début", "text", "half", "Ex. 2021"], ["to", "Fin", "text", "half", "Ex. 2023"], ["desc", "Détails (facultatif)", "area", "full"]', '["from", "Start", "text", "half", "E.g. 2021"], ["to", "End", "text", "half", "E.g. 2023"], ["desc", "Details (optional)", "area", "full"]'),
    ('label: "Langue"', 'label: "Language"'),
    ('["name", "Langue", "text", "half", "Ex. Anglais"], ["level", "Niveau", "text", "half", "Ex. Courant, Scolaire"]', '["name", "Language", "text", "half", "E.g. Spanish"], ["level", "Level", "text", "half", "E.g. Fluent, Basic"]'),
    ('fb.textContent = on ? "Personnaliser" : "Personnaliser"', 'fb.textContent = "Customize"'),
    ('[["classique", "Classique"], ["moderne", "Moderne"], ["sobre", "Sobre"], ["chrono", "Chronologie"]', '[["classique", "Classic"], ["moderne", "Modern"], ["sobre", "Simple"], ["chrono", "Timeline"]'),
    ('["elegant", "Élégant"]', '["elegant", "Elegant"]'), ('["geometrie", "Géométrie"]', '["geometrie", "Geometric"]'), ('["nuit", "Nuit"]', '["nuit", "Night"]'),
    ('["bandeau", "Bandeau"]', '["bandeau", "Banner"]'), ('["aurore", "Aurore"]', '["aurore", "Dawn"]'), ('["affiche", "Affiche"]', '["affiche", "Poster"]'),
    ('["sombre", "Sombre"]', '["sombre", "Dark"]'), ('["diagonale", "Diagonale"]', '["diagonale", "Diagonal"]'),
    ('aria-label="CV créé gratuitement avec CVLibre"', 'aria-label="Resume made for free with CVLibre"'),
    ('["", "Plus de modèles"])[1] : "Plus de modèles"', '["", "More templates"])[1] : "More templates"'),
    ('["", "Moderne"])[1]', '["", "Modern"])[1]'),
    ('"Votre CV fait " + pages + " pages. Pour la plupart des candidatures, une page suffit : raccourcissez les descriptions ou gardez les expériences les plus récentes."',
     '"Your resume is " + pages + " pages long. For most US jobs, one page is best: shorten the descriptions or keep your most recent jobs."'),
    ('"Nom verrouillé par votre pass (" + h.name + "). Pour le CV d\'une autre personne, ajoutez un deuxième pass dans Mon espace."', '"Name locked by your pass (" + h.name + ")."'),
    ('[["↑", "Monter", -1], ["↓", "Descendre", 1], ["×", "Supprimer", 0]]', '[["↑", "Move up", -1], ["↓", "Move down", 1], ["×", "Delete", 0]]'),
    ('a[1] + " : " + cfg.label.toLowerCase()', 'a[1] + ": " + cfg.label.toLowerCase()'),
    ('"Reformuler avec l\'IA"', '"Improve with AI"'),
    ('"Création du PDF..."', '"Creating PDF..."'),
    ('document.title = n ? "CV " + n : "CV";', 'document.title = n ? "Resume " + n : "Resume";'),
    ('doc.save((n ? "CV " + n : "CV") + ".pdf");', 'doc.save((n ? "Resume " + n : "Resume") + ".pdf");'),
    ('ao.href = "/offres-emploi/"', 'ao.href = "/en/jobs/"'),
    ('qs.set("ville", S.city.trim())', 'qs.set("where", S.city.trim())'),
    ('"Vous avez déjà importé 5 CV aujourd\'hui. Revenez demain, ou remplissez les cases à la main."', '"You have already imported 5 resumes today. Come back tomorrow, or fill in the fields by hand."'),
    ('"Le service est très demandé en ce moment. Réessayez un peu plus tard."', '"The service is very busy right now. Please try again a little later."'),
    ('"Choisissez d\'abord votre ancien CV (PDF ou photo)."', '"First choose your old resume (PDF or photo)."'),
    ('"Connexion impossible. Vérifiez votre connexion et réessayez."', '"Could not connect. Check your connection and try again."'),
    ('"Vous avez adapté votre CV 30 fois aujourd\'hui. Revenez demain pour en adapter d\'autres."', '"You have tailored your resume 30 times today. Come back tomorrow to tailor more."'),
    ('"Patientez quelques secondes avant de relancer l\'adaptation."', '"Wait a few seconds before tailoring again."'),
    ('" Il vous reste " + n + " utilisation" + (n > 1 ? "s" : "") + " aujourd\'hui."', '" " + n + " use" + (n > 1 ? "s" : "") + " left today."'),
    ('"Ce PDF dépasse 4 Mo. Réduisez-le ou collez son texte ci-dessus."', '"This PDF is over 4 MB. Please use a smaller file."'),
    ('"Fichier illisible."', '"Could not read the file."'),
    ('"Format non pris en charge. Utilisez un PDF ou une photo (JPEG, PNG)."', '"Unsupported format. Use a PDF or a photo (JPEG, PNG)."'),
    ('"Image illisible."', '"Could not read the image."'),
    ('"Lecture du CV..."', '"Reading your resume..."'),
    ('"Cela prend 5 à 15 secondes."', '"This takes 5 to 15 seconds."'),
    ('"Pré-remplir mon CV"', '"Fill in my resume"'),
    ('"L\'IA n\'a pas réussi cette fois. Réessayez, cette utilisation n\'est pas décomptée."', '"The AI did not manage this time. Try again, this use is not counted."'),
    ('"C\'est rempli. Relisez tout et corrigez : la lecture automatique peut se tromper."', '"Done. Read everything and fix it: automatic reading can make mistakes."'),
    ('"Votre CV d\'avant est de retour."', '"Your previous resume is back."'),
    ('"Collez le texte complet de l\'offre (au moins quelques lignes)."', '"Paste the full job posting (at least a few lines)."'),
    ('"Remplissez d\'abord votre CV (ou utilisez « Remplir avec l\'IA » plus haut), puis adaptez-le."', '"First fill in your resume (or import your old one above), then tailor it."'),
    ('"L\'IA analyse l\'offre..."', '"The AI is reading the job posting..."'),
    ('"Cela prend 5 à 20 secondes."', '"This takes 5 to 20 seconds."'),
    ('"Adapter mon CV"', '"Tailor my resume"'),
    ('"Voici les propositions. Cochez ce que vous gardez, puis appliquez."', '"Here are the suggestions. Check what you want to keep, then apply."'),
    ('lab: "Poste visé"', 'lab: "Job title"'), ('lab: "Profil"', 'lab: "Summary"'), ('lab: "Compétences"', 'lab: "Skills"'),
    ('lab: "Missions : " + (cur.role || "expérience " + (i + 1))', 'lab: "Duties: " + (cur.role || "job " + (i + 1))'),
    ("'<p class=\"tl-score\">Correspondance avec l\\'offre avant adaptation : <strong>'", "'<p class=\"tl-score\">Match with the job posting before tailoring: <strong>'"),
    ("' %</strong> <span class=\"hint\">(indication, pas une garantie)</span></p>'", "'%</strong> <span class=\"hint\">(a rough guide, not a guarantee)</span></p>'"),
    ("'<span class=\"tl-old\">Avant : '", "'<span class=\"tl-old\">Before: '"),
    ('id="tl-apply">Appliquer la sélection</button>', 'id="tl-apply">Apply selected changes</button>'),
    ("'<p class=\"hint\">Votre CV correspond déjà bien à l\\'offre : rien à changer dans le texte.</p>'", "'<p class=\"hint\">Your resume already matches the posting well: nothing to change in the text.</p>'"),
    ("'<p class=\"tl-h\">Mots-clés de l\\'offre absents de votre CV</p><p class=\"tl-kw\">'", "'<p class=\"tl-h\">Keywords from the posting missing from your resume</p><p class=\"tl-kw\">'"),
    ("'</p><p class=\"hint\">Ajoutez-les seulement s\\'ils sont vrais pour vous : un recruteur vérifiera en entretien.</p>'", "'</p><p class=\"hint\">Only add them if they are true for you: a recruiter will check in the interview.</p>'"),
    ("'<p class=\"tl-h\">Conseils</p><ul class=\"tl-tips\">'", "'<p class=\"tl-h\">Tips</p><ul class=\"tl-tips\">'"),
    ('"Cochez au moins une proposition."', '"Check at least one suggestion."'),
    ('done + " modification" + (done > 1 ? "s appliquées" : " appliquée") + ". Relisez votre CV : l\'IA peut se tromper."', 'done + " change" + (done > 1 ? "s" : "") + " applied. Read your resume again: the AI can make mistakes."'),
    ('"Écrivez d\'abord quelques mots"', '"Write a few words first"'),
    ('"Reformulation..."', '"Improving..."'),
    ('"Échec, réessayez"', '"Failed, try again"'),
    ('"Reformulé" + (typeof j.left === "number" ? " (reste " + j.left + " utilisation" + (j.left > 1 ? "s" : "") + ")" : "")', '"Improved" + (typeof j.left === "number" ? " (" + j.left + " use" + (j.left > 1 ? "s" : "") + " left)" : "")'),
    ('"Confirmer l\'effacement"', '"Confirm: clear everything"'),
    ('"Repartir de zéro"', '"Start over"'),
    ('"Ce fichier est trop volumineux pour être un CV CVLibre."', '"This file is too large to be a CVLibre resume."'),
    ('"Ce fichier n\'est pas un CV exporté depuis CVLibre."', '"This file is not a resume exported from CVLibre."'),
    # format Letter américain (8,5 x 11 pouces = 215,9 x 279,4 mm) au lieu de l'A4
    ('pg = 297 * 96 / 25.4', 'pg = 279.4 * 96 / 25.4'),
    ('sheet.style.minHeight = (pages * 297 - 0.4) + "mm"', 'sheet.style.minHeight = (pages * 279.4 - 0.4) + "mm"'),
    ('box.style.cssText = "position:fixed;left:-10000px;top:0;width:210mm;background:#fff;z-index:-1";', 'box.style.cssText = "position:fixed;left:-10000px;top:0;width:215.9mm;background:#fff;z-index:-1";'),
    ('pageH = W * 297 / 210;', 'pageH = W * 279.4 / 215.9;'),
    ('new J({ unit: "mm", format: "a4", compress: true }), k = 210 / W', 'new J({ unit: "mm", format: "letter", compress: true }), k = 215.9 / W'),
    ('doc.addImage(c.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, 210, 297, undefined, "FAST");', 'doc.addImage(c.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, 215.9, 279.4, undefined, "FAST");'),
    # 18 déc 2026 : encart appli iPhone après le téléchargement (absent de la page anglaise, textes traduits pour la vérification)
    ('"Vous avez un iPhone ?"', '"Do you have an iPhone?"'),
    ('"Scannez ce code avec l\'appareil photo pour installer l\'appli CVLibre : votre CV toujours sur vous, gratuit et sans inscription."', '"Scan this code with your camera to get the CVLibre app: your resume always with you, free and with no sign-up."'),
    # aux États-Unis, CV sur une colonne par défaut (mieux lu par les logiciels de recrutement)
    ('function EMPTY() { return { tpl: "moderne"', 'function EMPTY() { return { tpl: "classique"'),
    # l'IA répond en anglais américain (srv/ai.tsx : lang "en" + cc "US")
    ('payload.dev = DV; } catch (e) {}', 'payload.dev = DV; } catch (e) {}\n    payload.lang = "en"; payload.cc = "US";'),
]

CONSENT = [
    ("'<p>CVLibre est gratuit grâce à la publicité (Google AdSense). Acceptez-vous les cookies publicitaires pour des annonces personnalisées ? Si vous refusez, vous verrez des annonces non personnalisées. <a href=\"/confidentialite/\">En savoir plus</a></p>'",
     "'<p>CVLibre is free thanks to ads (Google AdSense). Do you accept advertising cookies for personalized ads? If you decline, you will see non-personalized ads. <a href=\"/en/privacy/\">Learn more</a></p>'"),
    ('data-v="no">Tout refuser</button><button type="button" data-v="yes">Tout accepter</button>', 'data-v="no">Decline all</button><button type="button" data-v="yes">Accept all</button>'),
]

LETTER = []  # rempli plus bas si letter.js est traduit

def apply(src, pairs, name):
    for a, b in COMMON:
        src = src.replace(a, b)
    for a, b in pairs:
        if a not in src:
            sys.exit("introuvable dans %s : %s" % (name, a[:90]))
        src = src.replace(a, b)
    return src

FR = re.compile(r"[éèêàçùûôîÉÈÀ]|\b(Vous|vous|votre|Votre|les|des|une|aujourd'hui|Réessayez|CV d)\b")
def leftovers(src):
    out = []
    for i, line in enumerate(src.split("\n"), 1):
        code = re.sub(r"/\*.*?\*/", "", line)
        code = re.sub(r"(^|\s)//.*$", "", code)
        for m in re.finditer(r'"((?:[^"\\\n]|\\.)*)"|\'((?:[^\'\\\n]|\\.)*)\'', code):
            s = m.group(1) if m.group(1) is not None else m.group(2)
            if FR.search(s) and not re.search(r"Source Serif|Source Sans|\\u00C0", s):
                out.append("%d: %s" % (i, s[:120]))
    return out

def build(src_path, dst_path, pairs):
    src = open(src_path, encoding="utf-8").read()
    out = apply(src, pairs, src_path)
    left = leftovers(out)
    if left:
        print("Reste du français dans", dst_path); print("\n".join(left)); sys.exit(1)
    os.makedirs(os.path.dirname(dst_path), exist_ok=True)
    open(dst_path, "w", encoding="utf-8").write(out)
    print("ok", dst_path)

build("assets/render.js", "assets/en/render.js", RENDER)
build("assets/builder.js", "assets/en/builder.js", BUILDER)
build("assets/consent.js", "assets/en/consent.js", CONSENT)
if os.path.exists("tools/en/letter_pairs.py"):
    sys.path.insert(0, "tools/en"); from letter_pairs import LETTER
    build("assets/letter.js", "assets/en/letter.js", LETTER)

if os.path.exists("tools/en/offres_pairs.py"):
    from offres_pairs import OFFRES
    build("assets/offres.js", "assets/en/offres.js", OFFRES)

if os.path.exists("tools/en/cand_pairs.py"):
    from cand_pairs import CAND
    build("assets/candidatures.js", "assets/en/candidatures.js", CAND)

if os.path.exists("tools/en/nl_pairs.py"):
    from nl_pairs import NL
    build("assets/nl.js", "assets/en/nl.js", NL)

if os.path.exists("tools/en/acc_pairs.py"):
    from acc_pairs import ACCOUNT, AUTH, SPACE
    build("assets/account.js", "assets/en/account.js", ACCOUNT)
    build("assets/auth.js", "assets/en/auth.js", AUTH)
    build("assets/space.js", "assets/en/space.js", SPACE)
