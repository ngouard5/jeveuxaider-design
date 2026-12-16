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

## Styles

| Ancien style | Remplacé par (DSFR 1.15) |
|---|---|
| `light/…` et `dark/…` (ancien nommage, ex. `light/text/mention-grey`, `light / text / action-high-blue-france`) | Le style `Light/Decisions/…` ou `Dark/Decisions/…` de même rôle, valeur identique |
| Anciennes versions d'un style au nom 1.15 (ex. `$border-default-grey`, `$background-contrast-grey`) | Le style 1.15 du même nom |
| `OLD COLORS JVA API/Bleu JVA`, `JVA PRIMAIRES/BLEU ENGAGE` (#000091) | `$blue-france-sun-113` |
| `Bleu dark` (#070191) | `$blue-france-sun-113` |
| `OLD COLORS JVA API/Dark black` (#111111) | `$text-title-grey` |
| `OLD COLORS JVA API/Grey` (#A7A7B0) | `$text-disabled-grey` |
| `JVA PRIMAIRES/Rouge engagé` (#F95C5E) | `Dark/Options/…/$red-marianne-625 🔒` (valeur identique) |
| `shadow/xl` | `$shadow-lg` |
| `OLD COLORS JVA API/Bleu medium` (#5B71B9) | Pas d'équivalent : remplacer le logo dessiné par le composant `marque/logo horizontal` |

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
