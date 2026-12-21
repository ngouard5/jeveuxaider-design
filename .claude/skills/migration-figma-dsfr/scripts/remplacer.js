// Remplace sur une page ce qui est dans correspondances.json, dans cet ordre :
// 1) logos dessinés à la main -> composant logo ; 2) composants (conteneurs d'abord,
//    textes visibles et propriétés conservés, variante choisie par propriétés ; les
//    éléments internes à un composant à jour sont laissés) ; 3) détachements ;
// 4) propriétés d'icône ; 5) styles (valeur identique, sauf écart accepté) et détachements de styles.
const page = await figma.getNodeByIdAsync("__PAGE__"); await figma.setCurrentPageAsync(page);
const MAP = JSON.parse(figma.root.getSharedPluginData("jvamigr", "map") || "null"); if (!MAP) throw new Error("Lancer d'abord charger.js sur ce fichier");
const CM = MAP.composants || {}, CMV = MAP.composants_selon_variante || {}, KM = MAP.styles || {}, KT = MAP.styles_sur_texte || {}, ICONS = MAP.icones_par_nom || {};
const DETC = new Set(MAP.detacher_composants || []), DETS = new Set(MAP.detacher_styles || []), ALLOW = new Set(MAP.ecarts_acceptes || []);
const res = {logos: 0, composants: {}, ignores_internes: 0, detaches: 0, textes_a_verifier: [], annules: [], echecs: [], proprietes: 0, styles: {}, styles_detaches: 0, ecarts: []};
const cache = {};
const load = async ([t, k]) => { if (cache[k]) return cache[k]; let r = null;
  if (t === "set") r = await figma.importComponentSetByKeyAsync(k).catch(() => null);
  if (!r) r = await figma.importComponentByKeyAsync(k).catch(() => null);
  if (!r && t !== "set") r = await figma.importComponentSetByKeyAsync(k).catch(() => null);
  if (!r) throw new Error("import impossible " + k); return cache[k] = r; };
const top = o => o.parent && o.parent.type === "COMPONENT_SET" ? o.parent : o;
const k8 = o => o.key.slice(0, 8);
const vis = n => n.findAllWithCriteria({types: ["TEXT"]}).filter(t => { for (let p = t; p && p !== n.parent; p = p.parent) if (!p.visible) return false; return true; });
const inInstance = n => { for (let p = n.parent; p && p.type !== "PAGE"; p = p.parent) if (p.type === "INSTANCE") return p; return null; };
const depth = n => { let d = 0; for (let p = n.parent; p && p.type !== "PAGE"; p = p.parent) d++; return d; };
const loadFonts = async t => { const fs = t.characters.length ? t.getRangeAllFontNames(0, t.characters.length) : t.fontName !== figma.mixed ? [t.fontName] : []; for (const f of fs) await figma.loadFontAsync(f); };
const pick = (tg, vp, force) => { if (tg.type !== "COMPONENT_SET") return tg; const want = Object.assign({}, vp, force || {});
  return [...tg.children].sort((a, b) => { const s = c => Object.entries(c.variantProperties || {}).reduce((x, [k, v]) => x + (want[k] === v ? (force && k in force ? 10 : 2) : 0), 0); return s(b) - s(a); })[0]; };

// 1) logos dessinés à la main
if (MAP.logos_dessines) { const LS = new Set(MAP.logos_dessines.styles); const tg = await load(MAP.logos_dessines.cible);
  const target = pick(tg, {}, MAP.logos_dessines.proprietes); const sc = new Map(); const groups = new Set();
  for (const n of page.findAll(x => "fillStyleId" in x && typeof x.fillStyleId === "string" && x.fillStyleId)) { if (inInstance(n)) continue;
    let s = sc.get(n.fillStyleId); if (s === undefined) { s = await figma.getStyleByIdAsync(n.fillStyleId).catch(() => null); sc.set(n.fillStyleId, s); }
    if (!s || !LS.has(k8(s))) continue; for (let q = n.parent; q && q.type !== "PAGE"; q = q.parent) if (/logo/i.test(q.name)) { groups.add(q.id); break; } }
  for (const id of groups) { const g = await figma.getNodeByIdAsync(id); if (!g || g.removed) continue;
    try { const p = g.parent, i = p.children.indexOf(g); const inst = target.createInstance(); p.insertChild(i, inst);
      const r = Math.min(g.width / inst.width, g.height / inst.height); inst.rescale(r);
      if (!(p.layoutMode && p.layoutMode !== "NONE") || g.layoutPositioning === "ABSOLUTE") { if (g.layoutPositioning === "ABSOLUTE") inst.layoutPositioning = "ABSOLUTE"; inst.x = g.x; inst.y = g.y; }
      inst.name = "Logo"; g.remove(); res.logos++; }
    catch (e) { res.echecs.push("logo " + id + " " + String(e).slice(0, 60)); } } }

