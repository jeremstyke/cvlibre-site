# Exemples de CV en anglais (cvlibre.com/en/resume-examples/) : procédure de publication

Décision de Jeremy du 18 déc 2026 : 2 exemples par jour, un au passage de 9h31 et un à 14h31, du lundi au samedi.

1. `git pull`. Prends le premier « - [ ] » de tools/en/metiers-en.md.
2. Ajoute un objet à la fin de la liste `EXAMPLES` de tools/en/examples_data.py, sur le modèle des exemples existants (cashier, cna...) :
   - `slug` (anglais, minuscules, tirets), `job`, `title`, `desc` (une phrase, 160 caractères environ) ;
   - `sample` : un CV fictif crédible (nom inventé, adresse e-mail en example.com, téléphone en (555) 01x-xxxx, ville et État américains, entreprises inventées, jamais de vraie marque), au format américain (Sep 2022, Present) ;
   - `body` : article en anglais américain, en HTML simple (h2, p, ul, li, div class="ex" et "ex ba" avec tag bad / tag good), 800 mots minimum, avec les mêmes rubriques que les autres (what employers look for, summary examples, duties with results, skills, certifications or education, beginners, more bullet points, how to format, cover letter opening, mistakes, FAQ).
   - Faits vérifiés le jour même sur des sources officielles (bls.gov, osha.gov, sites des États, ecfr.gov). Aucun salaire ni chiffre sans source officielle vérifiée. Aucune statistique inventée.
3. Aucun tiret long ni demi-cadratin. Vouvoiement inutile (anglais), ton simple et concret.
4. `python3 tools/en/build.py && python3 tools/en/pages.py && python3 tools/en/examples.py` (le script ajoute la page au sitemap et à la liste /en/resume-examples/).
5. Ajoute le métier à la liste « Resume examples by job » de tools/en/tpl/home.html si elle a moins de 12 liens, puis relance pages.py.
6. Coche la ligne de tools/en/metiers-en.md avec la date, commit, push, vérifie le 200 (Supabase txvrlvcxfnylnrpdrxtt, extensions.http_get), IndexNow (host cvlibre.com, clé 4bb608c76fc94e1fc06e70aa81302ec0).
