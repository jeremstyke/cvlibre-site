# 30 nov 2026 (Jeremy) : CVLibre fusionne avec PDF Démarches. Le créateur de CV et la lettre de motivation sont sur pdfdemarches.fr ;
# les versions étrangères sont abandonnées. Chaque page de cvlibre.com renvoie vers la page équivalente de pdfdemarches.fr
# (redirection immédiate + canonical, ce que Google traite comme un déménagement). On garde /stats/ (page privée de Jeremy) et ses fichiers.
import os, re, html
B = "https://pdfdemarches.fr"
M = {"": "/creer-un-cv/", "creer-un-cv": "/creer-un-cv/", "lettre-de-motivation": "/lettre-de-motivation/", "mail-de-candidature": "/lettre-de-motivation/",
     "relance-apres-entretien": "/lettre-de-motivation/", "lettre-de-demission": "/modeles/lettre-de-demission/", "rupture-conventionnelle": "/calculateurs/indemnite-rupture-conventionnelle/",
     "courriers": "/modeles/", "mon-espace": "/compte/", "confidentialite": "/confidentialite/", "mentions-legales": "/mentions-legales/", "cgv": "/conditions-de-vente/", "pdf": "/"}
GARDE = ("stats/", "pdf-demarches-france/", "assets/", "srv/", "tools/", "content/", ".git")
n = 0
for dp, dn, fn in os.walk("."):
    rel = os.path.relpath(dp, ".").replace("\\", "/")
    rel = "" if rel == "." else rel + "/"
    if rel.startswith(GARDE): continue
    for f in fn:
        if not f.endswith(".html"): continue
        p = rel + f
        top = rel.split("/")[0]
        if f == "404.html": cible = "/creer-un-cv/"
        elif rel.startswith("pdf/"): cible = "/"
        else: cible = M.get(top if rel else "", "/creer-un-cv/")
        u = B + cible
        s = ('<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>CVLibre devient PDF Démarches</title>'
             f'<link rel="canonical" href="{u}"><meta http-equiv="refresh" content="0;url={u}">'
             f'<script>location.replace("{u}"+location.search+location.hash)</script></head>'
             f'<body><p>CVLibre fait maintenant partie de PDF Démarches : <a href="{u}">{html.escape(u)}</a></p></body></html>\n')
        open(p, "w", encoding="utf-8").write(s); n += 1
for f in ["sitemap.xml"]:
    if os.path.exists(f): os.remove(f)
open("robots.txt", "w").write("User-agent: *\nAllow: /\n")
print(n, "pages redirigées")
