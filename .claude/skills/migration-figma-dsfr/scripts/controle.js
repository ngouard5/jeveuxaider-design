// Contrôle rapide d'une page : seulement des nombres. Style ancien = clé absente des styles à jour ;
// composant ancien = inaccessible ou ancien nom d'icône, compté seulement à la racine (hors instance).
const page = await figma.getNodeByIdAsync("__PAGE__"); await figma.setCurrentPageAsync(page);
const raw = figma.root.getSharedPluginData("jvamigr", "ok"); if (!raw) throw new Error("Lancer d'abord charger.js sur ce fichier");
const OK = new Set(JSON.parse(raw)); const MAPC = JSON.parse(figma.root.getSharedPluginData("jvamigr", "map"));
const NEWK = new Set([...Object.values(MAPC.icones_par_nom || {}).flat().map(v => (Array.isArray(v) ? v[1] : v).slice(0, 8)), ...Object.values(MAPC.composants || {}).map(v => v[1].slice(0, 8))]);
const OLDICON = /^(success|theme-fill|external-link-line|settings-line|fr-(?!-)[a-z-]+|checkbox|task|send-mail)$/;
const IOS = /Status Bar|TabBar|Home Indicator|HomeIndicator|iPhone|iOS|Keyboard|URL Bar|Search Bottom|Home bar/i;
const sc = new Map(), S = {};
async function chk(v) { if (!v || typeof v !== "string") return; if (!sc.has(v)) { const s = await figma.getStyleByIdAsync(v).catch(() => null);
  sc.set(v, !s ? "(introuvable)" : s.remote && !OK.has(s.key.slice(0, 8)) && !IOS.test(s.name) ? s.key.slice(0, 8) + " " + s.name.slice(-45) : null); }
  const k = sc.get(v); if (k) S[k] = (S[k] || 0) + 1; }
const P = ["fillStyleId", "strokeStyleId", "textStyleId", "effectStyleId", "gridStyleId"];
for (const n of page.findAll(() => true)) { try { for (const p of P) { if (!(p in n)) continue; const v = n[p];
  if (v === figma.mixed && n.type === "TEXT") { for (const s of n.getStyledTextSegments([p])) await chk(s[p]); } else await chk(v); } } catch (e) {} }
const top = o => o.parent && o.parent.type === "COMPONENT_SET" ? o.parent : o;
const imp = new Map();
async function bad(o) { if (NEWK.has(o.key.slice(0, 8)) || IOS.test(o.name)) return false; if (OLDICON.test(o.name)) return true;
  if (!imp.has(o.key)) { let ok = true; try { if (o.type === "COMPONENT_SET") await figma.importComponentSetByKeyAsync(o.key); else await figma.importComponentByKeyAsync(o.key); } catch (e) { ok = false; } imp.set(o.key, ok); }
  return !imp.get(o.key); }
const C = {}, W = {};
for (const n of page.findAllWithCriteria({types: ["INSTANCE"]})) { try {
  const mc = await n.getMainComponentAsync(); if (!mc) { C["(cassée)"] = (C["(cassée)"] || 0) + 1; continue; }
  if (mc.remote && await bad(top(mc))) { let inI = false; for (let p = n.parent; p && p.type !== "PAGE"; p = p.parent) if (p.type === "INSTANCE") { inI = true; break; }
    if (!inI) { const k = top(mc).key.slice(0, 8) + " " + top(mc).name; C[k] = (C[k] || 0) + 1; } }
  for (const v of Object.values(n.componentProperties)) if (v.type === "INSTANCE_SWAP" && v.value) { const c = await figma.getNodeByIdAsync(v.value).catch(() => null);
    if (c && c.remote && await bad(top(c))) { const k = top(c).key.slice(0, 8) + " " + top(c).name; W[k] = (W[k] || 0) + 1; } } } catch (e) {} }
return {page: page.name, styles: S, composants: C, proprietes: W};
