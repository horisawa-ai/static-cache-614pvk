#!/usr/bin/env python3
"""Monta as folhas HTML (CGI CLINICO, caminho KLING) a partir de specs/reelNN.json."""
import json, glob, os, html, re

HERE = os.path.dirname(os.path.abspath(__file__))

CAMADA_A = "one anatomical specimen only, one continuous anatomically coherent body structure within one coherent anatomical scope, one dominant physical scale, anatomically correct cut-plane relationships and natural occlusion, realistic regional proportions and preserved topology, conservative morphology matching the current scene, stable major vessel and duct connectivity, restrained anatomically correct branching density, biologically plausible human tissue materials, true anatomy-specific coloration with rich blush-pink, rose-pink and pink-beige emphasis only where physiologically appropriate, vivid realistic local color separation, physically based high-fidelity medical CGI, restrained anatomically appropriate subsurface scattering and translucency, controlled luminous specular micro-highlights and subtle biological surface sheen, warm rosy-golden clinical illumination with clear subject-background separation, medically readable depth of field, attention-grabbing yet anatomically faithful presentation, visually satisfying mesmerizing medical-ASMR rhythm, single continuous full-frame image, one camera viewpoint, one coherent anatomical environment, one moment in time, unified medical educational composition"

def camada_b(external):
    studio = "sky-blue to cyan clinical studio ambience, " if external else ""
    return ("premium stylized clinical 3D medical physiological explainer, polished educational CGI, atlas-faithful anatomical geometry, "
            "anatomically correct pathway and flow direction, stable laterality, stable tissue layers and landmarks, controlled educational tissue materials, "
            "clean softly detailed tissue surfaces with restrained soft highlights, " + studio +
            "high-key soft clinical lighting, one unmistakable physiological focal point, clinically neutral educational presentation")

CAMADA_C_INT = "the continuous regional anatomical host fills the canvas edge-to-edge, the anatomical field continues beyond the image borders, the target structure sits in situ within the largest coherent continuous regional anatomy that keeps it readable, living surrounding tissue is the background on every side and stays connected to the target structure all around, the frame is cropped into the anatomy so the viewer feels inside a continuous anatomical environment, the medically relevant structure is emphasized through composition and light at its correct body proportion, physiologically correct, proportionally realistic, restrained and true to life"
CAMADA_C_EXT = "the body region fills the canvas edge-to-edge and continues beyond the image borders, the target structure sits in situ on the living body at its correct proportion, any visible background is a soft sky-blue to cyan clinical studio tone kept to the small gaps around the body, the medically relevant structure is emphasized through composition and light at its correct body proportion, physiologically correct, proportionally realistic, restrained and true to life"
FECHO = "vertical 9:16"

def cauda(s):
    ext = s.get("external", False)
    return ", ".join([CAMADA_A, camada_b(ext), CAMADA_C_EXT if ext else CAMADA_C_INT, FECHO])

def head(s, ref):
    if ref == "A":
        plane = f"extreme macro educational view of {s['region']}"
        cam = f"locked camera slightly pushed in along the {s['axis']}"
        dof = f"shallow-to-moderate depth of field keeping {s['focus_a']} in clear focus"
    elif ref == "B":
        plane = f"extreme macro close-up of {s['focal']}"
        cam = f"locked camera slightly advanced along the {s['axis']}"
        dof = f"shallow depth of field to emphasize {s['trait_b']}"
    else:
        plane = f"extreme macro oblique view of {s['region']} showing {s['focal']} along the {s['axis']}"
        cam = "locked camera with a subtle controlled axial push-in"
        dof = f"soft shadows to emphasize three-dimensional curvature and the transition between {s['trait_c']}"
    return (f"premium stylized clinical 3D medical educational CGI, polished educational CGI, {plane}; "
            f"representation mode: {s['mode']}; {s['scope']} anatomical scope ({s['scope_detail']}) with {cam}. "
            f"Decisive frozen instant: {s['instant']}. Essential landmarks: {s['landmarks']}. "
            f"Clinical staging: {s['staging']}. Materials and color: {s['materials']}. Lighting: {s['lighting']}. "
            f"Camera framing: centered vertical 9:16, {cam}, {dof}. "
            f"Educational purpose: {s['purpose']}, atlas-accurate topology and proportions, calm medical-ASMR visual rhythm, "
            f"non-graphic clinical presentation, text-free, high-end medical educational look, ")