// 2) composants
const keysIn = new Map();
const inside = async mc => { if (keysIn.has(mc.id)) return keysIn.get(mc.id); const s = new Set();
  for (const i of mc.findAllWithCriteria({types: ["INSTANCE"]})) { const m = await i.getMainComponentAsync().catch(() => null); if (m) s.add(k8(top(m))); } keysIn.set(mc.id, s); return s; };
const cands = [];
for (const n of page.findAllWithCriteria({types: ["INSTANCE"]})) { const mc = await n.getMainComponentAsync().catch(() => null); if (!mc || !mc.remote) continue;
  const o = top(mc); if (!CM[k8(o)] && !CMV[k8(o)] && !DETC.has(k8(o))) continue;
  const anc = inInstance(n);
  if (anc) { const am = await anc.getMainComponentAsync().catch(() => null);
    if (DETC.has(k8(o))) continue;
    if (am && !CM[k8(top(am))] && (await inside(am)).has(k8(o))) { res.ignores_internes++; continue; } }
  cands.push([depth(n), n.id]); }
cands.sort((a, b) => a[0] - b[0]);
for (const [, id] of cands) { const n = await figma.getNodeByIdAsync(id); if (!n || n.removed) continue;
  try { const mc = await n.getMainComponentAsync(); const o = top(mc); const key = k8(o);
    if (DETC.has(key)) { if (!inInstance(n)) { n.detachInstance(); res.detaches++; } continue; }
    let m = CM[key], force = null; const vp = mc.variantProperties || {};
    for (const r of CMV[key] || []) if (Object.entries(r.si).every(([k, v]) => vp[k] === v)) { m = r.cible; force = r.proprietes; break; }
    if (!m) continue;
    const tg = await load(m); const target = pick(tg, vp, force);
    const before = vis(n).map(t => [t.name, t.characters]); const w = n.width, h = n.height;
    const props = {}; try { for (const [k, v] of Object.entries(n.componentProperties)) if (v.type !== "VARIANT") props[k.split("#")[0]] = v.value; } catch (e) {}
    n.swapComponent(target);
    const np = {}; try { for (const [k, v] of Object.entries(n.componentProperties)) { const b = k.split("#")[0]; if (v.type !== "VARIANT" && v.type !== "INSTANCE_SWAP" && b in props && props[b] !== v.value) np[k] = props[b]; } } catch (e) {}
    try { if (Object.keys(np).length) n.setProperties(np); } catch (e) {}
    const after = vis(n);
    const setT = async (t, s) => { if (t.characters === s) return; await loadFonts(t); t.characters = s; };
    if (after.length === before.length) { for (let i = 0; i < after.length; i++) await setT(after[i], before[i][1]); }
    else { const used = new Set(), extra = []; for (const t of after) { const i = before.findIndex((b, j) => b[0] === t.name && !used.has(j)); if (i < 0) { extra.push(t); continue; } used.add(i); await setT(t, before[i][1]); }
      for (let j = 0; j < before.length && extra.length; j++) if (!used.has(j)) { const t = extra.shift(); used.add(j); await setT(t, before[j][1]); } // noms différents : on apparie dans l'ordre
      if (used.size !== before.length) { // un texte d'origine n'a pas de place dans la cible : on annule
        n.swapComponent(mc); const back = vis(n); if (back.length === before.length) for (let i = 0; i < back.length; i++) await setT(back[i], before[i][1]);
        res.annules.push(id + " " + o.name + " : " + before.map(b => b[1]).join(" | ").slice(0, 80)); continue; }
      for (const t of extra) t.visible = false; }
    if (Math.abs(n.width - w) > 0.5 && (!before.length || tg.type === "COMPONENT")) { try { n.resize(w, h); } catch (e) {} }
    res.composants[o.name] = (res.composants[o.name] || 0) + 1;
  } catch (e) { res.echecs.push(id + " " + String(e).slice(0, 80)); } }

