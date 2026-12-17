"""Remplit les marqueurs d'un script Figma et l'affiche, prêt à passer à use_figma.
Usage : python3 preparer.py <script.js> <page_id>
Marqueurs : __PAGE__, __OK__ (cles-a-jour.json), __MAP__ (correspondances.json)."""
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
code = open(os.path.join(here, sys.argv[1])).read().replace("__PAGE__", sys.argv[2])
ok = json.load(open(os.path.join(root, "cles-a-jour.json")))
code = code.replace("__OK__", json.dumps(ok["styles_ok"] + ok["styles_ios_a_ignorer"] + ok.get("styles_ok_prefixes", [])))
m = {k: v for k, v in json.load(open(os.path.join(root, "correspondances.json"))).items() if not k.startswith("_")}
code = code.replace("__MAPCOMP__", json.dumps({"composants": m.get("composants", {}), "icones_par_nom": m.get("icones_par_nom", {})}))
code = code.replace("__MAP__", json.dumps({k: v for k, v in json.load(open(os.path.join(root, "correspondances.json"))).items() if not k.startswith("_")}))
print(code)