LOOK_LOCK = "Same subject, same materials, same palette, same lighting and the same camera axis as the opening frame, one continuous take with no cut and nothing new entering the frame."
SPREAD = "Spread the action evenly across the full five seconds, with the motion still developing in the final second."
STYLE = "Premium clinical 3D medical educational CGI, high-key soft rosy light, calm medical-ASMR rhythm."
FREE = "Tissue surfaces respond with natural living elasticity and soft physical give, like a live take and not a transition between two stills."

def video(s):
    return " ".join([LOOK_LOCK, s["motion"], SPREAD, STYLE, s["rigid"], FREE])

def one_line(t):
    t = re.sub(r"\s+", " ", t).strip()
    assert "—" not in t and "–" not in t, t[:80]
    return t

def build(spec):
    scenes = []
    for s in spec["scenes"]:
        tail = cauda(s)
        imgs = [one_line(head(s, r) + tail) for r in "ABC"]
        vid = one_line(video(s))
        ff = one_line(s["final_frame"]) if s.get("final_frame") else None
        for bad in ["unchanged", "identical", "static", "frozen", "intact"]:
            assert bad not in vid.lower(), (spec["title"], s["n"], bad)
        scenes.append(dict(n=s["n"], line=s["line"], imgs=imgs, vid=vid, ff=ff))
    return scenes

CSS = """
:root{--bg:#f6f4f2;--card:#fff;--ink:#1d1b1a;--mute:#6f6763;--acc:#c2185b;--acc2:#fde7ef;--line:#e7e1dd}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Roboto,sans-serif}
.wrap{max-width:920px;margin:0 auto;padding:28px 18px 80px}
header h1{font-size:28px;margin:0 0 4px;letter-spacing:-.01em}header p{margin:0;color:var(--mute)}
.tags{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0 22px}.tag{background:var(--acc2);color:var(--acc);border-radius:99px;padding:3px 11px;font-size:12px;font-weight:600}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px 18px 8px;margin:0 0 18px;box-shadow:0 1px 2px rgba(0,0,0,.03)}
.card h2{font-size:17px;margin:0 0 2px}.say{font-size:16px;margin:4px 0 12px;color:#3a3431}.say b{color:var(--acc)}
.blk{border:1px solid var(--line);border-radius:12px;margin:0 0 12px;overflow:hidden}
.bh{display:flex;justify-content:space-between;align-items:center;background:#faf8f7;padding:7px 10px 7px 12px;border-bottom:1px solid var(--line);font-size:12px;font-weight:700;letter-spacing:.04em;color:var(--mute);text-transform:uppercase}
.bt{white-space:pre-wrap;word-break:break-word;padding:10px 12px;font:12.5px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace;max-height:150px;overflow:auto;color:#2e2927}
.bt.open{max-height:none}
button{font:inherit;font-size:12px;font-weight:700;border:0;border-radius:8px;padding:6px 11px;cursor:pointer;background:var(--acc);color:#fff}
button.ghost{background:#fff;color:var(--acc);border:1px solid var(--acc)}button.ok{background:#2e7d32}
.row{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}
.narr{font:14px/1.7 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:pre-wrap;padding:12px}
.note{background:#fff8e1;border:1px solid #f3e0a6;border-radius:12px;padding:12px 14px;margin:0 0 18px;font-size:14px}
.note ul{margin:6px 0 0 18px;padding:0}
a{color:var(--acc)}
"""

JS = """
function cp(id,btn){const t=document.getElementById(id).innerText;navigator.clipboard.writeText(t).then(()=>{const o=btn.innerText;btn.innerText='Copiado';btn.classList.add('ok');setTimeout(()=>{btn.innerText=o;btn.classList.remove('ok')},1400)})}
function cpMany(ids,btn){const t=ids.map(i=>document.getElementById(i).innerText).join('\\n\\n');navigator.clipboard.writeText(t).then(()=>{const o=btn.innerText;btn.innerText='Copiado';btn.classList.add('ok');setTimeout(()=>{btn.innerText=o;btn.classList.remove('ok')},1400)})}
function tg(id){document.getElementById(id).classList.toggle('open')}
"""

