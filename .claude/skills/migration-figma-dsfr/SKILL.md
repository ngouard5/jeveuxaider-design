---
name: migration-figma-dsfr
description: Use when cleaning a JeVeuxAider Figma file so every style, component and icon comes from DSFR 1.15 (or Composants JVA) — "nettoyer les librairies", "Missing libraries", styles DSFR 1.14 / 1.11 / v1.2.1, anciennes icônes fr-…, composants d'anciennes bibliothèques.
---

# Migration d'un fichier Figma vers le DSFR 1.15

Remplacer, dans un fichier Figma JVA, tout ce qui vient d'une ancienne
bibliothèque (inaccessible **ou encore accessible**, comme le DSFR 1.14) par
son équivalent DSFR 1.15 ou Composants JVA, sans perdre un libellé.

Règles et table de correspondance lisibles par Nicolas :
[`design-system/MIGRATION-FIGMA-1.15.md`](../../../design-system/MIGRATION-FIGMA-1.15.md).
Les mêmes correspondances, par clé, pour les scripts :
[`correspondances.json`](correspondances.json). Clés considérées à jour :
[`cles-a-jour.json`](cles-a-jour.json).

## Règles fixées par Nicolas (non négociables)

- Ne jamais toucher aux composants et styles iOS (Status Bar, TabBar, `BG/…`, `Labels/…`).
- Pages Archives : ne jamais les supprimer ni les vider. Leur contenu se migre comme le reste.
- Une couleur sans équivalent : retirer le lien vers le style, garder la couleur.
- Un cas absent des correspondances : le soumettre à Nicolas avant de toucher.

## Déroulé par fichier

1. `create_session`, puis lister les pages (un `use_figma` qui rend `figma.root.children`).
2. `save_file_version` : « Avant nettoyage DSFR 1.15 (Claude) ».
3. **Audit, sans rien modifier**, une page par appel, tous les appels en parallèle :
   `python3 scripts/preparer.py audit.js <page_id>` → coller la sortie dans `use_figma`.
   Il rend les styles dont la **clé** n'est pas dans `cles-a-jour.json`, les composants
   inaccessibles ou aux anciens noms d'icône, les noms présents en plusieurs versions
   (`doublons`), les propriétés d'icône qui pointent vers un ancien composant, les instances cassées.
4. **Trier les résultats** : enregistrer chaque retour d'audit dans un fichier JSON
   (`<page>.json` dans le scratchpad), puis `python3 scripts/trier.py <fichiers…>`.
   Il marque chaque style ou composant [couvert] ou [NOUVEAU]. Ensuite :
   - déjà dans `correspondances.json` → s'applique sans redemander ;
   - style 1.15 du même rôle et de même valeur trouvable par `search_design_system`
     (toujours avec `includeLibraryKeys` sur DSFR 1.15, sinon la recherche renvoie des doublons 1.14) → l'ajouter à `correspondances.json`, il passe le contrôle de valeur ;
   - tout le reste (valeur différente, composant sans équivalent évident, détachement) →
     **une seule liste** à Nicolas, avec le remplaçant proposé. Attendre sa réponse.
5. **Remplacer**, une page par appel, en parallèle :
   `python3 scripts/preparer.py remplacer.js <page_id>`.
   Lire `annules`, `textes_a_verifier`, `echecs` et `ecarts` : un écart n'est jamais appliqué de force.
   `annules` liste les remplacements défaits parce qu'un texte ne retrouvait pas sa place :
   les traiter à la main ou les soumettre à Nicolas.
6. **Relancer l'audit** sur toutes les pages. Un détachement ou un remplacement peut
   faire apparaître des éléments qui étaient cachés dedans.
7. Capture d'un écran touché par page modifiée (`node.screenshot()`), comparer. Regarder
   en particulier les logos remplacés (position dans le pied de page) et les tags sélectionnés.
8. `save_file_version` : « Nettoyage DSFR 1.15 terminé (Claude) ».
9. Ajouter les nouveaux cas tranchés à `correspondances.json` **et** à
   `MIGRATION-FIGMA-1.15.md`, puis faire le bilan en français.

## Pièges (tous déjà rencontrés)

