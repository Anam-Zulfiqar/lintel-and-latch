"""Generates the site's original SVG artwork into public/images. Run: npm run art"""
import pathlib, random

OUT = pathlib.Path(__file__).resolve().parent.parent / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)

PINE, INK, LIME, MARI, BLUE, BRICK = "#12342B", "#0E1F1A", "#EEF0EA", "#E9A23B", "#2F5D73", "#8E3B2C"

def rect(x, y, w, h, fill, extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" {extra}/>'

def path(d, fill="none", extra=""):
    return f'<path d="{d}" fill="{fill}" {extra}/>'

def circ(x, y, r, fill, extra=""):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" {extra}/>'

def line(d, stroke, w, extra=""):
    return f'<path d="{d}" fill="none" stroke="{stroke}" stroke-width="{w}" stroke-linecap="round" {extra}/>'

def arch(x, y, w, h, fill, extra=""):
    r = w / 2
    return path(f"M{x} {y+h}V{y+r}A{r} {r} 0 0 1 {x+w} {y+r}V{y+h}Z", fill, extra)

def grad(i, stops, vertical=True):
    x2, y2 = (0, 1) if vertical else (1, 0)
    s = "".join(f'<stop offset="{o}" stop-color="{c}" stop-opacity="{a}"/>' for o, c, a in stops)
    return f'<linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}">{s}</linearGradient>'

def save(name, w, h, body, defs=""):
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" '
           f'preserveAspectRatio="xMidYMid slice"><defs>{defs}</defs>{"".join(body)}</svg>')
    (OUT / f"{name}.svg").write_text(svg)

def ridge(w, base, amp, fill, seed, h):
    r = random.Random(seed)
    pts = [(x, base - r.uniform(0, amp)) for x in range(-100, w + 200, 140)]
    d = f"M{pts[0][0]} {pts[0][1]:.0f}"
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        d += f" C{x0+70} {y0:.0f} {x1-70} {y1:.0f} {x1} {y1:.0f}"
    return path(d + f" V{h} H-100 Z", fill)

def tree(x, y, s, seed):
    r = random.Random(seed)
    out = [line(f"M{x} {y}C{x-6*s} {y-90*s} {x+8*s} {y-150*s} {x} {y-220*s}", "#2a1d16", 14 * s)]
    for c, n, spread in (("#0f2a22", 26, 110), ("#1b4638", 22, 95), ("#2c6049", 14, 75)):
        for _ in range(n):
            dx, dy = r.uniform(-spread, spread) * s, r.uniform(-spread * .7, spread * .7) * s
            out.append(circ(round(x + dx), round(y - 250 * s + dy), round(r.uniform(22, 44) * s), c))
    return "".join(out)

def lattice(x, y, cols, rows, c, stroke, bg):
    out = [rect(x, y, cols * c, rows * c, bg)]
    for i in range(cols):
        for j in range(rows):
            cx, cy = x + i * c + c / 2, y + j * c + c / 2
            out.append(path(f"M{cx} {cy-c*.42}Q{cx} {cy} {cx+c*.42} {cy}Q{cx} {cy} {cx} {cy+c*.42}Q{cx} {cy} {cx-c*.42} {cy}Q{cx} {cy} {cx} {cy-c*.42}Z", stroke))
    return "".join(out)

def bricks(x, y, w, h, seed):
    r = random.Random(seed)
    out = [rect(x, y, w, h, "#6f2d22")]
    for j, yy in enumerate(range(y, y + h, 16)):
        for xx in range(x - (22 if j % 2 else 0), x + w, 46):
            a, b = max(xx, x), min(xx + 42, x + w)
            if b > a:
                out.append(rect(a, yy, b - a, min(13, y + h - yy), r.choice(["#8E3B2C", "#97432f", "#843427", "#9d4a33"])))
    return "".join(out)

