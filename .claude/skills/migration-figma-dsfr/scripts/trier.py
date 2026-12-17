"""Filtre le retour d'audit.js : garde les styles qui ne sont ni à jour ni iOS,
et signale ceux déjà couverts par correspondances.json.
Usage : python3 trier.py audit_page1.json [audit_page2.json …]  (retours de use_figma enregistrés tels quels)"""
import json, os, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ok = json.load(open(os.path.join(root, "cles-a-jour.json"))); keep = set(ok["styles_ok"]) | set(ok["styles_ios_a_ignorer"]) | set(ok.get("styles_ok_prefixes", []))
m = json.load(open(os.path.join(root, "correspondances.json")))
mapped = set(m.get("styles", {})) | set(m.get("detacher_styles", []))
for f in sys.argv[1:]:
    d = json.load(open(f)); print("==", d.get("page"))
    for k, v in d.get("styles", {}).items():
        k8 = k.rsplit("|", 1)[-1].strip()
        if k8 in keep: continue
        print(("  [couvert] " if k8 in mapped else "  [NOUVEAU] ") + k, "×", v[0], "ex", v[1])
    for k, v in d.get("composants", {}).items():
        cats = {c: n for c, n in v.items() if c != "ex"}
        if set(cats) <= {"interne", "dans_un_ancien"}: continue
        k8 = k.rsplit("|", 1)[-1].strip()
        print(("  [couvert] " if k8 in m.get("composants", {}) or k8 in m.get("detacher_composants", []) else "  [NOUVEAU] ") + "composant " + k, cats, "ex", v["ex"])
    for k, n in d.get("proprietes", {}).items(): print("  propriété " + k, "×", n)
    if d.get("cassees"): print("  instances cassées :", d["cassees"])
