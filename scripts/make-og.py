"""Renders 1200x630 social images into public/og. Needs: pip install playwright && playwright install chromium"""
import pathlib, re, base64
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
out = root / "public" / "og"; out.mkdir(parents=True, exist_ok=True)
font = base64.b64encode((root / "node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2").read_bytes()).decode()

def pairs(file, key):
    text = (root / "src/content" / file).read_text()
    return re.findall(r'slug: "([^"]+)",.*?\b%s: "([^"]+)"' % key, text, re.S)

cards = [("default", "Care for the home you live in", "hero"), ("about", "Look first, then quote", "about"),
         ("services", "Home maintenance services", "deep-cleaning"), ("service-areas", "Neighbourhoods we serve", "hero"),
         ("blog", "Home maintenance journal", "damp"), ("contact", "Tell us what needs fixing", "about")]
cards += [(s, t, s) for s, t in pairs("services.ts", "h1")]
posts = (root / "src/content/posts.ts").read_text()
cards += re.findall(r'slug: "([^"]+)",\s*title: "([^"]+)".*?image: "/images/([^"]+)\.svg"', posts, re.S)

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1200, "height": 630})
    for name, title, image in cards:
        art = base64.b64encode((root / f"public/images/{image}.svg").read_bytes()).decode()
        pg.set_content(f"""<style>@font-face{{font-family:B;src:url(data:font/woff2;base64,{font})}}
        body{{margin:0;width:1200px;height:630px;display:flex;background:#12342b;color:#eef0ea;font-family:B}}
        div{{width:700px;box-sizing:border-box;padding:64px;display:flex;flex-direction:column;justify-content:space-between}}
        h1{{font-size:82px;line-height:.96;margin:0;font-variation-settings:'wdth' 78;font-weight:750}}
        p{{margin:0;font-size:30px;color:#e9a23b}}
        img{{width:440px;height:570px;margin-top:60px;object-fit:cover;border-radius:220px 220px 0 0}}</style>
        <div><p>Lintel &amp; Latch</p><h1>{title}</h1><p>Home services</p></div><img src="data:image/svg+xml;base64,{art}">""")
        pg.evaluate("document.fonts.ready")
        pg.screenshot(path=str(out / f"{name}.png"))
    b.close()
print(len(cards), "social images")