def blk(bid, label, text, expand=True):
    e = html.escape
    tog = f'<button class="ghost" onclick="tg(\'{bid}\')">Abrir</button> ' if expand else ""
    return (f'<div class="blk"><div class="bh"><span>{e(label)}</span><span>{tog}'
            f'<button onclick="cp(\'{bid}\',this)">Copiar</button></span></div>'
            f'<div class="bt" id="{bid}">{e(text)}</div></div>')

def page(spec, scenes):
    e = html.escape
    out = [f'<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
           f'<title>{e(spec["title"])}</title><style>{CSS}</style></head><body><div class="wrap">']
    out.append(f'<header><p><a href="index.html">Todos os Reels</a></p><h1>{e(spec["title"])}</h1><p>{e(spec["subtitle"])}</p></header>')
    out.append('<div class="tags"><span class="tag">CGI CLÍNICO</span><span class="tag">KLING · 5 s por cena</span>'
               f'<span class="tag">{len(scenes)} cenas</span><span class="tag">3 imagens + 1 vídeo por cena</span></div>')
    if spec.get("changes"):
        out.append('<div class="note"><b>O que mudou na narração após a conferência no PubMed</b><ul>' +
                   "".join(f"<li>{c}</li>" for c in spec["changes"]) + "</ul></div>")
    narr = "\n".join(f'{s["n"]}. {s["line"]}' for s in scenes)
    out.append(f'<div class="card"><h2>Narração final</h2>{blk("narr", "Uma cena por linha", narr, False)}</div>')
    allimg = "\n\n".join(f'CENA {s["n"]} · IMAGEM {i+1}\n{p}' for s in scenes for i, p in enumerate(s["imgs"]))
    out.append(f'<div class="card"><h2>Bloco único · todos os prompts de imagem</h2>'
               f'<p class="say">Pra colar tudo de uma vez. Cada cena tem 3 opções de enquadramento: escolha uma pra ser o frame inicial no Kling.</p>'
               f'{blk("allimg", "Todas as cenas", allimg)}</div>')
    for s in scenes:
        n = s["n"]; ids = [f"s{n}i{i}" for i in (1, 2, 3)]
        out.append(f'<div class="card"><h2>Cena {e(n)}</h2><p class="say"><b>Fala:</b> {e(s["line"])}</p>')
        out.append('<div class="row"><button onclick="cpMany([' + ",".join(f"'{i}'" for i in ids) + '],this)">Copiar as 3 imagens</button></div>')
        for i, (bid, p) in enumerate(zip(ids, s["imgs"])):
            lab = ["IMAGEM 1 · aberta", "IMAGEM 2 · close", "IMAGEM 3 · oblíqua"][i]
            out.append(blk(bid, lab, p))
        if s["ff"]:
            out.append(blk(f"s{n}ff", "FRAME FINAL · edição da imagem escolhida", s["ff"]))
        out.append(blk(f"s{n}v", "VÍDEO · Kling 5 s", s["vid"], False))
        out.append("</div>")
    out.append(f"<script>{JS}</script></div></body></html>")
    return "".join(out)

def main():
    specs = sorted(glob.glob(os.path.join(HERE, "specs", "reel*.json")))
    index = []
    for f in specs:
        spec = json.load(open(f, encoding="utf-8"))
        scenes = build(spec)
        name = os.path.basename(f).replace(".json", ".html")
        open(os.path.join(HERE, name), "w", encoding="utf-8").write(page(spec, scenes))
        index.append((name, spec["title"], spec["subtitle"], len(scenes)))
        print(name, len(scenes), "cenas")
    e = html.escape
    rows = "".join(f'<div class="card"><h2><a href="{n}">{e(t)}</a></h2><p class="say">{e(sub)} · {k} cenas</p></div>' for n, t, sub, k in index)
    open(os.path.join(HERE, "index.html"), "w", encoding="utf-8").write(
        f'<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>10 Reels · CGI Clínico</title><style>{CSS}</style></head>'
        f'<body><div class="wrap"><header><h1>10 Reels · CGI Clínico</h1><p>Estética CGI CLÍNICO · Kling 5 s · ordem de gravação sugerida: pedra no rim, apendicite e dengue primeiro</p></header>'
        f'<div class="tags"><span class="tag">CGI CLÍNICO</span><span class="tag">KLING</span></div>{rows}</div></body></html>')

if __name__ == "__main__":
    main()