// 4) propriétés d'icône qui pointent vers un ancien composant
const sets = {}; for (const [k, ks] of Object.entries(ICONS)) { sets[k] = []; for (const key of ks) { const s = await figma.importComponentSetByKeyAsync(key).catch(() => null); if (s) sets[k].push(s); } }
const UPTODATE = new Set([...Object.values(ICONS).flat().map(k => k.slice(0, 8)), ...Object.values(CM).map(v => v[1].slice(0, 8))]);
const newName = s => sets[s] ? s : s === "settings-line" ? "settings" : s === "success" ? "fr--success" : s === "theme-fill" ? "fr--theme-fill" : s.startsWith("fr-") && !s.startsWith("fr--") ? "fr--" + s.slice(3) : s;
const oldOk = new Map();
const isOld = async co => { if (UPTODATE.has(k8(co))) return false; if (CM[k8(co)]) return true; if (oldOk.has(co.key)) return oldOk.get(co.key);
  let bad = /^(success|theme-fill|settings-line|fr-(?!-))/.test(co.name);
  if (!bad) { try { if (co.type === "COMPONENT_SET") await figma.importComponentSetByKeyAsync(co.key); else await figma.importComponentByKeyAsync(co.key); } catch (e) { bad = true; } }
  oldOk.set(co.key, bad); return bad; };
for (const n of page.findAllWithCriteria({types: ["INSTANCE"]})) { let cp = {}; try { cp = n.componentProperties; } catch (e) { continue; }
  const np = {}; for (const [k, v] of Object.entries(cp)) { if (v.type !== "INSTANCE_SWAP" || !v.value) continue; const c = await figma.getNodeByIdAsync(v.value).catch(() => null); if (!c || !c.remote) continue;
    const co = top(c); if (!(await isOld(co))) continue;
    let t = null; const m = CM[k8(co)];
    if (m) { const tg = await load(m); t = pick(tg, c.variantProperties || {}); }
    else { for (const s of sets[newName(co.name)] || []) { t = s.children.find(x => x.name === c.name) || null; if (t) break; } }
    if (t && t.id !== c.id) np[k] = t.id; }
  if (Object.keys(np).length) { const w = n.width, h = n.height; try { n.setProperties(np); res.proprietes += Object.keys(np).length; if (Math.abs(n.width - w) > 0.5 || Math.abs(n.height - h) > 0.5) n.resize(w, h); } catch (e) {} } }

// 5) styles
const tgt = {}; const imp = async k => tgt[k] ||= await figma.importStyleByKeyAsync(k);
const hex = c => [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, "0")).join("");
const sig = s => s.type === "PAINT" ? s.paints.map(p => p.type === "SOLID" ? hex(p.color) + "@" + (p.opacity ?? 1).toFixed(2) : p.type).join(",") : s.type === "TEXT" ? s.fontSize + "/" + JSON.stringify(s.lineHeight) : JSON.stringify(s.effects);
const sc = new Map();
const decide = async (id, onText) => { if (!id || typeof id !== "string") return null; const ck = id + (onText ? "|t" : ""); if (sc.has(ck)) return sc.get(ck); let r = null;
  try { const s = await figma.getStyleByIdAsync(id); if (s && s.remote) { const key = k8(s);
      if (DETS.has(key)) r = "";
      else { const nk = (onText && KT[key]) || KM[key]; if (nk) { const t = await imp(nk); if (sig(s) === sig(t) || ALLOW.has(key) || (onText && KT[key])) r = t.id; else res.ecarts.push(s.name + " " + sig(s) + " ≠ " + t.name + " " + sig(t)); } } } } catch (e) {}
  sc.set(ck, r); return r; };
const SET = {fillStyleId: "setFillStyleIdAsync", strokeStyleId: "setStrokeStyleIdAsync", effectStyleId: "setEffectStyleIdAsync", textStyleId: "setTextStyleIdAsync", gridStyleId: "setGridStyleIdAsync"};
for (const n of page.findAll(() => true)) for (const p of Object.keys(SET)) { if (!(p in n)) continue; const v = n[p]; const onText = n.type === "TEXT" && p === "fillStyleId";
  try { if (v === figma.mixed && n.type === "TEXT") { for (const sg of n.getStyledTextSegments([p, "fontName"])) { const t = await decide(sg[p], onText); if (t === null) continue; await figma.loadFontAsync(sg.fontName);
        if (p === "textStyleId") await n.setRangeTextStyleIdAsync(sg.start, sg.end, t); else await n.setRangeFillStyleIdAsync(sg.start, sg.end, t); if (t === "") res.styles_detaches++; else res.styles[p] = (res.styles[p] || 0) + 1; } }
    else { const t = await decide(v, onText); if (t === null) continue; if (n.type === "TEXT") await loadFonts(n); await n[SET[p]](t); if (t === "") res.styles_detaches++; else res.styles[p] = (res.styles[p] || 0) + 1; } }
  catch (e) { if (res.echecs.length < 15) res.echecs.push(n.id + " " + String(e).slice(0, 60)); } }
res.ecarts = [...new Set(res.ecarts)];
return res;
