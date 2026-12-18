// Audit d'une page, sans rien modifier (il importe seulement des références de bibliothèque).
// styles : tous les styles de bibliothèque utilisés (le tri contre cles-a-jour.json se fait
//   ensuite en local avec trier.py).
// composants : anciens composants classés en racine (à remplacer), surcharge dans un composant
//   à jour (à remplacer aussi) ; ceux imbriqués dans un ancien composant ou internes à un
//   composant de bibliothèque sont seulement comptés (ignorés).
// proprietes : propriétés d'icône (INSTANCE_SWAP) vers un ancien composant. cassees : sans composant.
const page = await figma.getNodeByIdAsync("__PAGE__"); await figma.setCurrentPageAsync(page);
const MAP = JSON.parse(figma.root.getSharedPluginData("jvamigr", "map") || "null"); if (!MAP) throw new Error("Lancer d'abord charger.js sur ce fichier");
const NEWK = new Set([...Object.values(MAP.icones_par_nom).flat().map(v => (Array.isArray(v) ? v[1] : v).slice(0, 8)), ...Object.values(MAP.composants).map(v => v[1].slice(0, 8))]);
const OLDICON = /^(success|theme-fill|external-link-line|settings-line|fr-(?!-)[a-z-]+|checkbox|task|send-mail)$/;
const IOS = /Status Bar|TabBar|Home Indicator|iPhone|iOS|Keyboard|URL Bar|Search Bottom|Home bar/i;
const hex = c => "#" + [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, "0")).join("");
const sc = new Map(), S = {};
async function chk(v, n) { if (!v || typeof v !== "string") return;
  if (!sc.has(v)) { let s = null; try { s = await figma.getStyleByIdAsync(v); } catch (e) {}
    let r = null;
    if (!s) r = "(style introuvable)";
    else if (s.remote) { let val = ""; try { val = s.type === "PAINT" ? s.paints.map(p => p.type === "SOLID" ? hex(p.color) : p.type).join(",") : s.type === "TEXT" ? s.fontSize + "px" : s.type === "EFFECT" ? s.effects.length + " effet(s)" : s.type; } catch (e) {} r = s.type + " | " + s.name + " | " + val + " | " + s.key.slice(0, 8); }
    sc.set(v, r); }
  const k = sc.get(v); if (k) { S[k] ||= [0, n.id]; S[k][0]++; } }
const P = ["fillStyleId", "strokeStyleId", "textStyleId", "effectStyleId", "gridStyleId"];
for (const n of page.findAll(() => true)) for (const p of P) { if (!(p in n)) continue;
  const v = n[p]; if (v === figma.mixed && n.type === "TEXT") { for (const s of n.getStyledTextSegments([p])) await chk(s[p], n); } else await chk(v, n); }
const top = o => o.parent && o.parent.type === "COMPONENT_SET" ? o.parent : o;
const imp = new Map();
async function bad(o) { const k8 = o.key.slice(0, 8); if (NEWK.has(k8) || IOS.test(o.name)) return false; if (OLDICON.test(o.name)) return true;
  if (!imp.has(o.key)) { let ok = true; try { if (o.type === "COMPONENT_SET") await figma.importComponentSetByKeyAsync(o.key); else await figma.importComponentByKeyAsync(o.key); } catch (e) { ok = false; } imp.set(o.key, ok); }
  return !imp.get(o.key); }
const info = new Map(), broken = [];
const all = page.findAllWithCriteria({types: ["INSTANCE"]});
for (const n of all) { const mc = await n.getMainComponentAsync().catch(() => null);
  if (!mc) { broken.push(n.id + " " + n.name); info.set(n.id, null); continue; }
  if (!mc.remote) { info.set(n.id, {mc, ok: true}); continue; }
  const o = top(mc); info.set(n.id, {mc, o, bad: await bad(o)}); }
const inside = new Map();
async function keysIn(mc) { if (inside.has(mc.id)) return inside.get(mc.id); const s = new Set();
  for (const i of mc.findAllWithCriteria({types: ["INSTANCE"]})) { const m = await i.getMainComponentAsync().catch(() => null); if (m) s.add(top(m).key.slice(0, 8)); }
  inside.set(mc.id, s); return s; }
const C = {};
for (const n of all) { const i = info.get(n.id); if (!i || !i.bad) continue;
  let anc = null; for (let p = n.parent; p && p.type !== "PAGE"; p = p.parent) if (p.type === "INSTANCE") { anc = info.get(p.id); break; }
  let cat = "racine";
  if (anc) { if (anc.bad) cat = "dans_un_ancien"; else if (anc.mc && (await keysIn(anc.mc)).has(i.o.key.slice(0, 8))) cat = "interne"; else cat = "surcharge"; }
  if (/^_?🚫/.test(i.o.name) && cat === "racine") cat = "racine (🚫, non publié)";
  const k = i.o.name + " | " + i.o.key.slice(0, 8); const r = (C[k] ||= {ex: n.id}); r[cat] = (r[cat] || 0) + 1; }
const W = {};
for (const n of all) { let cp = {}; try { cp = n.componentProperties; } catch (e) { continue; }
  for (const [pk, v] of Object.entries(cp)) if (v.type === "INSTANCE_SWAP" && v.value) { const c = await figma.getNodeByIdAsync(v.value).catch(() => null); if (!c || !c.remote) continue;
    const co = top(c); if (await bad(co)) { const k = co.name + " | " + co.key.slice(0, 8); W[k] = (W[k] || 0) + 1; } } }
const out = {page: page.name, styles: S, composants: C, proprietes: W, cassees: broken.slice(0, 20)};
const js = JSON.stringify(out); return js.length > 60000 ? js.slice(0, 60000) + "…(tronqué)" : out;
