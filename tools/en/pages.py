# Pages anglaises de cvlibre.com/en/ (18 déc 2026, Jeremy).
# Chaque page est un modèle dans tools/en/tpl/*.html. Première ligne : chemin|titre|description|page française équivalente
# Repères remplacés : {{HEAD}} {{HEADER}} {{FOOTER}} {{FMT}} {{TAIL}} {{V}}
#   python3 tools/en/build.py && python3 tools/en/pages.py && python3 tools/en/examples.py
import os, re, glob, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)
V = "20261218y"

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
<nav class="main" aria-label="Menu"><a href="/en/resume-builder/">Resume builder</a><a href="/en/cover-letter/">Cover letter</a><a href="/en/resume-examples/">Resume examples</a></nav><a class="hd-cpt" id="nav-acc" href="/en/my-account/" rel="nofollow" aria-label="My account"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>My account</span></a>
</div></header></div>'''

FOOTER = '''<div class="dm-site"><footer class="foot"><div class="wrap">
<nav class="pied-portes" aria-label="Sections"><a href="/en/resume-builder/">Resume builder</a><a href="/en/resume-examples/">Resume examples</a><a href="/en/cover-letter/">Cover letter</a><a href="/en/jobs/">Jobs</a><a href="/en/application-tracker/">Application tracker</a></nav>
<nav class="pied-site" aria-label="About"><a href="mailto:contact@cvlibre.com" rel="noopener">Contact</a><a href="/en/privacy/">Privacy</a><a href="/en/terms/">Terms</a><a href="#" onclick="if(window.cvlCookies)cvlCookies();return false">Cookies</a><a href="/" hreflang="fr" lang="fr">Français</a></nav>
<p class="disclaimer">CVLibre is free and paid for by ads. Your resume is made on your device.</p>
</div></footer></div>
<script src="/assets/stats.js?v=20261218b" defer></script>'''

ACC_OUT = '''<div id="acc-out">
    <p class="acc-brand" aria-hidden="true"><span class="b1">CV</span><span class="b2">libre</span></p>
    <h2 id="acc-title">Create my free account</h2>
    <ul class="acc-perks" id="acc-intro">
      <li>Keep your documents and find them on all your devices</li>
      <li>Free, no password: we email you a 6-digit code</li>
      <li>Already signed up? Sign in the same way</li>
    </ul>
    <div id="acc-step1">
      <button type="button" class="btn btn-ghost acc-big" id="acc-google">Continue with Google</button>
      <button type="button" class="btn acc-big" id="acc-mail-open">Continue with my email</button>
    </div>
    <div id="acc-step2" hidden>
      <label for="acc-email" class="acc-lab">Email address</label>
      <input type="email" id="acc-email" autocomplete="email" inputmode="email" placeholder="you@example.com">
      <button type="button" class="btn acc-big" id="acc-mail-go">Email me a code</button>
      <button type="button" class="link-btn" id="acc-back">Back</button>
    </div>
    <div id="acc-step3" hidden>
      <label for="acc-code" class="acc-lab">6-digit code</label>
      <input type="text" id="acc-code" autocomplete="one-time-code" inputmode="numeric" maxlength="6" placeholder="123456" style="font-size:22px;letter-spacing:6px;text-align:center">
      <button type="button" class="btn acc-big" id="acc-code-go">Sign in</button>
      <button type="button" class="link-btn" id="acc-code-back">Use another email</button>
    </div>
    <p class="acc-legal">By continuing, you accept the <a href="/en/terms/">terms of use</a> and the <a href="/en/privacy/">privacy policy</a>.</p>'''
ACC_DLG = '''<dialog class="pass-dlg" id="acc-dlg" aria-labelledby="acc-title">
  <button type="button" class="dlg-x" id="acc-close" aria-label="Close">&times;</button>
  ''' + ACC_OUT + '''
    <p class="pass-note" id="acc-note" role="status"></p>
  </div>
