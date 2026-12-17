# Pages anglaises de cvlibre.com/en/ (18 déc 2026, Jeremy).
# Chaque page est un modèle dans tools/en/tpl/*.html. Première ligne : chemin|titre|description|page française équivalente
# Repères remplacés : {{HEAD}} {{HEADER}} {{FOOTER}} {{FMT}} {{TAIL}} {{V}}
#   python3 tools/en/build.py && python3 tools/en/pages.py && python3 tools/en/examples.py
import os, re, glob, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)
V = "20261218b"

src = open("creer-un-cv/index.html", encoding="utf-8").read()
LOGO = src[src.index('<a class="logo"'):src.index("<span>CVLibre<small>")]
FMT = src[src.index('<div class="fmt-list">'):src.index('<div class="fmt-row"><span>Taille</span>')]
for a, b in [("Selon le modèle", "Template default"), ("(arrondie)", "(rounded)"), ("(serif élégant)", "(elegant serif)"),
             ("<span>Nom</span>", "<span>Name</span>"), ("<span>Intitulé du poste</span>", "<span>Job title</span>"),
             ("<span>Titres de rubriques</span>", "<span>Section headings</span>"), ("<span>Postes et diplômes</span>", "<span>Jobs and degrees</span>"),
             ("<span>Texte</span>", "<span>Body text</span>")]:
    FMT = FMT.replace(a, b)
TAIL = src[src.index("<style>.panel,.panel .fld"):src.index('<script src="/assets/app-ios.js')]
for a, b in [('content:"Aperçu"', 'content:"Preview"'), ('content:"‹ Aperçu"', 'content:"‹ Preview"'),
             ("\"Ranger l'aperçu sur le côté\"", '"Tuck the preview to the side"'),
             ('e.textContent="✓ "+n+" CV créé"+(n>1?"s":"")+" aujourd\'hui sur CVLibre"', 'e.textContent="✓ "+n+" resume"+(n>1?"s":"")+" created today on CVLibre"'),
             ('"cvlibre.pvTucked"', '"cvlibre.en.pvTucked"')]:
    if a not in TAIL: sys.exit("TAIL: introuvable " + a)
    TAIL = TAIL.replace(a, b)

HEADER = f'''<div class="dm-site"><header class="top"><div class="wrap">
{LOGO}<span>CVLibre<small>Free resume and cover letter</small></span></a>
<nav class="main" aria-label="Menu"><a href="/en/resume-builder/">Resume builder</a><a href="/en/resume-examples/">Examples</a><a href="/en/cover-letter/">Cover letter</a><a href="/en/jobs/">Jobs</a><a href="/en/application-tracker/">Tracker</a></nav>
</div></header></div>'''

FOOTER = '''<div class="dm-site"><footer class="foot"><div class="wrap">
<nav class="pied-portes" aria-label="Sections"><a href="/en/resume-builder/">Resume builder</a><a href="/en/resume-examples/">Resume examples</a><a href="/en/cover-letter/">Cover letter</a><a href="/en/jobs/">Jobs</a><a href="/en/application-tracker/">Application tracker</a></nav>
<nav class="pied-site" aria-label="About"><a href="mailto:contact@cvlibre.com" rel="noopener">Contact</a><a href="/en/privacy/">Privacy</a><a href="/en/terms/">Terms</a><a href="#" onclick="if(window.cvlCookies)cvlCookies();return false">Cookies</a><a href="/" hreflang="fr" lang="fr">Français</a></nav>
<p class="disclaimer">CVLibre is free and paid for by ads. Your resume is made on your device.</p>
</div></footer></div>
<script src="/assets/stats.js?v=20261218" defer></script>'''

def head(path, title, desc, fr):
    alt = f'\n<link rel="alternate" hreflang="en" href="https://cvlibre.com{path}">\n<link rel="alternate" hreflang="fr" href="https://cvlibre.com{fr}">\n<link rel="alternate" hreflang="x-default" href="https://cvlibre.com{fr}">' if fr else ""
    return f'''<!doctype html>
<html lang="en-US">
<head>
<meta charset="utf-8"><script>(window.adsbygoogle=window.adsbygoogle||[]).pauseAdRequests=1</script><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8638687738606649" crossorigin="anonymous"></script><script src="/assets/en/consent.js?v={V}" defer></script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="https://cvlibre.com{path}">{alt}
<meta name="robots" content="index, follow">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="https://cvlibre.com{path}">
<meta property="og:image" content="https://cvlibre.com/assets/og-us.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f3f5f8">
<link rel="stylesheet" href="/assets/style.css?v=20261217p">
<link rel="icon" href="/assets/favicon.ico" sizes="32x32"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/source-sans-3-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/dm-site.css?v=1">'''

FRWORD = re.compile(r">[^<>]*[éèàçù][^<>]*<")
for t in sorted(glob.glob("tools/en/tpl/*.html")):
    first, body = open(t, encoding="utf-8").read().split("\n", 1)
    pp = first.split("|"); path, fr, desc, title = pp[0], pp[-1], pp[-2], "|".join(pp[1:-2])
    out = body.replace("{{HEAD}}", head(path, title, desc, fr)).replace("{{HEADER}}", HEADER).replace("{{FOOTER}}", FOOTER) \
              .replace("{{FMT}}", FMT).replace("{{TAIL}}", TAIL).replace("{{V}}", V)
    bad = [m for m in FRWORD.findall(re.sub(r"<script.*?</script>|<style.*?</style>", "", out, flags=re.S)) if "Français" not in m]
    if bad: sys.exit(t + " : texte français : " + " | ".join(bad[:5]))
    dst = path.strip("/") + "/index.html"
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    open(dst, "w", encoding="utf-8").write(out)
    print("ok", dst)
