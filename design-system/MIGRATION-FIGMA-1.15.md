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

## Ajouts (Messagerie, 18/12/2026)

| Ancien | Remplacé par |
|---|---|
| `dark/primary/$blue-france-625`, `dark/accent/$green-emeraude-moon-753`, `light/artwork/major-blue-france`, `light/accent/$orange-terre-battue-950` | Leur équivalent 1.15 (même valeur) |
| `/shadow/base` (2 clés), `gray/500` | Détachés (couleur ou ombre gardée) |
| `white` | Fond `$background-default-grey`, texte `$text-inverted-grey` |
| `Accordéon - Desktop` (autre clé), `Séparateur - Défaut - 0px`, `Champ - Item` | `Accordéon - Desktop`, `Séparateur - Défaut - 0px`, `Thème clair / Champ de saisie` 1.15 |
| `fr-quote` | `fr--quote` |
| `Badge - Personnalisé` (clé `074ee7b3`) | `Thème clair / Personnalisable/ MD` 1.15 (plus détaché ; l'autre clé `a7f61395`, 22×22, reste détachée) |
| `Thème clair / Tertiaire / MD` (v1.14) | Même composant en 1.15 |

Déclarés à jour dans `cles-a-jour.json` : `cd790269`, `4ea50e41`, `49dcf721`, `d0ad6e5b`, `d96571ab` (styles 1.15 absents de la liste).

Cas en attente (Messagerie) :

| Élément | Situation |
|---|---|
| `icons/tag` (icône d'un tag « Libellé tag », ×4, Itérations) | Aucune icône « tag » dans le DSFR 1.15 ; la bibliothèque « Icônes bonus » en propose une. Laissée en place |
| `_🚫Éléments - Base` utilisé seul (×4, Archives) | Non touché : le texte serait perdu |

Piège : un texte vide dont la police n'est pas chargée fait échouer `remplacer.js` (`getRangeAllFontNames`) ; corriger à la main avec `loadFontAsync` puis `setTextStyleIdAsync`.

## Ajouts (Admin - Statistiques, 18/12/2026)

| Ancien | Remplacé par |
|---|---|
| `light/background/flat-error` (a8b74f6d) | `$background-flat-error` |
| `shadow / light / overlap` (5abd9504) | `Light/Decisions/shadow/overlap` |

Déclarés à jour dans `cles-a-jour.json` : `b5b10026`, `e34db7bf`, `fec2526c`, `17a741be`, `d7c56b18`, `4e71fe71`, `c02cddec`, `2e10b114` (styles 1.15 absents de la liste).

**Tableau « Colonne » (v1.14) : refait à la main, pas de correspondance par clé.** Le composant `Colonne` (colonne complète : titre + cellules empilées) et `Cellule - Titre` / `Cellule - Donnée` n'existent plus en 1.15, qui n'a que des cellules séparées. Le tableau se reconstruit : lignes en auto-layout, une instance de `Thème clair / Cellule en-tête / Colonne / MD` (1 donnée) pour l'en-tête, `Thème clair / Cellule donnée / MD` pour les lignes.
- « 1 donnée » pour un texte simple ; « 2 données à la verticale » pour e-mail + mention, avec `Donnée 1` en `Type=Titre` (par défaut c'est un badge d'alerte) et `Donnée 2` en `Type=Texte`.
- Largeurs de colonnes fixées par instance ; chaque cellule en `layoutAlign=STRETCH` pour que la ligne prenne la hauteur de la plus haute.
- Les textes des cellules ne passent à la ligne qu'après : `textTruncation=DISABLED`, `textAutoResize=HEIGHT`, et `layoutSizingHorizontal=FILL` sur toute la chaîne de calques jusqu'à l'instance de cellule (sans ça le texte reste étroit et se coupe).
- Cellule d'action (bouton « … ») : le DSFR 1.15 n'a pas de cellule « bouton » utilisable en instance (on ne peut pas ajouter d'enfant dans une instance) ; le cadre de l'ancienne cellule est cloné tel quel.
- Rendu différent de l'ancien : texte centré verticalement, couleur de texte standard (l'ancien « mention » en gris disparaît pour l'organisation).
- Les styles `99de0cc9`, `8636ef5c`, `206cce40`, `bf478bb0` apparaissent dans les cellules 1.15 : ils viennent de la bibliothèque, à ne pas corriger.

## Ajouts (Landing Pages – Opé, 18/12/2026)

| Ancien | Remplacé par |
|---|---|
| `JVA PRIMAIRES/BLEU ENGAGE` (3532468a) | `$blue-france-sun-113` |
| `JVA PRIMAIRES/Rouge engagé` (9a51e20a, 11e3a528) | `$red-marianne-625` |
| `BLANC` (35449b5f, 2f38e94c) | `$background-default-grey` (`$text-inverted-grey` sur les textes) |
| `light/border/default-blue-france` (f0ae6c7e) | `$border-default-blue-france` |
| `light/artwork/minor-blue-france` (d94ee593) | `$artwork-minor-blue-france` |
| `light/background/alt-blue-france` (94ac305e) | `$background-alt-blue-france` |
| `light/system/$info-425` (0df335f3) | `$text-default-info` |
| `$artwork-major-blue-france` v1.14 (77669ef8) | `$artwork-major-blue-france` 1.15 |
| `checkbox` (1f63d841) | Case à cocher riche (comme les autres checkbox) |
| `Pagination - Incrément` (97b9810e) | `Pagination - Incrément` 1.15 |
| `Onglet - Complet` (2e3ccd53) | `Onglet - Complet` 1.15 |

**Couleur sans équivalent, lien retiré, couleur gardée :** `JVA SECONDAIRES/` (Bleu ciel, Bleu ciel light, Corail clair, Crème, Vert peps), `JVA AUTRE/Bleu medium logo` et `Bleu light logo`, `Thématiques couleurs website/Coopération`, `FRESQUE/clair`, `OmbreJVA`, `gray/900`, `dark/primary/$blue-france-100`, un `BLANC` à deux fills (d31d7594).

**`CharteMarqueEtat/…` conservé** (bibliothèque JVA Adds & Kits COMM, déclarée à jour). Exceptions déjà décidées avant : Archipel `429d0d0c` détaché, `9ce3a8db` mappé.

Déclarés à jour dans `cles-a-jour.json` : `aabcce28`, `4110c932`, `3198a866`, `8706fc67`, `e6ee4fa3`, `c6deb3e1`, `08e995ed`.

**Décisions du 18/12 (suite) :**
- `Carte - JVA` (c2232a5b) : détaché.
- `Bouton - Tertiaire` (e9d81393) → `Thème clair / Tertiaire / SM, MD ou LG` selon la taille.
- `Lettre d'information & réseaux sociaux` (5f4e076e) → `Thème clair / Desktop` ou `/ Mobile` selon `Support`.
- `Badge - Nouveauté` (13ed129e) → `Thème clair / Nouveau / MD`.
- `fr-quote` (158ed5d9), `city-hall` (bc0a334b), `building` (e2e4377f) → équivalents 1.15.
- `JVA SECONDAIRES/…` : conservés (déclarés à jour). Les liens avaient été retirés par erreur avant cette décision sur Décembre ensemble, La tournée d'été, Février et Septembre : couleurs gardées, plus de lien de style.
- `Pied de page - Complet` (46fa49c8) → `Thème clair / Desktop / Pied de page` ou `/ Mobile/ Pied de page` : **le remplacement est annulé par le script**, car le composant 1.15 n'a pas les calques de texte de l'ancien (liens de navigation). Instance laissée telle quelle.

**Décisions du 21/12 :** remplacer les styles restants par des couleurs DSFR, même avec un écart de valeur.
- `light/border/default-grey` (95ad8c6f, #e5e5e5) → `$border-default-grey` (#dddddd) : écart accepté.
- `light/decisions/artwork/decorative-blue-france` (5d344eb8, #cacafb) → 1.15 (#ececfe) : écart accepté.
- `light/accent/$brown-caramel-925` (967e26cb) → `Light/Options/Illustration/$color-925/Default/$brown-caramel-925` (7e7436c2).
- `Thématiques couleurs website / Bénévolat compétences` (6ff7b15b, #006a6f) → `$green-archipel-sun-391` (même valeur).
- `JVA PRIMAIRES/Vert engagé` (1d1162bb, #21ab8e) : conservé, c'est une couleur JVA (déclaré à jour).
- Déjà en 1.15, déclarés à jour : `$green-menthe-975` (95819ec3), `$green-menthe-850` (083ab0c9), `$green-archipel-sun-391` (41708f68), `$brown-caramel-925` (7e7436c2).

**Encore à décider :** `_🚫Éléments - Exemple de logo horizontal`, `Pied de page - Complet`, composants d'Archives (`france-localization`, `Logo partenaire`, `Mentions - Item`, `Titre`, `Séparateur - Défaut` c3d76764).

## Ajouts (Profil bénévole, 21/12/2026)

- Même nom, autre version → style 1.15 de même valeur : `$text-title-grey` (e6fc8254), `$purple-glycine-sun-319` (8403298d), `$background-overlap-grey` (4c531110), `shadow/overlap` (c388f0f0), `1.Titres/H5 - XS/Mobile` (5d8b1e1e).
- Déjà en 1.15, déclarés à jour : `$orange-terre-battue-925-active` (7cdfaa54), `$background-open-blue-france-hover` (846d4521).
- `Charte/$G400` autre version (5b2fa5cf, #C4C4C4) → `$grey-850` (#CECECE) : écart accepté par Nicolas.
- `Séparateur - Défaut - 0px` ancien (a61875bb), pièce de cartes détachées → `Séparateur - Défaut - 0px` 1.15.
- Styles iOS ajoutés à la liste à ignorer : `System Background/Light/Primary`, `Body/Regular`, `Default/SystemGray/02/Light`, `Title2 / Regular`, `Default/Regular/Callout`, `Default/SystemBlue/Light`, `Title3/Regular`, `Title3/Bold`. `ActionSheet` (iOS) laissé tel quel.
- Logo JVA dessiné dans un groupe sans « logo » dans son nom (« Group 12 » : vecteurs `JVA`, `By RC`, `GOUV`) : le script ne le voit pas. Renommer le groupe en « Logo JVA », puis relancer la passe.
- **Encore à décider :** `_🚫Éléments - Action` (42c96d27, 2 instances masquées et vides dans des cartes détachées). Nicolas a demandé de remplacer, mais il n'existe pas d'équivalent 1.15 publié : laissé tel quel.

**Correctifs de `remplacer.js` :** une chaîne vide faisait échouer `getRangeAllFontNames(0, 1)`, et le style n'était pas appliqué. Le script charge maintenant `fontName`. Une clé présente seulement dans `composants_selon_variante` (ex. `external-link-line`) était ignorée : elle est maintenant prise en compte.

## Ajouts (Notifications, 21/12/2026)

- `dark/border/plain-error` (cd67e5ad, #FF5655, `$error-625`) → `Dark/Decisions/Border/$border-plain-error` 1.15 (6f80fdb0), même valeur. Utilisé sur les pastilles « non lu » des notifications.

## Ajouts (Modérer des organisations, 21/12/2026)

- Même nom, autre version → style 1.15 de même valeur : `light/accent/$yellow-moutarde-925-active` (892c7dce, #dfb135) → `$yellow-moutarde-925-active` (15bfe1b7) ; `light/accent/$yellow-tournesol-950-hover` (2c0bfc8c, #fbd335) → `$yellow-tournesol-950-hover` (8c257c0c).
- Déjà en 1.15, déclaré à jour : `$green-emeraude-925-hover` (58d59418).
- Composants anciens de même nom → leur version 1.15 (validé par Nicolas) : `Tuile / Thème clair / ⚙️ / Contenu / Desktop, Mobile / Horizontale / SM` (cbf97547), `Mise en avant` (08172a37), `Thème clair / Desktop / Pied de page` (ede755a1, contenu JVA conservé à l'identique).
- `_🚫Éléments - Base - Titre + Description` (74e03c50) utilisé seul : détaché.

## Ajouts (Projet France Travail, 21/12/2026)

- Composants d'une ancienne bibliothèque inaccessible → même nom en 1.15 (règle « même nom ») : `Thème clair / 🚫 / Interrupteur` (5324b430), `Message de formulaire / Information` (bb8f5c4a), `Desktop/Barre de navigation - Complète` (4a64ff64), `Tuile / … / Zone de précision / SM` (d7910a46), `Carte / … / Zone d'action / SM/Détails + Icône` (271ec774), `Thème clair / Primaire / LG` (0741f254), `Fil d'Ariane - Complet` (f595cd5a), `Éléments / Label / Default` (df67e361), `Éléments - Champ de saisie` (0f818352), `Onglet - Groupe` (2f6ed3fa), `Lien` (4c8168f3), icône `settings` (73322a34). Aucun texte perdu, aucun remplacement annulé.
- Styles anciens (`active-inverted` 2dc3a4f9, `$red-marianne-425` dc69f275, `border/plain-grey` 3816bd36, `$red-marianne-main-472` 4703a926) : ils n'existaient que dans les interrupteurs et les « Champ - Item ». Ils ont disparu avec le remplacement de ces composants, donc rien à ajouter à la table.
- `_🚫Éléments - Base` (5c8ebe55) posé seul comme libellé « Situation * » (×3, dans des cadres « Champ - Item » détachés) → `Éléments / Label / Default` 1.15, validé par Nicolas. Remplacé un par un, sans l'ajouter à `composants` : texte et largeur vérifiés. Ce sont ces libellés qui laissaient `light/text/label-grey` et `light/text/mention-grey` dans « Missing libraries ».
- `light / text / action-high-blue-france` encore listé dans « Missing libraries », absent de tout calque et de tout composant : surcharge fantôme, laissée (règle de Nicolas).

## Ajouts (Divers, 21/12/2026)

- Déjà en 1.15, déclarés à jour (couleurs d'illustration de la page Accessibilité) : `$pink-macaron-925` (65284b11), `-975` (29a97db6), `-950` (8d757697), `-sun-406` (e03f2675), `$pink-tuile-sun-425` (cbd20212), `$green-archipel-950` (0765c938), `$blue-cumulus-sun-368` (211e8c1c), `$blue-ecume-sun-247` (4052e1bc), `$purple-glycine-main-494` active/hover (7bf06a5d, d2d75cce), `$purple-glycine-sun-319` active/hover (cf00aa02, 9fbfa210), Dark `$purple-glycine-main-494` (8e5cadb0, 697eb65d, b74cfe0d), Dark `$purple-glycine-moon-630` (77fce3af, 2466fd71, 357c81d6).
- `Thématiques couleurs website/JVA SECONDAIRES/Corail clair` (56af4a5f) : conservé, comme les autres `JVA SECONDAIRES/…`.
- Même rôle, même valeur → style 1.15 : `dark/decisions/border/default-grey` (d6f8f4bf) → `Dark/…/$border-default-grey` ; `dark/decisions/text/mention-grey` (c8040235) → `Dark/…/$text-mention-grey` ; `light/accent/$yellow-tournesol-950` (8d609e51) → `$yellow-tournesol-950` ; `light/text/mention-grey` (747b3af1) → `$text-mention-grey` ; `1.Titres/H6 - XXS/Desktop` (b7a8947a) → 1.15 ; `JVA PRIMAIRES/BLEU ENGAGE` (9ed70123) → `$blue-france-sun-113` ; effet `overlap` (d18b9b12) → `overlap` 1.15 (écart accepté, comme les autres `overlap`).
- Règle « même nom » → 1.15 : `Thème clair / Primaire / LG` (076e87f3), `Thème clair / Secondaire / LG` (e7bcfaf2), `Thème clair / Nouveauté/SM` (02a76b68 → `Nouveau / SM`), `Thème clair / Personnalisé/MD` (0d1e255a → `Personnalisable/ MD`), `Barre de recherche` (7369084e), `Desktop/Barre de navigation - Lien seul` (7d62f37d), `Séparateur - Défaut - 0px` (03d6ab8f), `Tag - Cliquable` (5ee7dda5, même règle de variante que 39db8e18), `🚫 / 16:9` (09529ef7, propriété d'image), icônes `search` (40861967), `arrow-s-line` (6e72df13), `calendar-event`, `bookmark`, `time`.
- Composants JVA : `Bloc étape` (c5dc32f8) et `radio button riche` (6c7277ba → `Bouton radio riche`).
- Détachés (précédents) : cartes `Couleur` (20606657), `Tag - Groupe` (015a401c), `_🚫Éléments - Liste de liens` (45b7ef58).
- **Décisions de Nicolas (21/12)** :
  - `En-tête - Desktop` (0e6aff89) → `Thème clair / Desktop / En-tête` 1.15 ; `Pied de page - Complet` (bcb48cf0) → `Thème clair / Desktop / Pied de page` 1.15. Gabarits vierges : textes conservés, aucun remplacement annulé. **À reprendre après remplacement** : la 1.15 affiche par défaut le logo opérateur, la barre de recherche et le bloc partenaires (masqués dans l'ancien), et passer le bloc marque en « Logo opérateur = sans » remet « Intitulé officiel » : rétablir « République française ».
  - `_🚫Éléments - Contenu` (913eba85) et `- Action` (42c96d27) utilisés seuls : détachés.
  - `Icon` (b84ff560, Calendar outline) → icône `calendar` 1.15, Version=Contour.
  - `card` (c72e9df5, carte radio « recommandé ») → `Bouton radio riche - Animation recommandation` (Composants JVA), 4 textes conservés.
  - `Apple Black/Grey/Blue` (5e8a6abe, 1a02c788, 3deccf78) : ignorés comme les styles iOS.
  - Styles révélés par ces remplacements : `$background-raised-grey` (ddfaffdf), `shadow/raised` (f053bc40), `$background-image` (264edf68) → leur version 1.15.
- Détachés (décision de Nicolas) : `Hand` (7bb583b3, ×9 : image d'emoji ✋ dans des marqueurs de carte masqués, pas d'icône « main levée » dans le DSFR, image gardée), `suggestion item` (772efad3, lignes de suggestion) et `Champ` (07637e84, zone de texte longue) sur LinkedIn. Lien de style retiré, couleur ou ombre gardée : `Neutrals/8` (e4f7df13), `depth/2` (9cba2ff7), `OLD COLORS JVA API/Yellow BG` (b9250090). Fichier Divers entièrement propre.
