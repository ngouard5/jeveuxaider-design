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

**Coût** : une session neuve par fichier (`/migration-figma-dsfr <lien>`), jamais à la suite
d'une longue conversation. Chaque appel renvoie tout l'historique : c'est le premier poste de coût.

1. `create_session`, puis lister les pages en les chargeant (une page non chargée annonce 0 enfant) :
   un seul `use_figma` qui fait `await page.loadAsync()` sur chaque page et rend `id | nom | nombre de nœuds`.
2. `save_file_version` : « Avant nettoyage DSFR 1.15 (Claude) ».
3. `python3 scripts/preparer.py charger` → coller dans `use_figma` (une fois par fichier).
   Il range la table et les styles à jour dans le fichier : les autres scripts les y relisent.
   S'il est trop long : `charger ok` puis `charger map`.
4. **Contrôle rapide**, une page par appel, tous en parallèle, pages non vides seulement :
   `python3 scripts/preparer.py controle <page_id>`. Il ne rend que des nombres par élément.
   - Tout à zéro : la page est propre, on n'y touche pas.
   - Tous les éléments déjà dans `correspondances.json` (`python3 scripts/trier.py` sur les retours,
     ou lecture directe des préfixes) : passer à l'étape 6.
   - Des cas nouveaux : étape 5.
5. **Cas nouveaux seulement** : `preparer.py audit <page_id>` pour le détail (valeurs, exemples),
   puis **une seule liste** à Nicolas avec le remplaçant proposé. Style 1.15 de même rôle et de même
   valeur (via `search_design_system` avec `includeLibraryKeys` DSFR 1.15) : l'ajouter sans demander.
   Après mise à jour des JSON : relancer `charger`.
6. **Passe complète**, une page par appel, en parallèle : `preparer.py passe <page_id>`.
   **Moins cher** : `preparer.py charger passe` (une fois, range le script dans le fichier), puis
   `preparer.py passe-court <page_id>` (appel de 3 lignes, même retour). Relancer `charger passe`
   après toute modif de `remplacer.js` ou `controle.js`, et `charger map` après toute modif des JSON.
   Repli si `new AsyncFunction` est un jour bloqué : `passe` classique.
   Remplacement puis contrôle dans le même appel : `fait` (ce qui a été changé, `annules`,
   `textes_a_verifier`, `echecs`, `ecarts`) et `reste` (le contrôle après coup). Si `reste` n'est
   pas vide et que tout y est couvert, relancer `passe` une fois (un remplacement peut révéler
   des surcharges cachées). Un écart n'est jamais appliqué de force.
7. **Une capture**, seulement si des logos ou des tags ont été remplacés.
8. `save_file_version` : « Nettoyage DSFR 1.15 terminé (Claude) ».
9. Nouveaux cas tranchés : dans `correspondances.json` **et** `MIGRATION-FIGMA-1.15.md`.
   Bilan court en français.

Ne jamais réécrire un script à la main dans `use_figma` quand `preparer.py` en fournit un :
c'est ce qui faisait exploser le coût. Ne jamais alléger la table de correspondance d'un script :
les surcharges cachées n'apparaissent qu'après remplacement de leur conteneur.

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
| Remplacer `checkbox` par « Case à cocher riche » (noms de calques différents : `Traduction`→`Label`, `🗣`) | Créer l'instance (Version Default/Checked), `setProperties({'Show icon#1025:0': true})` AVANT de chercher le calque `🗣`, puis copier libellé et emoji ; polices via `getStyledTextSegments` (fontName « mixte »). Rien n'est perdu. Reprendre la largeur (FILL/FIXED) : en largeur fixe étroite, un mot long peut se couper |
| Après un remplacement, des calques imbriqués changent d'identifiant : un script qui parcourt `findAll` puis modifie peut échouer sur « node does not exist » | Collecter les identifiants d'abord, puis relire chaque nœud avec `getNodeByIdAsync` en ignorant ceux qui ont disparu |
| Un `_🚫Éléments - …` utilisé seul (catégorie `racine`) mappé vers un composant 1.15 : texte perdu, irrécupérable | Ne jamais l'ajouter à `composants` : l'inspecter et le soumettre à Nicolas |
| Logo dessiné à la main dans un pied de page en auto-layout : l'instance se retrouve sous le pied de page | `remplacer.js` met l'instance en absolu avant de la positionner ; vérifier en capture qu'il est à droite du bloc Marianne |
| Logo dessiné dans un groupe sans « logo » dans son nom (ex. « Group 12 » : `JVA`, `By RC`, `GOUV`) : `reste` signale encore `Bleu medium` | Renommer le groupe en « Logo JVA » puis relancer la passe |
| Une même clé de style a deux valeurs selon le fichier (ex. `focus-525`) | Ne pas se fier à une valeur notée ailleurs : le contrôle de valeur se fait dans le fichier |
| L'audit importe les composants pour tester leur accès : il ajoute des références de bibliothèque au fichier | Sans effet visible ; ne pas présenter l'audit comme strictement en lecture seule |
| Un détachement donne de nouveaux identifiants aux instances qu'il contenait : `remplacer.js` ne les traite pas dans le même passage | Relancer `remplacer.js` (ou l'audit) sur la page après tout détachement |
| Une page non chargée annonce 0 enfant (`figma.root.children[i].children.length`) : on la croit vide et on ne l'audite pas | Toujours `setCurrentPageAsync(page)` puis compter avant de déclarer une page vide |
| Script trop long ou retour trop gros | Une page par appel ; tronquer le retour (déjà fait dans `audit.js`) |
| Grosse page (~11 000 nœuds) : la passe échoue avec `null`, `[unsupported type]` ou « out of memory » dans `findAll` | Lancer le script rangé (`passe`) sur chaque section ou cadre de premier niveau (`new AF("page", raw)(section)`), 3 à 8 par appel ; puis `controle` sur la page entière, qui passe |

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