# Hero: a house below wooded hills at dusk
def hero():
    w, h = 1000, 1280
    d = grad("sky", [(0, "#173f4d", 1), (.45, "#4f7d86", 1), (.72, "#e7b98a", 1), (1, "#f3cf8f", 1)])
    d += grad("glow", [(0, "#ffe3a3", 1), (1, "#e9a23b", 1)])
    b = [rect(0, 0, w, h, "url(#sky)"), circ(720, 500, 86, "#ffe6b0", 'opacity=".95"')]
    b += [ridge(w, 660, 230, "#5d8580", 4, h), ridge(w, 720, 170, "#36655a", 9, h), ridge(w, 800, 130, "#1d4a3c", 2, h)]
    b += [rect(0, 1110, w, 170, "#10261f")]
    # house
    b += [rect(190, 640, 620, 490, "#e9e4d6"), rect(190, 640, 620, 26, "#f7f3e8"), rect(170, 622, 660, 24, "#d5cdb9")]
    b += [rect(590, 660, 220, 470, "#d8d0bc"), bricks(190, 900, 190, 230, 3)]
    b += [rect(250, 520, 150, 92, "#21424f", 'rx="14"'), rect(250, 540, 150, 7, "#35606f"), rect(250, 574, 150, 7, "#35606f")]
    b += [rect(266, 610, 10, 14, INK), rect(374, 610, 10, 14, INK)]
    for x in (240, 370):
        b += [arch(x, 705, 100, 160, INK), arch(x + 10, 717, 80, 146, "#1f4a58"), line(f"M{x+50} 718V862M{x+10} 795H{x+90}", "#e9e4d6", 5)]
    b += [arch(500, 705, 100, 160, INK), arch(510, 717, 80, 146, "url(#glow)"), line("M550 718V862M510 795H590", "#8a5a1d", 5)]
    b += [lattice(626, 700, 4, 5, 38, "#8E3B2C", "#eadfc8")]
    b += [rect(170, 878, 660, 22, "#c9c0aa")]
    for i in range(22):
        b.append(rect(420 + i * 18, 830, 6, 48, INK))
    b += [rect(414, 826, 396, 7, INK)]
    b += [arch(440, 930, 130, 200, PINE), circ(548, 1040, 7, MARI)]
    b += [rect(620, 940, 160, 130, INK), rect(630, 950, 140, 110, "url(#glow)"), line("M677 950V1060M724 950V1060", "#8a5a1d", 5)]
    b += [rect(120, 1120, 760, 22, "#c9c0aa"), rect(410, 1142, 190, 18, "#b4aa93"), rect(390, 1160, 230, 18, "#9d947f")]
    b += [tree(880, 1150, 1.35, 7), tree(70, 1170, .9, 12)]
    for x in range(40, 1000, 62):
        b.append(circ(x, 1215 + (x % 3) * 8, 30 + x % 17, "#173a2e"))
    save("hero", w, h, b, d)

def ac():
    w, h = 1200, 900
    d = grad("wall", [(0, "#dfe6df", 1), (1, "#c3d0c9", 1)]) + grad("air", [(0, "#ffffff", .9), (1, "#ffffff", 0)])
    b = [rect(0, 0, w, h, "url(#wall)"), rect(0, 740, w, 160, "#8a6a4c")]
    b += [arch(690, 200, 360, 540, PINE), '<clipPath id="c"><path d="M708 722V380A162 162 0 0 1 1032 380V722Z"/></clipPath><g clip-path="url(#c)">',
          rect(708, 200, 324, 540, "#f2c98d"), circ(930, 360, 52, "#fff0c4"), ridge(1200, 560, 130, "#4f7d70", 5, 740), ridge(1200, 640, 90, "#1d4a3c", 8, 740), "</g>",
          line("M870 220V722M708 520H1032", PINE, 12)]
    b += [rect(140, 190, 470, 150, "#fbfbf7", 'rx="34"'), rect(140, 290, 470, 50, "#e6e8e2", 'rx="22"'), line("M175 318H575", INK, 8), circ(560, 235, 7, "#3fae7a")]
    for i, x in enumerate(range(200, 580, 70)):
        b.append(line(f"M{x} 360C{x-30} 430 {x+40} 480 {x-10} {560+i%2*40}", "url(#air)", 10))
    b += [rect(0, 640, 620, 120, "#2F5D73", 'rx="26"'), rect(30, 600, 210, 90, LIME, 'rx="40"'), rect(0, 720, 640, 80, "#244a5c"), rect(1085, 600, 80, 140, BRICK, 'rx="12"'), tree(1125, 610, .55, 3)]
    save("ac-servicing", w, h, b, d)

