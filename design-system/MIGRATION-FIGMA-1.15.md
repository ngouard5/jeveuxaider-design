# Migration des fichiers Figma vers le DSFR 1.15

Table de correspondance pour nettoyer les fichiers Figma des styles et
composants venant de bibliothèques anciennes ou inaccessibles (DSFR 1.11,
1.14, anciennes bibliothèques JVA). Chaque nouveau cas tranché s'ajoute ici,
pour ne pas avoir à le redemander au fichier suivant.

## Méthode (par fichier)

1. **Enregistrer une version** du fichier avant toute modification.
2. **Audit, sans rien modifier** : un élément est « à migrer » si son style
   ou son composant ne peut plus être importé depuis les bibliothèques du
   fichier. Ignorer les sous-composants internes d'un composant DSFR 1.15
   (« 🚫 / Base », icônes des alertes…) quand ils ne sont pas remplacés
   (pas d'override de composant) : ils viennent avec la bibliothèque.
3. **Remplacer automatiquement** ce qui est dans les tableaux ci-dessous :
   - un style seulement si la valeur 1.15 est identique (couleur, ou taille
     pour un style de texte) ;
   - un composant en gardant ses textes visibles, sa taille, son nom et sa
     visibilité, et en vérifiant que le nombre de textes visibles n'a pas
     changé.
4. **Soumettre les cas nouveaux** à Nicolas, puis les ajouter ici.
5. Vérifier en capture un écran touché, enregistrer une version finale.

**Pièges déjà rencontrés**
- Le DSFR 1.15 a renommé des icônes avec un double tiret (`fr-info` →
  `fr--info`) : le remplacement natif de Figma ne les trouve pas.
- Un élément 1.11 peut se cacher **à l'intérieur** d'un composant 1.15
  (override de composant, ex. « Bloc marque », « Fil d'Ariane - Item »),
  ou dans une propriété d'icône d'un bouton masqué.
- Détacher une instance fait apparaître les anciens styles qu'elle
  contenait : relancer l'audit des styles après un détachement.
- Remplacer un en-tête ou un pied de page 1.11 par le générique 1.15 remet
  le contenu par défaut (« Nom du site / service ») : préférer les en-têtes
  et pieds de page JVA de la bibliothèque Composants JVA.
- Auditer **toutes** les pages, couverture comprise (le pictogramme de la
  couverture portait encore deux anciens styles).
- Une icône peut être référencée par la propriété « 🔄 Icône » d'un bouton
  masqué (ex. « Paramètres d'affichage » dans un en-tête) : chercher aussi les
  valeurs des propriétés de type INSTANCE_SWAP, pas seulement les instances.
- La fenêtre « Missing library » peut garder des entrées fantômes qui ne
  correspondent plus à aucun calque : recharger le fichier.
- Restaurer les textes par position après un remplacement décale le contenu
  quand le nouveau composant a un texte visible en plus (cartes d'organisation,
  champs avec « Description additionnel ») : vérifier en capture et corriger.
- Les propriétés d'icône (INSTANCE_SWAP) de composants 1.15 pointent souvent
  vers d'anciennes versions des icônes (`arrow-line`, `arrow-s-line`,
  `settings`, `fr--warning`, `close-line`, `search`) : les repointer vers
  l'icône 1.15 de même nom et même variante.

**Règles fixées par Nicolas**
- Ne jamais toucher aux composants et styles des bibliothèques iOS (Status
  Bar, TabBar, `BG/…`, `Separator Color/…`, `Labels/…`).
- Pages Archives : ne pas les supprimer ni les vider, garder leur contenu tel quel. (La suppression demandée pour la bibliothèque Composants JVA était un cas particulier.)
- Une couleur sans équivalent : détacher le style en gardant la couleur.
- Un ancien composant JVA : le relier au composant du même nom dans
  Composants JVA s'il existe, sinon le détacher.

## Styles

| Ancien style | Remplacé par (DSFR 1.15) |
|---|---|
| `light/primary/$blue-france-925` | `$blue-france-925` (même valeur) |
| Texte `1.Titres/H5 - XS/Desktop` (ancienne version) | `1.Titres/H5 - XS/Desktop` 1.15 (même taille) |
| `light/…` et `dark/…` (ancien nommage, ex. `light/text/mention-grey`, `light / text / action-high-blue-france`) | Le style `Light/Decisions/…` ou `Dark/Decisions/…` de même rôle, valeur identique |
| Anciennes versions d'un style au nom 1.15 (ex. `$border-default-grey`, `$background-contrast-grey`) | Le style 1.15 du même nom |
| `OLD COLORS JVA API/Bleu JVA`, `JVA PRIMAIRES/BLEU ENGAGE` (#000091) | `$blue-france-sun-113` |
| `Bleu dark` (#070191) | `$blue-france-sun-113` |
| `OLD COLORS JVA API/Dark black` (#111111) | `$text-title-grey` |
| `OLD COLORS JVA API/Grey` (#A7A7B0) | `$text-disabled-grey` |
| `JVA PRIMAIRES/Rouge engagé` (#F95C5E) | `Dark/Options/…/$red-marianne-625 🔒` (valeur identique) |
| `shadow/xl` | `$shadow-lg` |
| `OLD COLORS JVA API/Bleu medium` (#5B71B9), `Bleu light` (#ACB9DB) | Dans un logo : remplacer le logo dessiné par `marque/logo horizontal` (Couleur=bleu, position absolue conservée). Sur une forme décorative : détacher |
| `Shadow/lg`, `shadow/2xl`, `Shadow CTA` | `$shadow-lg` |
| `shadow-md` | `$shadow-md` |
| `shadow / light / overlap` | `overlap` |
| `gray/200`, `Neutrals/6` | `$border-default-grey` |
| `gray/400`, `Neutrals/4`, `…/DEACTIVE`, `OLD COLORS JVA API/Dark grey` | `$text-mention-grey` |
| `Neutrals/2`, `Main Color/Black`, `text/active` | `$text-title-grey` |
| `white`, `BLANC`, `Screen Color/White`, `OLD COLORS JVA API/Blanc` | `$background-default-grey` |
| `Charte/$G400` (#CECECE) | `$grey-850` |
| `JVA PRIMAIRE / Bleu engagé` (#000091) | `$blue-france-sun-113` |
| `light/border/default-grey` (#E5E5E5) | `$border-default-grey` (#DDDDDD, accepté malgré l'écart) |
| Couleurs d'illustration (`Yellow moutarde/…`, `Blue ecume/…`, `Green emeraude/…`, `$orange-terre-battue-…`, `$beige-gris-galet-…`) | Le style 1.15 du même nom, seulement si la valeur est identique |
| `focus-525` | `$focus-525` 1.15 |
| `Primary/2`, `Secondary/2`, `OLD COLORS JVA API/Green`, `Orange`, `Rouge`, `Avatar/…` | Détachés (couleur ou image conservée) |

## Composants

| Ancien composant | Remplacé par |
|---|---|
| Composants DSFR 1.11 au même nom en 1.15 (boutons, tags, onglets, fil d'Ariane, accordéon…) | Le composant 1.15 du même nom et de mêmes propriétés |
| `success`, `fr-info`, `fr-error`, `fr-theme-fill`, `fr-quote` | `fr--success`, `fr--info`, `fr--error`, `fr--theme-fill`, `fr--quote` |
| `checkbox` (icône de succès 16 px dans un message) | `fr--success` (Pleine) |
| `checkbox` (case à cocher) | « Case à cocher riche » (Composants JVA) |
| `task` | « tableau de bord/tache onboarding » (Composants JVA) |
| « Champ - Item » | « Thème clair / Champ de saisie » |
| « Tag - Cliquable » | « Thème clair / Cliquable / Défaut / MD » |
| « _🚫Éléments - Base » utilisé seul comme libellé | « Éléments / Label / Default » |
| `send-mail` | pictogramme `mail-send` |
| « Badge - Nouveauté » | « Thème clair / Nouveau / MD » |
| `nav user item` | « Nav or action / Thème clair / Item » (Composants JVA) |
| `Menu_searchbar` | « Barre de recherche » 1.15 |
| Logos JVA dessinés à la main | `marque/logo horizontal` (Composants JVA) |
| `logo` (opé), `sticker`, `calendrier/navigation/jour` venant d'une ancienne copie | Le composant du même nom dans Composants JVA (`logos campagnes simple` pour `logo`) |
| En-tête / Pied de page 1.11 | En-tête / pied de page JVA de Composants JVA |
| Cartes de documentation « Couleur » (DSFR 1.11) | Détachées |
| « Interrupteur » ancien | « Interrupteur » 1.15 |
| `settings`, `close-line`, « Séparateur - Défaut », « ⚙️ / Détail », « Tag - Non cliquable » SM | Le composant 1.15 du même nom (« Thème clair / Non-cliquable / SM » pour le tag) |
| « Tag - Groupe », « _🚫Éléments - … », « ⚙️ En-tête SM », « ⚙️ Description SM », « Partenaires - Item », « Sélection ligne », « ⚙️ / Badge ou tag / SM », « Thème clair / 🚫 / SM », `Badge - Information`, `Message Fiche`, `Checkbox item`, `Marianne`, `Logo Fresque` | Détachés (pas d'équivalent 1.15 sans ambiguïté) ; leurs tags internes passent ensuite en 1.15 |
| Tags de tri icône seule (40 px) | Tag 1.15 avec icône `add-line` (« + »), texte masqué (validé par Nicolas) |
| Icônes `fr-bold`, `success` imbriquées dans le composant DSFR « Icônes » (barre de mise en forme) | `fr--bold`, `fr--success` (même version), par remplacement de l'icône imbriquée |
| `organisations/card list OLD 1/2` | `organisations/card list` (Composants JVA), textes réordonnés à la main |
| `Bouton - Secondaire` (DSFR ancien) | `Thème clair / Secondaire / MD`, même variante d'icône ; remettre l'icône choisie (propriété « 🔄 Icône ») après le remplacement |
| `Badge - Avertissement` | `Thème clair / Avertissement/ MD` |
| `Tag - Cliquable` (Défaut / Sélectionné) | `Thème clair / Cliquable / Défaut / MD` ; état Sélectionné → `Thème clair / Sélectionné / MD`, variante `Sélectionné=True` |
| Icône `checkbox` (16 px, messages de succès) | `fr--success`, même version |
| Icône `fr-error` | `fr--error`, même version |
| Logo « API Engagement » (bibliothèque Composants API) | À nettoyer dans la bibliothèque Composants API (style « Rouge engagé » interne), pas dans les fichiers qui l'utilisent |

### Ajouts (3e passe Organisations, 17/12/2026)
- `external-link` (ancienne version) dans les pieds de page DSFR 1.15 → `external-link` 1.15 (set cbc98e66…), même variante. Ce sont des surcharges laissées par le remplacement natif : l'audit « remplacements seulement » ne les voit pas, il faut regarder toutes les instances imbriquées.
- `fr--theme-fill` (ancienne version) dans les pieds de page → `fr--theme-fill` 1.15 (91ce3d6f…).
- `light/background/active-inverted` (#FFFFFF, rond des interrupteurs) → `$background-default-grey`. Attention : ce n'est pas `$background-active-blue-france`.
- Instances « cassées » (composant principal introuvable, rendu vide) : impossible à réparer, les signaler à Nicolas.
- **Limite de l'audit « bibliothèque inaccessible »** : il ne voit pas les styles et composants DSFR **1.14** (ou toute autre version encore accessible), car ils s'importent sans erreur et portent les mêmes noms qu'en 1.15. Pour les attraper, comparer la *clé* de chaque style ou composant à celles de la bibliothèque 1.15 (liste blanche), pas seulement tester l'import.
- Méthode fiable : lister toutes les paires (nom, clé) de styles utilisés et comparer les clés à celles renvoyées par `search_design_system` sur DSFR 1.15 (liste de travail : scratchpad `k115list.json`, 417 clés). Les styles v1.2.1 encore accessibles (`light/…`, `shadow-md`) passent sinon inaperçus. Correspondances : `shadow-md` → `Light/Options/shadow/$shadow-md` ; `light/primary/$blue-france-sun-113` → `$blue-france-sun-113`.
- Icônes v1.2.1 `theme-fill` → `fr--theme-fill`, `external-link-line` → `external-link` (Version=Contour). Pour les trouver, chercher les instances par **nom** de composant, pas seulement celles dont l'import échoue.

### Ajouts (Gérer des missions, 2e passe et Archives, 17/12/2026)
- `shadow-md` (v1.2.1) → `$shadow-md` 1.15 **validé par Nicolas malgré l'écart** : l'ancien combine deux ombres noires floues de 16 px (y 8 et y 16), le 1.15 n'en a qu'une de 12 px (y 4), plus légère.
- `shadow / light / raised` → `Light/Decisions/shadow/raised` ; `/shadow/lg`, `Shadow CTA` → `$shadow-lg`.
- `light/accent/$purple-glycine-sun-319` → `Light/Options/Illustration/$color-sun/Default/$purple-glycine-sun-319` ; `light/primary/$red-marianne-main-472` → `$red-marianne-main-472` 1.15.
- Styles de texte 1.15 importés : leur `fontName` peut être illisible. Comparer taille et interlignage seulement, sinon le contrôle de valeur les rejette à tort.
- `Alerte` ancienne (sans propriété Support) → `Alerte` 1.15 en choisissant la variante **par propriétés** (Taille, État, Fermeture identiques, Support=Desktop), pas par nom : sinon on tombe sur la variante par défaut (Erreur, MD, avec fermeture).
- `Bouton - Primaire` (ancien) → `Thème clair / Primaire / MD`, variante choisie par propriétés ; `settings-line` → `settings` 1.15.
- « Éléments - Champ de saisie » ancien → « Thème clair / Éléments - Champ de saisie » 1.15 (74cf047a…).
- **Piège « Champ de saisie » avec label imbriqué** : si le label imbriqué (« Label / Default ») est remplacé avant le champ qui le contient, puis que le champ est remplacé, le label 1.15 se retrouve vide et le texte est perdu. Toujours remplacer le **conteneur d'abord**, relever les textes du label avant, et ne jamais remplacer séparément un élément imbriqué dans une instance qui sera elle-même remplacée.

### Ajouts (Projet Jeunes 16-18 ans, 17/12/2026 — premier fichier traité avec le skill)
- `Dark black`, `text/active` → `$text-title-grey` (écart de nuance accepté).
- `Shadow/lg` → `$shadow-lg` ; `Bleu engagé` (#070191) → `$blue-france-sun-113` (écart accepté).
- `JVA Orange` → `$yellow-moutarde-850` ; **`JVA SECONDAIRES/Jaune` est gardé tel quel** (décision de Nicolas).
- `Archipel` #009099 → `$green-archipel-main-557` ; `Archipel` #34bab5, `Bleu light`, `Secondary/2` : lien vers le style retiré, couleur gardée.
- `BLANC` appliqué à un texte → `$text-inverted-grey` (sur un fond, il reste `$background-default-grey`).
- Ancienne version de `$background-action-high-blue-france` → la version 1.15 (même couleur).
- Composants → Composants JVA : « Bouton radio riche », « add and delete », « Bloc étape », « tag activité » → « activités ».
- Composants → DSFR 1.15 : `fr-quote` → `fr--quote`, `fr-info` → `fr--info`, `success` → `fr--success`, `fr-bold` → `fr--bold`, flèches `fr-arrow-left-s-first/last` et `arrow-s-line`, icônes réseaux sociaux, `search`, « Message info », « Label ».
- « Message Fiche » : détaché.
- **Piège** : un « _🚫Éléments - Base MD » posé seul dans une rangée de tags (les « Certifs ») a perdu son texte en étant remplacé par « Label ». Ne jamais faire correspondre un `_🚫…` automatiquement : l'inspecter et demander.
- **Piège** : les logos dessinés à la main dans un pied de page en auto-layout se retrouvaient sous le pied de page. Les placer en absolu, à droite du bloc Marianne.

## Ajouts (Participations, 17/12/2026)

| Ancien | Remplacé par | Remarque |
|---|---|---|
| Header Responsable | Composants JVA `navigation/desktop/header/XL`, Variant=Logged In | La 2ᵉ ligne de navigation et « Poster une mission » disparaissent (absentes du composant) |
| Pied de page dessiné à la main | Composants JVA `navigation/desktop/footer`, Type=complet | Celui déjà utilisé par les autres écrans du fichier |
| `checkbox/element/uncheck` (case seule) | DSFR 1.15 Case à cocher, Taille SM, non cochée | Textes masqués, instance réduite à 20 × 20 |
| « Case à cocher - Item » avec libellé | DSFR 1.15 Case à cocher | Libellé remis, « Texte de description additionnel » masqué |
| `_🚫Éléments - Base SM` utilisé comme tag | Tag non-cliquable SM 1.15 | Rendu vérifié en capture |
| « Séparateur - Défaut » | Séparateur 1.15, pris dans un pied de page 1.15 | Le composant n'est pas publié seul dans la bibliothèque |
| « 🔄 Contenu en symbole », bouton « 3 » `_🚫 Base SM` | Détachés | Relancer le remplacement après : les instances détachées changent d'identifiant |
| `Color/Dark Grey 1` | `$grey-925` | Écart accepté |
| `map-pin-2` (ancienne version) | `map-pin-2` 1.15 | |
| Anciennes versions de `$text-active-grey`, `$border-plain-grey`, `$text-default-info`, « LG - Texte article Medium » | Leur version 1.15 | Même nom, autre clé |
| `shadow/sm`, `overlap` (anciens) | `$shadow-sm`, `overlap` 1.15 | Écart de rendu accepté par Nicolas (ombres plus marquées / plus courtes) |
| Pictogrammes `human-cooperation`, `send-mail`, `calendar` (anciens) | Pictogrammes 1.15 `human-cooperation`, `mail-send`, `calendar` | |
| Badges « Erreur » / « Succès » SM, « Tag - Non cliquable » MD, « Alerte », « Pagination - Complète », boutons « Tertiaire SM » / « Secondaire MD » 1.14 | Leur version 1.15 | Pagination : texte remis à la main |
| « Thème clair / Secondaire / MD » et « Thème clair / Champ de saisie » 1.14 seuls (Projet Viviers Collectivités, 18/12/2026) | Même set en 1.15 (`061412c8…`, `e7750fb5…`) | Validé par Nicolas ; textes conservés |
| `_🚫Éléments - Interrupteur - Seul` | « Thème clair / 🚫 / Interrupteur » 1.15 | |
| `_🚫Éléments - Liste de liens`, `Marianne`, `Logo partenaire`, `Base LG`, `Base MD` seuls (pieds de page dessinés à la main, page Archives) | Détachés | |
| Styles internes aux composants 1.15 (badges, alerte, tertiaire) | Considérés à jour (`styles_ok_prefixes`) | Leur clé diffère de celle du style 1.15 publié |

## Ajouts (Landing Pages – SEO, 17/12/2026)

| Ancien | Remplacé par | Note |
|---|---|---|
| `JVA PRIMAIRES/BLEU ENGAGE` (#000091) | `$blue-france-sun-113` | Même couleur |
| `Blanc`, `White`, `OLD COLORS Blanc` (#ffffff) | `$background-default-grey` ; sur un texte `$text-inverted-grey` | |
| Ombre `Shadow CTA` (4 px, flou 10, 10 %) | `$shadow-md` | Écart accepté |
| `OLD COLORS Dark grey` / `Dark black` (autres versions) | `$text-mention-grey` / `$text-title-grey` | Écart accepté |
| `light/text/inverted-blue-france` | `$text-inverted-blue-france` | |
| Ancien deck de slides : `jva` (#1e0097), `Corps de texte`, `Orange`, `Green`, `Body Copy`, `Shadow CTA`, `/shadow/lg` | Lien vers le style retiré, apparence gardée | |
| Icônes `menu-fill`, `arrow-line` d'une ancienne version | `menu-fill`, `arrow-line` 1.15 | |
| `JVA AUTRE/Bleu light logo` | À corriger dans Composants JVA (« marque/logo carré »), puis publier | Interne au composant de bibliothèque |

## Ajouts (Landing Pages – SEO, page Archives – Écrans, 18/12/2026)

| Ancien | Remplacé par | Note |
|---|---|---|
| Fil d'Ariane – Complet, Accordéon – Desktop, Onglet – Item, Pagination (numéro, incrément), autre version du Tag non cliquable | Leur version 1.15 | Textes gardés |
| `shadow-md` / `shadow/xl`, `shadow/2xl` | `$shadow-md` / `$shadow-lg` | Écart accepté |
| `dark/text/mention-grey` | `Dark/…/$text-mention-grey` 1.15 | Décision de Nicolas |
| Pictogramme `environment` (ancien) | `environment` 1.15 (bibliothèque Pictogrammes) | Il existe bien en 1.15 |
| Badge Nouveauté, tag activité | « Nouveau MD » 1.15, « activités » (Composants JVA) | |
| `light/border/default-grey`, `light/background/warm-neutral`, `Bleu dark` | `$border-default-grey`, `background-warm-neutral` JVA, `$blue-france-sun-113` | Écarts acceptés (bloqués par le contrôle de valeur, appliqués par nom) |
| Couleurs sans équivalent (`Base/Grey-30`, `Grey-85`, `Neutral/90`, `Color 3/4`, `Text Color`, `Primary Grey`, `OLD Grey`…) | Lien vers le style retiré | |

## Ajouts (Alertes de missions, 18/12/2026)

| Ancien | Remplacé par | Note |
|---|---|---|
| `task` | `tableau de bord/tache onboarding` (Composants JVA) | |
| `checkbox` (cases à emoji) | « Case à cocher riche » (Composants JVA) | Emoji conservé (déc. 2026) : activer d'abord la propriété « Show icon », puis écrire le texte du calque « 🗣 » (masqué, il n'existe pas avant). Charger les polices par segments (`getStyledTextSegments`), la police est « mixte ». Fichier Quiz : 285 cases remplacées |
| Pictogrammes `national-identity-card`, `map` (version antérieure à la 1.14) | Le pictogramme 1.15 du même nom | Fichier Quiz |
| « Thème clair / Bouton radio - Item », « Thème clair / Primaire / LG » (anciens) | Le composant 1.15 du même nom | Fichier Quiz |
| « Séparateur - Défaut » (ancien) | `Séparateur - Défaut` 1.15 (`5cd7a57d…`) | L'ancienne entrée de la table pointait vers une clé qui ne s'importe plus |
| « Thème clair / 🚫 / SM » (racine) | Détaché | Règle déjà notée plus haut, ajoutée par clé |
| `URL Bar/Pro`, `Bottom Bar Light`, textes `Body/Regular` et `Callout/Regular` | Non touchés (iOS) | Regex iOS des scripts étendue à `URL Bar`, `Search Bottom`, `Home bar` |
| Style `black` (#000) | `$text-title-grey` | Décision de Nicolas ; écart de valeur accepté (Archives) |
| Bouton flottant | `bouton/flottant` (Composants JVA) | |
| `accordeon title` | Détaché | |
| `Screen Color/White` | `$background-default-grey` ; sur un texte `$text-inverted-grey` | |
| `$yellow-tournesol-sun-407` (ancienne version) | Sa version 1.15 | Même nom, autre clé |

## Ajouts (Projet France TV, 18/12/2026)

| Ancien | Remplacé par | Note |
|---|---|---|
| `Green emeraude/950 hover` (#77EDA5) | `$green-emeraude-950-hover` 1.15 | Même valeur |
| `0.Titres alternatifs/LG/Mobile`, `SM/Mobile` | — | Déjà en 1.15 (clés ajoutées aux styles à jour) |
| `JVA PRIMAIRES/Rouge engagé`, `JVA AUTRE/Bleu light logo`, `Bleu medium logo`, `Thématiques couleurs website/JVA SECONDAIRES/Bleu ciel` | Gardés tels quels | Décision de Nicolas. Les trois « logo » sont internes au composant `marque/logo carré` (Composants JVA), pas des logos dessinés : à corriger dans la bibliothèque |

## Ajouts (Inscription et connexion, 18/12/2026)

| Ancien | Remplacé par | Note |
|---|---|---|
| `light / background / active-blue-france`, `light / text / inverted-grey`, `light / border / default-grey` (noms avec espaces) | `$background-active-blue-france`, `$text-inverted-grey`, `$border-default-grey` 1.15 | Même valeur |
| `yellow-moutarde-850` (version sans `$`) | `$yellow-moutarde-850` 1.15 | Même valeur |
| `Dark/…/$green-emeraude-main-632` (dans un fichier clair) | `Light/…/$green-emeraude-main-632` | Même valeur (#00a95f) |
| `Thème clair / Champ de saisie - Groupe` (1.14) | Même composant en 1.15 | |
| `Thème clair / Éléments / Message de formulaire / Information` (1.14) | Même composant en 1.15 | |
| `Icônes` (ancienne bibliothèque, clé 1f725248) | `Icônes` 1.15 (propriété Taille) | Apparaît après le détachement de `accordeon title` |
| `fr-capslock` (propriété d'icône) | `fr--capslock` 1.15 | |
| Styles Tailwind (`gray/200`, `gray/300`, `gray/500`, `gray/900`, `white`, `indigo/700`, `text-sm/leading-5/font-normal`) | Lien vers le style retiré | Décision de Nicolas, pages Archives |
| `light/background/active-inverted` | Gardé | Style utilisé par le composant Interrupteur 1.15 lui-même (ajouté aux styles à jour) |
| Champ mot de passe « Thème clair » personnalisé (propriétés Chiffres, Afficher le mot de passe…) | Remplacement vers `Champ de saisie` demandé, **annulé par le script** | Le texte « Afficher » n'a pas de place dans le composant 1.15 : laissé tel quel (1 par page d'Itérations Double authentification) |
| `_🚫Éléments - Action` (masqué ×22), `_🚫Éléments - Base SM` (« Renvoyer le code » ×8) utilisés seuls | Laissés | Décision en attente : Nicolas ne les a pas localisés |

## Ajouts (Recherche inversée, 18/12/2026)

Ces décisions remplacent les lignes plus anciennes sur le même sujet (`Badge - Information`, `Checkbox item`, `OLD COLORS JVA API/Green` et `Rouge`).

| Ancien | Remplacé par |
|---|---|
| `Badge - Information` | `Thème clair / Information/ MD` (plus détaché) |
| `Badge - Nouveauté` | `Thème clair / Nouveau/ MD` |
| `Checkbox item` | `Thème clair / Case à cocher - Item` 1.15, Taille SM, état repris de `Checked` ; le libellé va dans « Libellé » (les noms de textes diffèrent, `remplacer.js` apparie dans l'ordre) |
| `fr-error` isolée | `fr--error` |
| `OLD COLORS JVA API/Green` et `/Rouge` | **Conservés tels quels** (décision de Nicolas), déclarés à jour dans `cles-a-jour.json` |
| `dark/primary/$blue-france-200`, `dark/neutral/$grey-1000` | Leurs équivalents Dark 1.15 |
| `light/text/action-high-blue-france`, `light/border/action-high-blue-france`, `light/background/contrast-info`, `light/text/default-info`, `light/text/disabled-grey` | Leur équivalent `Light/Decisions/…` 1.15 |
| `Main Color/White`, `Other / White` | Comme `white` : fond `$background-default-grey`, texte `$text-inverted-grey` |
| `light/system/$error-425`, `$success-425` (sur texte) | `$text-default-error`, `$text-default-success` |
| `Snow / Lightest` (#f6f7f7) | `$background-alt-grey` (#f6f6f6), écart accepté |
| `shadow-sm` | `shadow/raised`, écart accepté |
| `Neutrals/6` (2e clé) | `$border-default-grey`, écart accepté |
| `gray/200`, `Grey / Lighter`, `Snow / Lighter` | Détachés (couleur gardée) |

Piège : une entrée de `composants_selon_variante` seule ne suffit pas, il faut aussi l'entrée `composants` (le script écarte sinon l'instance).
