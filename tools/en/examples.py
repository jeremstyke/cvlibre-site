# Exemples de CV par métier en anglais : /en/resume-examples/<métier>/ et la page /en/resume-examples/ (18 déc 2026, Jeremy).
#   python3 tools/en/examples.py   (après tools/en/pages.py)
import os, re, sys, json, html, unicodedata
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT); sys.path.insert(0, "tools/en")
import importlib.util
spec = importlib.util.spec_from_file_location("pages", "tools/en/pages.py")
from examples_data import EXAMPLES

# on récupère l'en-tête, le pied de page et head() de pages.py sans regénérer les pages
src = open("tools/en/pages.py", encoding="utf-8").read()
ns = {"__file__": os.path.abspath("tools/en/pages.py")}
exec(src.split("FRWORD = ")[0], ns)
head, HEADER, FOOTER, V = ns["head"], ns["HEADER"], ns["FOOTER"], ns["V"]
E = lambda x: html.escape(x, quote=True)

def slugify(t):
    t = unicodedata.normalize("NFD", html.unescape(re.sub("<[^>]+>", "", t))).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")

STYLE = """<style>
.exr-hero{display:grid;gap:28px;align-items:center;grid-template-columns:minmax(0,1fr) minmax(0,420px);padding-top:28px;padding-bottom:8px}
.exr-hero h1{line-height:1.15}
@media(max-width:860px){.exr-hero{grid-template-columns:1fr}}
.exr-frame{background:#fff;border:1px solid #dbe1ec;border-radius:12px;box-shadow:0 18px 40px rgba(16,33,63,.12);overflow:hidden;aspect-ratio:8.5/11}
.exr-frame .sheet{transform-origin:top left}
.exr-cta{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 0}
.exr-grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));margin:20px 0 40px}
.exr-card{display:block;background:#fff;border:1px solid #dbe1ec;border-radius:12px;padding:18px;text-decoration:none;color:inherit}
.exr-card b{display:block;font-size:1.1rem;margin-bottom:4px}.exr-card span{color:#4a5568;font-size:.95rem}
.exr-card:hover{border-color:#1f4fd8}
</style>"""

def resume_js(sample, frame_id):
    return """<script src="/assets/en/render.js?v=%s"></script>
<script>(function(){var S=%s;S.tpl="classique";S.accent="#1f4fd8";S.photo="";if(!S.langs||!S.langs.length)S.langs=[{name:"",level:""}];
var f=document.getElementById("%s"),sh=document.createElement("div");sh.className="sheet t-classique";sh.style.setProperty("--acc",S.accent);sh.innerHTML=CVR.render(S);f.appendChild(sh);
function fit(){sh.style.transform="scale("+(f.clientWidth/sh.offsetWidth)+")"}fit();window.addEventListener("resize",fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
var u=document.getElementById("use-ex");if(u)u.addEventListener("click",function(e){e.preventDefault();try{var o=JSON.parse(localStorage.getItem("cvlibre.en.v1")||"null");if(o&&(o.name||"").trim()&&u.dataset.arm!=="1"){u.dataset.arm="1";u.textContent="This replaces your current draft. Click again";return}localStorage.setItem("cvlibre.en.v1",JSON.stringify(S))}catch(x){}try{window.cvlHit&&window.cvlHit("ex_use",%s)}catch(x){}location.href="/en/resume-builder/"})})();</script>""" % (V, json.dumps(sample, ensure_ascii=False), frame_id, json.dumps(frame_id))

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
    out = head(path, a["title"] + " | CVLibre", a["desc"], "") + """
<link rel="stylesheet" href="/assets/blog.css?v=20261217a">
<link rel="stylesheet" href="/assets/cv.css?v=20261210z">
<link rel="stylesheet" href="/assets/en/us-letter.css?v=%s">
%s
<script type="application/ld+json">%s</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
%s
<main id="main" class="blog cat-cv">
  <div class="wrap exr-hero">
    <div>
      <nav class="crumbs" aria-label="Breadcrumb"><a href="/en/">Home</a><span aria-hidden="true"> / </span><a href="/en/resume-examples/">Resume examples</a></nav>
      <h1>%s</h1>
      <p class="standfirst">%s</p>
      <p class="meta">%d min read<span aria-hidden="true"> · </span>Updated December 18, 2026</p>
      <div class="exr-cta"><a class="btn" id="use-ex" href="/en/resume-builder/">Use this example</a><a class="btn btn-ghost" href="/en/resume-builder/">Start from scratch</a></div>
      <p class="hint" style="margin-top:10px">Free, no sign-up. The example opens in the builder: change every detail to make it yours, then download the PDF.</p>
    </div>
    <div class="exr-frame" id="exr" role="img" aria-label="%s resume example"></div>
  </div>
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
  <section class="wrap" style="margin-bottom:40px"><h2>More resume examples</h2><div class="exr-grid">%s</div></section>
</main>
%s
%s
</body>
</html>
""" % (V, STYLE, json.dumps(ld, ensure_ascii=False), HEADER, E(a["title"]), E(a["desc"]), max(3, round(words / 200)), E(a["job"]), toc, toc, body,
       "".join('<a class="exr-card" href="/en/resume-examples/%s/"><b>%s</b><span>Resume example and tips</span></a>' % (b["slug"], E(b["job"])) for b in others),
       FOOTER, resume_js(a["sample"], "exr"))
    d = path.strip("/"); os.makedirs(d, exist_ok=True)
    open(d + "/index.html", "w", encoding="utf-8").write(out)
    pages.append(path); print("ok", path, words, "words")

# page d'index
idx = head("/en/resume-examples/", "Free Resume Examples by Job | CVLibre", "Free resume examples for popular US jobs: cashier, server, customer service, warehouse, retail and CNA. Open any example in the builder and make it yours.", "/blog/") + """
<link rel="stylesheet" href="/assets/blog.css?v=20261217a">
%s
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
%s
<main id="main" class="wrap" style="padding-top:24px">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/en/">Home</a><span aria-hidden="true"> / </span><span>Resume examples</span></nav>
  <h1>Free resume examples by job</h1>
  <p class="lead">Each example comes with tips written for US employers. Open one in the builder, replace the details with your own and download your resume as a PDF, for free.</p>
  <div class="exr-grid">%s</div>
</main>
%s
</body>
</html>
""" % (STYLE, HEADER, "".join('<a class="exr-card" href="/en/resume-examples/%s/"><b>%s</b><span>%s</span></a>' % (b["slug"], E(b["job"]), E(b["desc"].split(",")[0])) for b in EXAMPLES), FOOTER)
os.makedirs("en/resume-examples", exist_ok=True)
open("en/resume-examples/index.html", "w", encoding="utf-8").write(idx); pages.insert(0, "/en/resume-examples/")
sm = open("sitemap.xml", encoding="utf-8").read()
for p in pages:
    u = "https://cvlibre.com" + p
    if u not in sm: sm = sm.replace("</urlset>", "  <url><loc>%s</loc><lastmod>2026-12-18</lastmod></url>\n</urlset>" % u)
open("sitemap.xml", "w", encoding="utf-8").write(sm)
print("index ok")