def plumbing():
    w, h = 1200, 900
    b = [rect(0, 0, w, h, "#2F5D73"), rect(0, 330, w, 570, "#dce3dd"), rect(0, 300, w, 40, "#c9c0aa")]
    b += [ridge(1200, 260, 90, "#24495a", 3, 300)]
    b += [rect(170, 90, 260, 190, INK, 'rx="26"'), rect(170, 130, 260, 12, "#28463c"), rect(170, 200, 260, 12, "#28463c"), rect(255, 68, 90, 30, INK, 'rx="8"'), rect(200, 280, 16, 24, INK), rect(384, 280, 16, 24, INK)]
    for i in range(0, 1200, 92):
        for j in range(340, 900, 92):
            b.append(rect(i + 2, j + 2, 88, 88, "#e8ede7" if (i // 92 + j // 92) % 5 else "#cbd9d4"))
    b += [line("M430 250H640V480H820V400", MARI, 26), line("M640 480V760H330", MARI, 26)]
    for x, y in ((640, 250), (640, 480), (820, 480), (640, 760)):
        b.append(circ(x, y, 22, BRICK))
    b += [path("M760 360H880L866 400H774Z", INK)]
    for x in range(784, 870, 20):
        b.append(line(f"M{x} 420V{500+(x%3)*30}", BLUE, 6, 'stroke-dasharray="14 22"'))
    b += [path("M140 650H500C500 740 440 790 380 790H260C200 790 140 740 140 650Z", "#fbfbf7"), rect(120, 632, 400, 26, "#fbfbf7", 'rx="12"'), rect(230, 785, 180, 70, "#e6e8e2"),
          line("M330 760V700", INK, 10), line("M330 632V570Q330 545 365 545H385V575", INK, 14), rect(930, 560, 150, 290, PINE, 'rx="75"'), circ(1005, 640, 30, MARI)]
    save("plumbing", w, h, b)

def electric():
    w, h = 1200, 900
    d = grad("lamp", [(0, "#ffd98a", .55), (1, "#ffd98a", 0)])
    b = [rect(0, 0, w, h, PINE)]
    for x, l in ((180, 250), (330, 360), (1030, 300)):
        b += [path(f"M{x-40} {l+60}L{x-190} 900H{x+190}L{x+40} {l+60}Z", "url(#lamp)"), line(f"M{x} 0V{l}", LIME, 4), path(f"M{x-64} {l+64}A64 64 0 0 1 {x+64} {l+64}Z", MARI), circ(x, l + 70, 18, "#fff0c4")]
    b += [rect(470, 190, 420, 520, "#e8e9e2", 'rx="20"'), rect(495, 215, 370, 470, "#c7ccc4", 'rx="12"')]
    for row in range(3):
        y = 250 + row * 145
        b.append(rect(515, y + 30, 330, 34, "#8c948c"))
        for i in range(6):
            x = 525 + i * 53
            b += [rect(x, y, 45, 96, "#fbfbf7", 'rx="5"'), rect(x + 14, y + (20 if (i + row) % 4 else 48), 17, 30, INK if i or row else BRICK, 'rx="3"'), rect(x + 8, y + 106, 30, 10, LIME)]
    b += [line("M560 710C560 830 470 800 440 900", BRICK, 12), line("M680 710V900", INK, 12), line("M800 710C800 820 900 800 920 900", MARI, 12)]
    b += [rect(0, 840, w, 60, INK)]
    save("electrician", w, h, b, d)

def paint():
    w, h = 1200, 900
    b = [rect(0, 0, w, h, "#d9d3c4"), path("M0 0H640C600 90 660 160 625 260S660 450 615 560S650 700 620 790H0Z", BLUE)]
    r = random.Random(4)
    for _ in range(90):
        b.append(circ(r.randint(650, 1180), r.randint(30, 750), r.randint(2, 9), "#c3bba8"))
    b += [rect(0, 780, w, 120, "#7a5a40"), path("M80 790H760L820 900H0Z", "#e8e4d8")]
    b += [line("M820 830L930 130M1070 830L960 130", "#8d6b45", 22)]
    for y in range(230, 800, 105):
        k = (y - 130) / 700
        b.append(line(f"M{930-110*k:.0f} {y}H{960+110*k:.0f}", "#8d6b45", 16))
    b += [rect(400, 250, 210, 70, MARI, 'rx="30"'), line("M610 285H655V360L505 385V560", INK, 14), rect(485, 540, 40, 150, BRICK, 'rx="14"')]
    b += [path("M180 700H320L305 830H195Z", "#e8e9e2"), '<ellipse cx="250" cy="700" rx="70" ry="18" fill="#2F5D73"/>', line("M182 705Q250 590 318 705", INK, 6)]
    b += [arch(985, 420, 150, 370, "#cfc8b6")]
    save("house-painting", w, h, b)

def clean():
    w, h = 1200, 900
    d = grad("sun", [(0, "#fff3c9", .8), (1, "#fff3c9", 0)])
    b = [rect(0, 0, w, h, "#e3e6dc"), rect(0, 660, w, 240, "#d4cec0")]
    for x in range(-200, 1400, 150):
        b.append(line(f"M{600+(x-600)*.55:.0f} 660L{x} 900", "#bdb6a6", 3))
    b += [arch(360, 80, 480, 580, "#c8923f"), arch(382, 104, 436, 556, "#bcd6d6")]
    b += [ridge(1200, 470, 80, "#5d8a78", 6, 600).replace("V600 H-100", "V600 H-100"), rect(0, 600, 360, 60, "#e3e6dc"), rect(840, 0, 360, 660, "#e3e6dc"), rect(0, 0, 360, 660, "#e3e6dc")]
    b += [line("M600 104V660M382 340H818M382 500H818", "#c8923f", 10), path("M600 110L820 660L1100 900H560Z", "url(#sun)")]
    b += [rect(250, 500, 700, 170, PINE, 'rx="50"'), rect(215, 590, 770, 140, "#1d4a3c", 'rx="40"'), line("M600 600V720", PINE, 5), rect(330, 525, 130, 110, MARI, 'rx="26"'), rect(740, 525, 130, 110, BRICK, 'rx="26"'),
          rect(260, 725, 18, 40, INK), rect(920, 725, 18, 40, INK), path("M220 780H980L1090 870H110Z", BRICK), path("M280 798H920L985 850H215Z", "none", f'stroke="{LIME}" stroke-width="5"')]
    b += [rect(1040, 640, 90, 110, "#a04a36", 'rx="14"'), tree(1085, 650, .9, 15), lattice(60, 170, 4, 7, 50, "#2F5D73", "#cfd8d2")]
    save("deep-cleaning", w, h, b, d)

def rain(name, seed):
    w, h = 1200, 900
    r = random.Random(seed)
    d = grad("sky", [(0, "#1c2f38", 1), (1, "#57707a", 1)])
    b = [rect(0, 0, w, h, "url(#sky)"), ridge(1200, 460, 200, "#2f5550", 11, h), ridge(1200, 540, 130, "#1d4239", 7, h)]
    b += [path("M90 610L1110 570V640L90 680Z", "#d5cdb9"), path("M90 680L1110 640V900H90Z", "#e9e4d6"), path("M90 610L1110 570V590L90 630Z", "#2b7a86")]
    b += [rect(90, 560, 34, 70, "#c9c0aa"), rect(1076, 520, 34, 70, "#c9c0aa"), rect(770, 420, 190, 130, INK, 'rx="20"'), rect(795, 550, 12, 42, INK), rect(920, 545, 12, 40, INK)]
    for x in (220, 440, 660, 880):
        b += [arch(x, 720, 100, 190, INK), arch(x + 10, 732, 80, 180, MARI if x == 440 else "#284c58")]
    b += [line("M150 650V900", "#35606f", 18)]
    for _ in range(230):
        x, y = r.randint(0, 1260), r.randint(-40, 880)
        b.append(line(f"M{x} {y}l-14 46", "#cfe2e8", 2.5, f'opacity="{r.uniform(.18,.6):.2f}"'))
    save(name, w, h, b, d)

def damp():
    b = [rect(0, 0, 1200, 900, "#dcd6c6"), arch(700, 90, 320, 430, PINE), arch(720, 112, 280, 408, "#8fb0b5"), line("M860 112V520M720 330H1000", PINE, 10), rect(670, 515, 380, 34, "#c2b9a3")]
    for i, (c, s) in enumerate((("#b8a98b", 1), ("#a29273", .72), ("#8b7b5e", .44))):
        b.append(f'<path transform="translate(520 690) scale({s})" fill="{c}" d="M-330 120C-300 -40 -200 -20 -150 -130S40 -250 110 -140S330 -90 310 30S420 140 360 220H-340Z"/>')
    b += [rect(0, 830, 1200, 70, "#6f4e38"), line("M820 550C805 610 840 640 815 700S830 790 800 830", "#8b7b5e", 4), rect(110, 560, 160, 270, BRICK, 'rx="10"'), tree(190, 575, 1.0, 21)]
    save("damp", 1200, 900, b)

def heater():
    d = grad("m", [(0, "#d9ded8", 1), (.35, "#ffffff", 1), (1, "#aab3ad", 1)], False)
    b = [rect(0, 0, 1200, 900, BLUE), rect(0, 760, 1200, 140, INK), lattice(820, 130, 5, 6, 56, "#e9e4d6", "#244a5c")]
    b += [line("M450 180V80H1100", "#c9c0aa", 56), rect(320, 180, 260, 520, "url(#m)", 'rx="60"'), circ(450, 340, 46, INK), line("M450 340L478 312", MARI, 8),
          rect(385, 560, 130, 90, INK, 'rx="14"'), path("M450 578C480 610 476 636 450 636S420 610 450 578Z", MARI), line("M360 700V900", MARI, 24), line("M540 700V900", BRICK, 24), rect(300, 250, 20, 380, "#8c948c")]
    save("water-heater", 1200, 900, b, d)

def about():
    w, h = 900, 1100
    d = grad("light", [(0, "#ffe7ae", 1), (1, "#d98f34", 1)])
    b = [rect(0, 0, w, h, PINE), arch(150, 130, 600, 840, "url(#light)"), '<clipPath id="c"><path d="M150 970V430A300 300 0 0 1 750 430V970Z"/></clipPath><g clip-path="url(#c)">',
         lattice(150, 130, 6, 9, 100, "#12342B", "none"), "</g>", rect(0, 970, w, 130, INK), path("M150 970H750L900 1100H0Z", "#a9762f", 'opacity=".45"')]
    save("about", w, h, b, d)

for f in (hero, ac, plumbing, electric, paint, clean): f()
rain("waterproofing-seepage", 2)
damp(); heater(); about()
print("art written:", len(list(OUT.glob("*.svg"))))
