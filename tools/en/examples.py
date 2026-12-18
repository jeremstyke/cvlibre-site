# Exemples de CV par métier en anglais : /en/resume-examples/<métier>/ et la page /en/resume-examples/ (18 déc 2026, Jeremy).
#   python3 tools/en/examples.py   (après tools/en/pages.py)
import os, re, sys, json, html, unicodedata
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT); sys.path.insert(0, "tools/en")
import importlib.util
sys.path.insert(0, 'tools/en')
from fr_pairs import fr_of
spec = importlib.util.spec_from_file_location("pages", "tools/en/pages.py")
from examples_data import EXAMPLES

# on récupère l'en-tête, le pied de page et head() de pages.py sans regénérer les pages
src = open("tools/en/pages.py", encoding="utf-8").read()
ns = {"__file__": os.path.abspath("tools/en/pages.py")}
exec(src.split("FRWORD = ")[0], ns)
head, V = ns["head"], ns["V"]
HEADER_F, FOOTER = ns["light_header"], ns["LIGHT_FOOTER"]
ART = json.load(open("tools/en/blog_art.json"))
E = lambda x: html.escape(x, quote=True)

def slugify(t):
    t = unicodedata.normalize("NFD", html.unescape(re.sub("<[^>]+>", "", t))).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")

STYLE = """<style>
.post-cover.exr-frame{background:#fff;aspect-ratio:8.5/11;position:relative}
.exr-frame .sheet{transform-origin:top left;position:absolute;left:0;top:0}
.exr-cta{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 0}
</style>"""

def resume_js(sample, frame_id):
    return """<script src="/assets/en/render.js?v=%s"></script>
<script>(function(){var S=%s;S.tpl="classique";S.accent="#1f4fd8";S.photo="";if(!S.langs||!S.langs.length)S.langs=[{name:"",level:""}];
var f=document.getElementById("%s"),sh=document.createElement("div");sh.className="sheet t-classique";sh.style.setProperty("--acc",S.accent);sh.innerHTML=CVR.render(S);f.appendChild(sh);
function fit(){sh.style.transform="scale("+(f.clientWidth/sh.offsetWidth)+")"}fit();window.addEventListener("resize",fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
var u=document.getElementById("use-ex");if(u)u.addEventListener("click",function(e){e.preventDefault();try{var o=JSON.parse(localStorage.getItem("cvlibre.en.v1")||"null");if(o&&(o.name||"").trim()&&u.dataset.arm!=="1"){u.dataset.arm="1";u.textContent="This replaces your current draft. Click again";return}localStorage.setItem("cvlibre.en.v1",JSON.stringify(S))}catch(x){}try{window.cvlHit&&window.cvlHit("ex_use",%s)}catch(x){}location.href="/en/resume-builder/"})})();</script>""" % (V, json.dumps(sample, ensure_ascii=False), frame_id, json.dumps(frame_id))

def card(b):
    i = EXAMPLES.index(b) % len(ART["covers"])
    w = len(re.sub("<[^>]+>", " ", b["body"]).split())
    return """<a class="card cat-cv" href="/en/resume-examples/%s/">
      <span class="card-cover">%s</span>
      <span class="card-body"><span class="pill">Resume</span><strong class="card-title">%s</strong><span class="card-desc">%s</span><span class="card-meta">%d min read</span></span>
    </a>""" % (b["slug"], ART["covers"][i], E(b["title"]), E(b["desc"]), max(3, round(w / 200)))