</dialog>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"></script>
<script src="/assets/en/code.js?v=''' + V + '''"></script>
<script src="/assets/en/auth.js?v=''' + V + '''"></script>'''

# 18 déc 2026 : comme en français, en-tête clair (logo à ailes) sur toutes les pages sauf le créateur de CV et la lettre
NAVJS = """<script>/* en-tete : Sign in / My account selon la session */(function(){var a=document.getElementById("nav-acc"),o=document.getElementById("nav-out");function on(){try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&/^sb-zltqrnflowxkycrjmhbx-auth-token/.test(k))return true}}catch(e){}return false}function show(x){if(a){a.textContent=x?"My account":"Sign in";a.setAttribute("href","/en/my-account/")}if(o)o.hidden=!x}window.CVNAV={show:show};show(on());if(o)o.addEventListener("click",function(e){e.preventDefault();var A=window.CVAUTH;if(A)A.signOut().then(function(){show(false)});else{try{for(var i=localStorage.length-1;i>=0;i--){var k=localStorage.key(i);if(k&&/^sb-zltqrnflowxkycrjmhbx-auth-token/.test(k))localStorage.removeItem(k)}}catch(x){}show(false)}})})();</script>"""
def light_header(cur=""):
    items = [("/en/cover-letter/", "Cover letter"), ("/en/jobs/", "Jobs"), ("/en/application-tracker/", "Application tracker"), ("/en/resume-examples/", "Resume examples"), ("/en/resume-tips/", "Tips")]
    nav = "".join('\n      <a href="%s"%s>%s</a>' % (h, ' aria-current="page"' if h == cur else "", l) for h, l in items)
    return """<header class="top">
  <div class="wrap top-in">
    <a class="brand" href="/en/" aria-label="CVLibre, home"><img class="b0" src="/assets/logo-mark.png" width="75" height="32" alt="Logo CVLibre"><span class="b1">CV</span><span class="b2">Libre</span></a>
    <nav class="nav" aria-label="Main navigation">%s
      <a class="btn btn-ghost btn-sm" id="nav-acc" href="/en/my-account/" rel="nofollow">Sign in</a>
      <a class="btn btn-ghost btn-sm" id="nav-out" href="#" hidden>Sign out</a>
      <a class="btn btn-sm" href="/en/resume-builder/">Build my resume</a>
    </nav>
  </div>
</header>""" % nav
LIGHT_FOOTER = """<footer class="foot">
  <div class="wrap foot-in">
    <p class="foot-brand"><strong>CVLibre</strong> is 100% free, paid for by ads.</p>
    <nav aria-label="Site">
      <a class="foot-lm" href="/en/cover-letter/">Cover letter</a>
      <a href="/en/application-tracker/">Application tracker</a>
      <a href="/en/jobs/">Jobs</a>
      <a href="/en/resume-examples/">Resume examples</a>
      <a href="/en/resume-tips/">Resume tips</a>
      <a href="/en/resume-template-word/">Word resume templates</a>
      <a href="/en/thank-you-email-after-interview/">Thank-you email</a>
      <a href="/en/privacy/">Privacy</a>
      <a href="/en/terms/">Terms</a>
      <a href="mailto:contact@cvlibre.com">Contact</a>
      <a href="/" hreflang="fr" lang="fr">Français</a>
    </nav>
    <div class="foot-social"><a href="https://www.trustpilot.com/review/cvlibre.com" rel="noopener" target="_blank"><span class="tp" aria-hidden="true">★</span>Review us on Trustpilot</a></div>
  </div>
</footer>
<script src="/assets/stats.js?v=20261218b" defer></script>
""" + NAVJS
DARK = ("/en/resume-builder/", "/en/cover-letter/")
MOBNAV = '<style>@media (max-width:760px){.nav a[href="/en/cover-letter/"]:not(.btn){display:inline;font-size:.9rem;white-space:nowrap}}@media (max-width:360px){.nav a[href="/en/cover-letter/"]:not(.btn){display:none}}</style>'

def head(path, title, desc, fr):
    MN = '' if path in DARK else MOBNAV
    DMCSS = '<link rel="stylesheet" href="/assets/dm-site.css?v=1">\n<style>#cty,.mode-sw,.ai-budget{display:none!important}.dm-site #nav-acc{font-size:0!important;width:40px;height:40px;padding:0!important;background:center/22px no-repeat url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\'%3E%3Ccircle cx=\'12\' cy=\'8\' r=\'4\' fill=\'none\' stroke=\'white\' stroke-width=\'2\'/%3E%3Cpath d=\'M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\' fill=\'none\' stroke=\'white\' stroke-width=\'2\' stroke-linecap=\'round\'/%3E%3C/svg%3E")}.dm-site #nav-acc svg,.dm-site #nav-acc span{display:none}</style>' if path in DARK else ''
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
<link rel="stylesheet" href="/assets/style.css?v=20261218b">
<link rel="icon" href="/assets/favicon.ico" sizes="32x32"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/source-sans-3-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
{DMCSS}{MN}'''

FRWORD = re.compile(r">[^<>]*[éèàçù][^<>]*<")
for t in sorted(glob.glob("tools/en/tpl/*.html")):
    first, body = open(t, encoding="utf-8").read().split("\n", 1)
    pp = first.split("|"); path, fr, desc, title = pp[0], pp[-1], pp[-2], "|".join(pp[1:-2])
    dark = path in DARK
    out = body.replace("{{HEAD}}", head(path, title, desc, fr)).replace("{{HEADER}}", HEADER if dark else light_header(path)).replace("{{FOOTER}}", (FOOTER + NAVJS) if dark else LIGHT_FOOTER) \
              .replace("{{FMT}}", FMT).replace("{{ACC_DLG}}", ACC_DLG).replace("{{ACC_OUT}}", ACC_OUT).replace("{{TAIL}}", TAIL).replace("{{V}}", V)
    bad = [m for m in FRWORD.findall(re.sub(r"<script.*?</script>|<style.*?</style>", "", out, flags=re.S)) if "Français" not in m]
    if bad: sys.exit(t + " : texte français : " + " | ".join(bad[:5]))
    dst = path.strip("/") + "/index.html"
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    open(dst, "w", encoding="utf-8").write(out)
    print("ok", dst)
