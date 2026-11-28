"""28 nov 2026 (Jeremy) : plus de bannières AdSense ajoutées à la main (haut de page, in-article, multiplex,
responsive, in-feed). On garde seulement le script AdSense (annonces automatiques). Lancé en dernier par build_all.sh,
après les anciens scripts ads_*.py qui posent encore ces blocs : il les retire de toutes les pages. Idempotent."""
import os, re, glob
ROOT = os.path.join(os.path.dirname(__file__), "..", "..")
UNIT = r'(?:<style>\.ad-top\{[^<]*</style>)?<ins class="adsbygoogle[^"]*"[^>]*></ins>\s*<script>\(adsbygoogle = window\.adsbygoogle \|\| \[\]\)\.push\(\{\}\);</script>'
WRAP = re.compile(r'[ \t]*<div class="[^"]*\bad-in\b[^"]*">\s*' + UNIT + r'\s*</div>\n?')
SEUL = re.compile(UNIT)
n = 0
for f in glob.glob(os.path.join(ROOT, "**", "*.html"), recursive=True):
    s = open(f, encoding="utf-8").read()
    if "adsbygoogle" not in s or "<ins" not in s: continue
    t = SEUL.sub("", WRAP.sub("", s))
    if t != s: open(f, "w", encoding="utf-8").write(t); n += 1
print("bannières manuelles retirées :", n, "pages")
