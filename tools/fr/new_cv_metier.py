"""Crée un article blog/cv-<métier>/ à partir de blog/cv-serveur/index.html (11 déc 2026).
Usage : python3 tools/fr/new_cv_metier.py article.json  (liste d'objets slug, title, h1, desc, date, date_txt, body)."""
import json, re, sys, os, html, unicodedata
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
T = open(os.path.join(ROOT, "blog/cv-serveur/index.html"), encoding="utf-8").read()
def slugify(t):
    t = unicodedata.normalize("NFD", html.unescape(re.sub("<[^>]+>", "", t))).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")
for a in json.load(open(sys.argv[1], encoding="utf-8")):
    s = T; url = f"https://cvlibre.com/blog/{a['slug']}/"
    E = lambda x: html.escape(x, quote=True)
    s = s.replace("CV serveur / serveuse : exemple et conseils | CVLibre", a["title"] + " | CVLibre")
    s = s.replace("CV serveur / serveuse&nbsp;: exemple et conseils", a["h1"].replace(" : ", "&nbsp;: "))
    s = s.replace("CV serveur / serveuse : exemple et conseils", a["h1"])
    s = s.replace("Faire un CV de serveur ou de serveuse : exemple de profil, missions à citer, compétences et erreurs à éviter, pour décrocher un poste en restauration.", a["desc"])
    s = s.replace("Faire un CV de serveur ou de serveuse&nbsp;: exemple de profil, missions à citer, compétences et erreurs à éviter, pour décrocher un poste en restauration.", a["desc"].replace(" : ", "&nbsp;: "))
    s = s.replace("https://cvlibre.com/blog/cv-serveur/", url)
    s = s.replace('"datePublished":"2026-11-11","dateModified":"2026-11-11"', f'"datePublished":"{a["date"]}","dateModified":"{a["date"]}"')
    s = s.replace("Mis à jour le 11 novembre 2026", "Mis à jour le " + a["date_txt"])
    body = a["body"]
    hs = []
    def h2(m):
        t = m.group(1); i = slugify(t); hs.append((i, t)); return f'<h2 id="{i}">{t}</h2>'
    body = re.sub(r"<h2>(.*?)</h2>", h2, body)
    words = len(re.sub("<[^>]+>", " ", body).split())
    s = re.sub(r'<p class="meta">\d+ min de lecture', f'<p class="meta">{max(3, round(words / 200))} min de lecture', s, count=1)
    ol = "<ol>" + "".join(f'<li><a href="#{i}">{t}</a></li>' for i, t in hs) + "</ol>"
    s = re.sub(r'(<details class="toc-m"><summary>Sommaire</summary>)<ol>.*?</ol>', lambda m: m.group(1) + ol, s, count=1, flags=re.S)
    s = re.sub(r'(<p class="toc-h">Dans cet article</p>)<ol>.*?</ol>', lambda m: m.group(1) + ol, s, count=1, flags=re.S)
    p = s.index('<article class="prose">') + len('<article class="prose">'); q = s.index("</article>")
    s = s[:p] + "\n" + body.strip() + "\n    " + s[q:]
    assert "serveur" not in s[s.index("<main"):s.index('<section class="wrap rel"')].lower() or "serveur" in body.lower(), a["slug"]
    assert "—" not in s and "–" not in s
    d = os.path.join(ROOT, "blog", a["slug"]); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(s)
    sm = os.path.join(ROOT, "sitemap.xml"); x = open(sm, encoding="utf-8").read()
    if url not in x:
        x = x.replace('  <url><loc>https://cvlibre.com/blog/</loc></url>', f'  <url><loc>https://cvlibre.com/blog/</loc></url>\n  <url><loc>{url}</loc><lastmod>{a["date"]}</lastmod></url>', 1)
        open(sm, "w", encoding="utf-8").write(x)
    print("ok", a["slug"], words, "mots")