| Piège | Parade |
|---|---|
| Un style 1.14 ou v1.2.1 encore accessible s'importe sans erreur et porte le même nom qu'en 1.15 | Comparer la **clé**, jamais le nom ni le succès de l'import (c'est ce que fait `audit.js`) |
| Remplacer un élément imbriqué (label) avant son conteneur (champ) vide le label, texte perdu | `remplacer.js` traite les conteneurs d'abord ; ne jamais remplacer à la main un élément imbriqué dans une instance à remplacer |
| Icône référencée par une propriété « 🔄 Icône » d'un bouton masqué | L'audit lit les propriétés INSTANCE_SWAP ; `remplacer.js` les repointe |
| Icônes renommées en 1.15 (`fr-info` → `fr--info`, `settings-line` → `settings`) | Remplacement natif de Figma inopérant : passer par les scripts |
| Composants internes au DSFR 1.15 signalés (`🚫 / Base`, icônes d'alerte, séparateur) | Ne pas corriger : ils viennent avec la bibliothèque |
| Variante choisie par nom → variante par défaut (ex. Alerte Erreur) | Choisir par `variantProperties` (fait par `remplacer.js`) |
| Style de texte 1.15 importé avec `fontName` illisible | Comparer taille et interlignage seulement (fait par le script) |
| « Missing libraries » liste encore des entrées absentes de tout calque (« None found » au remplacement) | Recharger le fichier ; chercher une instance cassée (`cassees`). Si l'audit par clé ne trouve rien : ce sont des surcharges fantômes laissées par les remplacements d'instances. **On les laisse** (décision de Nicolas) : ne pas réinitialiser les instances, ça effacerait les textes |
| Une case à emoji remplacée par « Case à cocher riche » : l'emoji disparaît (son calque, masqué dans le composant, n'existe pas dans les instances) | Avant de remplacer des cases à emoji, prévenir Nicolas : le libellé et l'état coché restent, l'emoji est perdu |
| Après un remplacement, des calques imbriqués changent d'identifiant : un script qui parcourt `findAll` puis modifie peut échouer sur « node does not exist » | Collecter les identifiants d'abord, puis relire chaque nœud avec `getNodeByIdAsync` en ignorant ceux qui ont disparu |
| Un `_🚫Éléments - …` utilisé seul (catégorie `racine`) mappé vers un composant 1.15 : texte perdu, irrécupérable | Ne jamais l'ajouter à `composants` : l'inspecter et le soumettre à Nicolas |
| Logo dessiné à la main dans un pied de page en auto-layout : l'instance se retrouve sous le pied de page | `remplacer.js` met l'instance en absolu avant de la positionner ; vérifier en capture qu'il est à droite du bloc Marianne |
| Une même clé de style a deux valeurs selon le fichier (ex. `focus-525`) | Ne pas se fier à une valeur notée ailleurs : le contrôle de valeur se fait dans le fichier |
| L'audit importe les composants pour tester leur accès : il ajoute des références de bibliothèque au fichier | Sans effet visible ; ne pas présenter l'audit comme strictement en lecture seule |
| Un détachement donne de nouveaux identifiants aux instances qu'il contenait : `remplacer.js` ne les traite pas dans le même passage | Relancer `remplacer.js` (ou l'audit) sur la page après tout détachement |
| Une page non chargée annonce 0 enfant (`figma.root.children[i].children.length`) : on la croit vide et on ne l'audite pas | Toujours `setCurrentPageAsync(page)` puis compter avant de déclarer une page vide |
| Script trop long ou retour trop gros | Une page par appel ; tronquer le retour (déjà fait dans `audit.js`) |

## Mettre à jour les correspondances

- Style : `"styles": {"<8 premiers car. de l'ancienne clé>": "<clé 1.15 complète>"}`.
  Écart de valeur validé par Nicolas : ajouter le préfixe à `"ecarts_acceptes"`.
- Composant : `"composants": {"<préfixe ancienne clé du set ou composant>": ["set" | "comp", "<clé 1.15>"]}`.
- Icône pour les propriétés INSTANCE_SWAP : `"icones_par_nom": {"<nom 1.15>": ["<clé du set>"]}`.
- Style dont la valeur diffère mais que Nicolas veut quand même : `"ecarts_acceptes"`.
- Style à appliquer seulement sur les textes (ex. `BLANC` → `$text-inverted-grey`) : `"styles_sur_texte"`.
- Couleur sans équivalent : `"detacher_styles"` (lien retiré, couleur gardée).
- Composant sans équivalent : `"detacher_composants"`.
- Remplaçant qui dépend de la variante (ex. tag sélectionné) : `"composants_selon_variante"`.
- Logo dessiné à la main : préfixe du style de ses lettres dans `"logos_dessines".styles`.
- Le champ `_note` de `correspondances.json` documente le format de chaque entrée.
- Style vérifié comme à jour mais absent de `cles-a-jour.json` (ex. style Composants JVA) : l'ajouter à `styles_ok`.
