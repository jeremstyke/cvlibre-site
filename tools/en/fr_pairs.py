"""Pages anglaises (exemples et guides) qui ont un équivalent français sur le blog, pour les balises hreflang (18 déc 2026).
Ajouter une ligne quand une nouvelle page anglaise a un vrai équivalent français, puis relancer :
python3 tools/en/examples.py && python3 tools/en/guides.py && python3 tools/en/fr_pairs.py"""
import os, re
PAIRS = {
    "/en/resume-examples/cashier/": "/blog/cv-caissier/",
    "/en/resume-examples/server/": "/blog/cv-serveur/",
    "/en/resume-examples/retail-sales-associate/": "/blog/cv-vendeur/",
    "/en/resume-examples/warehouse-associate/": "/blog/cv-preparateur-commandes/",
    "/en/resume-examples/cna/": "/blog/cv-aide-soignant/",
    "/en/resume-examples/registered-nurse/": "/blog/cv-infirmier/",
    "/en/resume-examples/receptionist/": "/blog/cv-agent-d-accueil/",
    "/en/resume-examples/administrative-assistant/": "/blog/cv-assistant-administratif/",
    "/en/resume-examples/cook/": "/blog/cv-cuisinier/",
    "/en/resume-examples/delivery-driver/": "/blog/cv-chauffeur-livreur/",
    "/en/resume-examples/security-guard/": "/blog/cv-agent-de-securite/",
    "/en/resume-examples/janitor/": "/blog/cv-agent-entretien/",
    "/en/resume-tips/how-to-write-a-resume/": "/blog/comment-faire-un-cv/",
    "/en/resume-tips/resume-summary-examples/": "/blog/accroche-cv/",
    "/en/resume-tips/skills-for-resume/": "/blog/competences-cv/",
    "/en/resume-tips/how-to-write-a-cover-letter/": "/blog/lettre-de-motivation/",
    "/en/resume-tips/resume-with-no-experience/": "/blog/cv-sans-experience/",
    "/en/resume-tips/ats-friendly-resume/": "/blog/cv-logiciel-recrutement-ats/",
    "/en/resume-tips/how-long-should-a-resume-be/": "/blog/cv-une-page-ou-deux/",
    "/en/resume-tips/employment-gap-on-resume/": "/blog/trou-dans-le-cv/",
}
def fr_of(path): return PAIRS.get(path, "")

if __name__ == "__main__":
    # côté français : balises réciproques juste après la balise canonical
    R = os.path.join(os.path.dirname(__file__), "..", "..")
    for en, fr in PAIRS.items():
        f = os.path.join(R, fr.strip("/"), "index.html")
        if not os.path.isfile(f): print("absent", fr); continue
        s = open(f, encoding="utf-8").read()
        s = re.sub(r'<link rel="alternate" hreflang="[^"]+" href="[^"]+">\n', "", s)
        m = re.search(r'<link rel="canonical"[^>]*>\n?', s)
        tags = ('<link rel="alternate" hreflang="fr" href="https://cvlibre.com%s">\n<link rel="alternate" hreflang="en" href="https://cvlibre.com%s">\n'
                '<link rel="alternate" hreflang="x-default" href="https://cvlibre.com%s">\n') % (fr, en, fr)
        if not m.group(0).endswith("\n"): tags = "\n" + tags
        s = s[:m.end()] + tags + s[m.end():]
        open(f, "w", encoding="utf-8").write(s)
    print("hreflang fr ok", len(PAIRS))