pages = []
for a in EXAMPLES:
    path = "/en/resume-examples/%s/" % a["slug"]
    body = a["body"].strip()
    assert "\u2014" not in body and "\u2013" not in body, a["slug"]
    hs = []
    def h2(m):
        t = m.group(1); i = slugify(t); hs.append((i, t)); return '<h2 id="%s">%s</h2>' % (i, t)
    body = re.sub(r"<h2>(.*?)</h2>", h2, body)
    words = len(re.sub("<[^>]+>", " ", body).split())
    toc = "<ol>" + "".join('<li><a href="#%s">%s</a></li>' % h for h in hs) + "</ol>"
    ad = '<div class="ad-in ad-ban"><ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-8638687738606649" data-ad-slot="6295471606" data-ad-format="horizontal" data-full-width-responsive="true"></ins><script>(adsbygoogle = window.adsbygoogle || []).push({});</script></div>'
    parts = body.split("</p>", 2)
    if len(parts) == 3: body = parts[0] + "</p>" + parts[1] + "</p>\n" + ad + parts[2]
    others = [b for b in EXAMPLES if b["slug"] != a["slug"]][:4]
    ld = {"@context": "https://schema.org", "@type": "Article", "headline": a["title"], "description": a["desc"], "inLanguage": "en-US",
          "datePublished": "2026-12-18", "dateModified": "2026-12-18", "mainEntityOfPage": "https://cvlibre.com" + path,
          "publisher": {"@type": "Organization", "name": "CVLibre", "url": "https://cvlibre.com/en/"}}
    out = head(path, a["title"] + " | CVLibre", a["desc"], fr_of(path)) + """
<link rel="stylesheet" href="/assets/blog.css?v=20261217a">
<link rel="stylesheet" href="/assets/cv.css?v=20261218s">
<link rel="stylesheet" href="/assets/en/us-letter.css?v=%s">
%s
<script type="application/ld+json">%s</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
%s
<main id="main" class="blog cat-cv">
  <header class="post-hero">
    <div class="wrap post-hero-in">
      <div class="post-hero-text">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="/en/">Home</a><span aria-hidden="true">/</span><a href="/en/resume-examples/">Resume examples</a></nav>
        <span class="pill">Resume</span>
        <h1>%s</h1>
        <p class="standfirst">%s</p>
        <p class="meta">%d min read<span aria-hidden="true"> · </span>Updated December 18, 2026</p>
        <div class="exr-cta"><a class="btn" id="use-ex" href="/en/resume-builder/">Use this example</a><a class="btn btn-ghost" href="/en/resume-builder/">Start from scratch</a></div>
      </div>
      <div class="post-cover exr-frame" id="exr" role="img" aria-label="%s resume example"></div>
    </div>
  </header>
  <div class="wrap post-grid">
    <aside class="toc" aria-label="Contents">
      <details class="toc-m"><summary>Contents</summary>%s</details>
      <div class="toc-d"><p class="toc-h">In this article</p>%s</div>
    </aside>
    <article class="prose">
%s
<p><a class="btn" href="/en/resume-builder/">Build my resume for free</a></p>
    </article>
  </div>
  <section class="wrap rel" aria-labelledby="rel-h"><h2 id="rel-h">More resume examples</h2><div class="b-grid">%s</div></section>
</main>
%s
%s
<script src="/assets/en/nl.js?v=%s" defer></script>
</body>
</html>
""" % (V, STYLE, json.dumps(ld, ensure_ascii=False), HEADER_F("/en/resume-examples/"), E(a["title"]), E(a["desc"]), max(3, round(words / 200)), E(a["job"]), toc, toc, body,
       "".join(card(b) for b in others[:3]),
       FOOTER, resume_js(a["sample"], "exr"), V)
    d = path.strip("/"); os.makedirs(d, exist_ok=True)
    open(d + "/index.html", "w", encoding="utf-8").write(out)
    pages.append(path); print("ok", path, words, "words")

# page d'index
idx = head("/en/resume-examples/", "Free Resume Examples by Job | CVLibre", "Free resume examples for popular US jobs: cashier, server, customer service, warehouse, retail and CNA. Open any example in the builder and make it yours.", "") + """
<link rel="stylesheet" href="/assets/blog.css?v=20261217a">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
%s
<main id="main" class="blog">
  <section class="b-hero"><div class="wrap b-hero-in">
    <div>
      <h1>Resume examples for real jobs, with no jargon.</h1>
      <p class="lead">Free examples written for US employers, with tips you can use today. Open one in the builder and make it yours.</p>
      <p class="hero-cta"><a class="btn" href="/en/resume-builder/">Build my resume</a></p>
    </div>
    <div class="hero-art-wrap">%s</div>
  </div></section>
  <div class="ad-in ad-ban wrap"><ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-8638687738606649" data-ad-slot="6295471606" data-ad-format="horizontal" data-full-width-responsive="true"></ins><script>(adsbygoogle = window.adsbygoogle || []).push({});</script></div>
  <section class="wrap" aria-labelledby="all-h">
    <div class="list-head"><h2 id="all-h" class="sec-h">All resume examples</h2></div>
    <div class="b-grid">%s</div>
  </section>
</main>
%s
</body>
</html>
""" % (HEADER_F("/en/resume-examples/"), ART["art"], "".join(card(b) for b in EXAMPLES), FOOTER)
os.makedirs("en/resume-examples", exist_ok=True)
open("en/resume-examples/index.html", "w", encoding="utf-8").write(idx); pages.insert(0, "/en/resume-examples/")
sm = open("sitemap.xml", encoding="utf-8").read()
for p in pages:
    u = "https://cvlibre.com" + p
    if u not in sm: sm = sm.replace("</urlset>", "  <url><loc>%s</loc><lastmod>2026-12-18</lastmod></url>\n</urlset>" % u)
open("sitemap.xml", "w", encoding="utf-8").write(sm)
print("index ok")
