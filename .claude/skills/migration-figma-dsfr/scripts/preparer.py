"""Prépare un script Figma, prêt à coller dans use_figma.
Usage : python3 preparer.py charger            (1er appel sur un fichier : range les données)
        python3 preparer.py controle <page_id>  (nombres seulement, rapide)
        python3 preparer.py passe <page_id>     (remplacement puis contrôle, en un appel)
        python3 preparer.py audit <page_id>     (détail, pour soumettre les cas nouveaux)
        python3 preparer.py charger passe       (range le script de passe dans le fichier, une fois)
        python3 preparer.py passe-court <page_id> (appel de 3 lignes qui relit le script rangé ; relancer
                                                 « charger passe » après toute modif de remplacer.js/controle.js)"""
import json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
def src(name):  # sans commentaires ni lignes vides
    return "\n".join(l for l in open(os.path.join(here, name + ".js")).read().splitlines() if l.strip() and not l.lstrip().startswith("//"))
def body(name):  # sans la ligne de changement de page, dans une fonction
    lines = src(name).splitlines()
    return "await (async () => {\n" + "\n".join(l for l in lines if "setCurrentPageAsync" not in l) + "\n})()"
mode = sys.argv[1]
if mode == "charger":
    ok = json.load(open(os.path.join(root, "cles-a-jour.json")))
    ok8 = sorted({k[:8] for k in ok["styles_ok"] + ok["styles_ios_a_ignorer"] + ok.get("styles_ok_prefixes", [])})
    m = {k: v for k, v in json.load(open(os.path.join(root, "correspondances.json"))).items() if not k.startswith("_")}
    O, M = json.dumps(ok8, separators=(",", ":")), json.dumps(m, separators=(",", ":"), ensure_ascii=False)
    part = sys.argv[2] if len(sys.argv) > 2 else ""
    if part == "passe":  # le script, sans changement de page (reçoit `page` en paramètre)
        corps = f"const fait = {body('remplacer')};\nconst reste = {body('controle')};\nreturn {{fait, reste}};"
        code = f'figma.root.setSharedPluginData("jvamigr", "passe", {json.dumps(corps, ensure_ascii=False)});\nreturn "passe";'
    elif part == "ok": code = f'figma.root.setSharedPluginData("jvamigr", "ok", JSON.stringify({O}));\nreturn "ok";'
    elif part == "map": code = f'figma.root.setSharedPluginData("jvamigr", "map", JSON.stringify({M}));\nreturn "map";'
    else: code = src("charger").replace("__OK8__", O).replace("__MAP__", M)
    if len(code) > 49000: sys.exit("Trop long pour un appel : lancer « charger ok » puis « charger map »")
elif mode == "passe":
    page = sys.argv[2]
    code = (f'const page = await figma.getNodeByIdAsync("{page}"); await figma.setCurrentPageAsync(page);\n'
            f"const fait = {body('remplacer')};\nconst reste = {body('controle')};\nreturn {{fait, reste}};")
elif mode == "passe-court":
    page = sys.argv[2]
    code = (f'const page = await figma.getNodeByIdAsync("{page}"); await figma.setCurrentPageAsync(page);\n'
            'const raw = figma.root.getSharedPluginData("jvamigr", "passe"); if (!raw) throw new Error("Lancer d\'abord « charger passe »");\n'
            'const AF = Object.getPrototypeOf(async function(){}).constructor;\n'
            'return await new AF("page", raw)(page);')
else:
    code = src(mode).replace("__PAGE__", sys.argv[2])
print(code)
