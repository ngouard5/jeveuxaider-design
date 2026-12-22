# Décisions de conception

Arbitrages pris par l'équipe design, à appliquer dans les prototypes, la doc
et les propositions. Une décision ici prime sur le rendu actuel de la prod
quand les deux divergent : le prototype montre la cible, la doc du composant
signale l'écart avec la prod.

Format : date — décision. Pourquoi. Où elle s'applique.

## Vocabulaire

**06/10/2026 — « Participation », jamais « candidature », y compris côté
bénévole.** C'est le terme du produit, des deux côtés de la mise en relation.
S'applique à tout texte d'interface. Voir aussi le lexique de
[`redaction.md`](redaction.md).

## Bénévoles

**06/10/2026 — Ne pas mettre en avant l'annulation d'une participation.** Pas
de lien « Annuler » sur les cartes de participation du tableau de bord. La
carte mène à la messagerie de la participation ; c'est depuis la messagerie
que le bénévole peut écrire à l'organisation et, s'il le faut, annuler.
Exemple : `prototypes/tableau-de-bord-benevole.html`.

**06/10/2026 — Une carte cliquable se signale au repos, pas seulement au
survol.** Chevron › à droite (le même que les lignes « Actions en attente »),
ombre et titre souligné au survol, toute la carte cliquable. Le vrai
`CardParticipationBenevole.vue` ne signale le clic qu'au survol, invisible sur
mobile. Exemple : `prototypes/tableau-de-bord-benevole.html`.

## Création de mission

**04/12/2026 — « Qui peut proposer son aide sur cette mission ? » :
choix obligatoire, sans valeur par défaut.** Trois boutons radio
(DsfrRadioGroup) : tout le monde (à partir de 16 ans), majeurs uniquement
(18 ans et plus), mineurs uniquement (16 et 17 ans). Rien n'est présélectionné :
les organisations ne lisent pas et publiaient des missions ouvertes à tous
alors qu'elles étaient souvent réservées aux majeurs. L'option « mineurs
uniquement » existe surtout pour les missions des cadets de la gendarmerie.
L'interrupteur SNU ne s'affiche que s'il est compatible avec le choix. Un
bénévole connecté ne voit que les missions auxquelles il peut proposer son
aide.

Le résumé de l'étape reprend mot pour mot les libellés des boutons radio,
pour que l'organisation relise exactement ce qu'elle a coché :
« Tout le monde (à partir de 16 ans) », « Majeurs uniquement (18 ans et
plus) », « Mineurs uniquement (16 et 17 ans) ». Pas de « 16-17 ans » (lu
« 16 tiret 17 » par les lecteurs d'écran), pas de « à tous ».

**10/12/2026 — Création de mission : choisir d'abord « Rédiger ma mission »
ou « Partir d'un modèle », à égalité.** Deux cartes de même poids, chacune
avec ses faits, sans badge orange/vert qui favorise une option. « Personnalisez
votre mission » n'est plus un modèle dans la liste. Pour une organisation d'un
réseau, onglets « [Réseau] » (ouvert par défaut, non filtré par domaine) et
« JeVeuxAider.gouv.fr » (filtre par domaines, recherche, pagination de 12). Sans réseau : pas d'onglets, la liste de la plateforme s'affiche directement, avec les mêmes filtres. Un modèle publié depuis moins d'un mois s'affiche en tête de liste (dans chaque onglet, après filtre et recherche) avec le badge DSFR « Nouveau ».
Ce qu'un modèle fige et ce qui reste à compléter s'affiche une seule fois,
en alerte info pleine largeur sous « Choisissez un modèle » (« Le titre, la
présentation et les précisions des modèles ne sont pas modifiables. Vous
aurez la main pour ajouter des informations pratiques. ») : c'est une
règle commune à tous les modèles, la répéter dans chaque aperçu laissait
croire qu'elle variait. Essayé puis écarté : un bloc à deux colonnes juste
sous les cartes de choix, qui se lisait comme un 3e choix. L'aperçu ne
le répète pas (ni bloc, ni cadenas) : titre, domaines d'action et activités
en deux colonnes, présentation de la mission, précisions ; pas d'image ni de
mention d'origine ; « ‹ Modèle n sur N › » pour parcourir sans fermer,
« Utiliser ce modèle ». Pas de bouton « Continuer » en bas de page dans le
parcours modèle : le choix se valide dans l'aperçu. Pas de bouton « Aperçu »
dans l'en-tête à cette étape.
Modale (DsfrModal) ou panneau latéral (BaseDrawer) : à valider avec les dev.
Exemple : `prototypes/creation-mission-choix-modele.html` ; Figma, section
« PROPOSITION — Modèle ou rédaction », node 5881:15427.

**04/12/2026 — Recherche de missions : tags d'âge selon le profil.**

| Tag sur la carte | Mineur connecté | Majeur connecté | Non connecté |
|---|---|---|---|
| Ouverte dès 16 ans | Non | Oui | Oui |
| Réservée aux 16 et 17 ans | Oui | Sans objet (missions masquées) | Oui |

Pour un mineur connecté, la liste est déjà filtrée (comme en prod) : un tag
présent sur toutes les cartes n'informe plus, encombre l'image à côté de
« Idéale pour débuter » et noie le seul tag utile, « Réservée aux 16 et
17 ans ». La réassurance se fait une seule fois, dans le compteur de
résultats (« 4 038 missions ouvertes dès 16 ans »), ce qui signale aussi que
la liste est filtrée selon l'âge. Le filtre « Ouvertes dès 16 ans » reste
proposé aux majeurs (utile aux parents) et aux non-connectés. Le tag
s'écrit « 16 et 17 ans », pas « 16-17 ans ». Maquette :
[Figma, Projet Jeunes 16-18 ans](https://www.figma.com/design/HB1RDrFRlk6iv6YiTNtwOh/Projet-Jeunes-16-18-ans?node-id=3162-23448).

## Statuts

**22/09/2026 — `Terminée` s'affiche en bleu info, comme `Brouillon`.** Aligné
sur Figma. En prod, `Terminée` tombe encore dans le badge rose par défaut (pas
de `case` dans `components/ui/BadgeState.vue`) ; le correctif reste à faire
côté app. Voir `design-system/composants/uibadgestate.html` et
`prototypes/missions-responsable.html`.

## Support et modération

**04/11/2026 — Le bouton qui confirme une action irréversible nomme l'action.**
« Fusionner les doublons » sur la page, « Confirmer la fusion » dans la modale
(Figma, 05/11/2026), jamais « Confirmer » ou « Valider » seul. Exemple :
`prototypes/fusion-doublons-organisations.html`.

**04/11/2026, revu le 10/11/2026 — Date d'inscription d'une organisation sans
l'heure.** « Inscrite le 4 mars 2021 » (et non « Créée le ») ; l'heure n'aide pas à départager des doublons. Exemple :
`prototypes/fusion-doublons-organisations.html`.

**04/11/2026, revu le 05/11/2026 — Fusion de doublons : une carte homogène
qui nomme les responsables.** Les référents vont pouvoir fusionner. Ils
doivent avoir l'accord des responsables avant, donc la carte montre leurs
noms, pas un compteur. Carte : numéro, date de création et badges sur la
première ligne, une ligne de tags d'identité (RNA, SIRET, ville, les « NC » en gris
pour repérer ce qui manque), un séparateur, une ligne de tags d'activité
(responsables, missions, participations), y compris dans la liste. Essayé le
05/11/2026 : en-tête sur une ligne et activité en texte gris, abandonné. On a
essayé de ne montrer que les différences et d'ajouter un bilan sur la page :
plus difficile à lire, abandonné. Page de fusion (05/11/2026, croquis de
Nicolas) : les organisations à fusionner forment un groupe lié (cartes
reliées par un pont, badge avertissement « À fusionner et désinscrire »), une flèche
porte ce qui est transféré, cumulé en 3 tags quel que soit le nombre
d'organisations (responsables, missions, participations), puis
l'organisation gardée (badge vert « À garder », sans icône pour ne pas le
confondre avec le statut « Validée » ; « Recommandée » reste bleu info, c'est
un conseil, pas une décision). Badge avertissement (orange) plutôt que rouge : le
rouge DSFR dit « erreur », pas « action prévue ». La liste et la modale
« Changer » restent triées par ancienneté (la gardée en premier) : elles
servent à comparer, pas à montrer le mouvement. Le bilan (qui devient
co-responsable, champs complétés) est dans la confirmation. La plus ancienne est gardée par défaut (référencement),
« Changer » reste possible. Exemple :
`prototypes/fusion-doublons-organisations.html`.

**09/11/2026 — Fusion de doublons : « Garder celle-ci » sur chaque doublon,
plus de modale « Changer ».** La page a deux zones l'une au-dessus de
l'autre, titrées par un badge : « Organisations à désinscrire » (badge
rouge — revu le 09/11, remplace l'orange du 05/11 —, zone en pointillé, cartes grises complètes — identité et activité —
avec « Détails » et « Garder celle-ci », sans badge par carte), une flèche,
puis « Organisation à garder » (badge vert, zone blanche bordée de bleu
clair, carte bleu clair, badge « La plus ancienne », conseil de garder la
plus ancienne). Les tags d'activité de la gardée montrent ce qui arrive,
un « + » par responsable ajouté : « Camille P + Léa F + Karim H + Julie M »,
« 13 missions +7 », « 156 participations +99 ». Une seule appellation dans les textes :
« l'organisation gardée ». Ordre : de la plus récente à la plus ancienne,
dans la liste des doublons comme dans la zone « à désinscrire » (remplace
le tri par ancienneté du 05/11). Figma : 2220:14639. La page de confirmation reprend
les deux zones : « Organisations désinscrites » (badge rouge, cartes sans
activité ni bouton) et « Organisation gardée » (badge vert, carte sans
badge avec les totaux après fusion, sans « + ») ; pas de phrase sous les
badges de zone. Figma : 2239:37020. Explorées puis écartées (maquette de Nicolas
retenue) : flux convergents horizontaux, rail vertical façon graphe de
fusion, barres empilées colorées par organisation, table de fusion champ
par champ — voir `prototypes/fusion-doublons-organisations-pistes.html`.

**09/11/2026 — Détection des doublons : même nom ou même RNA, toujours
avec le même code postal.** Une organisation n'appartient qu'à un seul
groupe : si A et B ont le même nom et B et C le même RNA, A, B et C forment
un seul groupe (la détection ne le fait pas encore, prévu côté technique).
Dans la liste, chaque groupe affiche son critère (tag gris « Même nom » /
« Même RNA », tag et non badge depuis le 10/11/2026) et un filtre permet de les séparer. Quand les noms diffèrent,
le groupe prend le nom de la plus ancienne suivi de « aussi « … » » (au-delà
d'un autre nom : « aussi « ASP Pantin » et 2 autres noms », un groupe RNA
pouvant réunir 4 ou 5 organisations) et chaque
carte affiche son nom sur la ligne de l'id (« #12740 · Solidarité Pantin » ; depuis le
10/11/2026, c'est le seul point médian de l'en-tête de carte : plus de
« · » avant « Inscrite le »).
Essayé puis retiré le 09/11 : tag RNA mis en avant en bleu, phrase « Elle
garde son nom : … » sur la page de fusion (le nom est déjà sur la carte). Erreurs de détection :
« Ce ne sont pas des doublons » sur le groupe, « Retirer du groupe » sur
une organisation quand le groupe en compte 3 ou plus ; les deux sont
ouverts aux référents et aux modérateurs, et le choix est mémorisé pour que
le groupe ne revienne pas. À trancher : le cas « même nom, même code postal,
RNA différents » (probablement deux associations distinctes, à exclure de
la détection) et les organisations sans code postal. Volume des doublons
par RNA inconnu. Exemple : `prototypes/fusion-doublons-organisations.html`.

**04/11/2026 — À la fusion, les champs vides de l'organisation gardée sont
complétés par les autres, jamais écrasés.** Rien n'est perdu : les autres
organisations sont désinscrites, pas supprimées. Hypothèse à valider côté
technique : quels champs exactement (logo, description, site, RNA, SIRET dans
le prototype).

**04/11/2026, simplifié le 09/11/2026 — La confirmation de fusion parle de
l'effet sur les personnes.** Encadré « Ce que ça change pour les
responsables », une seule phrase : « Karim H, Julie M et Léa F deviendront
co-responsables de l'organisation #8743 avec Camille P. Ils resteront
responsables de leurs missions et pourront voir celles des autres. » Plus
de mention des champs complétés ni de l'e-mail dans la modale.
Pas d'alerte orange « irréversible » : un encadré d'information dit qui
devient co-responsable et ce que ça change pour eux. La case confirme
l'accord des responsables (« Les responsables ont donné leur accord pour
cette fusion », sans le nombre), pas seulement qu'ils ont été prévenus. Ils reçoivent un e-mail une fois la fusion
faite.

**07/12/2026 — Fiche mission du back-office : une seule structure, un bloc
d'action selon le rôle et le statut.** En-tête identique pour tous (titre,
badge de statut, « Voir la mission », « Modifier », « … ») ; le menu de statut
de l'en-tête disparaît. Sous l'en-tête, un bloc d'action (DsfrCallout + boutons)
n'apparaît que si le rôle a quelque chose à faire : le référent ou l'admin
valide, envoie un message au responsable (ce qui passe la mission en cours
de traitement, il n'y a pas de bouton « Passer en cours de traitement ») ou
refuse ; le responsable publie son
brouillon, ou voit « 3 participations à traiter » sur une mission validée.
Les changements de statut rares passent par « … ». Pas de « Demander des
modifications » : ce statut n'existe pas dans le circuit. Onglets en pleine
largeur (« Mission », « Notes (n) » pour référents et admins, « Historique ») ;
la colonne d'un tiers de l'onglet « Mission » ne contient que des encadrés
simples, jamais d'onglets (les onglets dans la colonne étroite bloquaient
chaque évolution). Les notes restent dans un onglet : le compteur montre tout
de suite s'il y en a. Les participations se traitent toujours depuis la nav
principale ; la fiche affiche seulement le nombre à traiter et un lien vers la
liste filtrée. Spec : `docs/superpowers/specs/2026-12-07-fiche-mission-par-role-design.md`.
Exemple : `prototypes/fiche-mission-admin.html`.
Ajusté le 09/12 : pas de filet sous l'en-tête, pas d'icônes dans les onglets
ni dans le menu « … », pas d'organisation ni de ville sous le titre.
« Modifier » est caché (pas grisé) sur une mission terminée. Les notes sont
dans des blocs blancs. Encadré « Organisation » : logo, nom + badge de statut,
type juridique — et absent pour le responsable (c'est sa propre organisation).
Encadré « Informations » pour tous les rôles, sans « Publics bénéficiaires »
ni « Adresses », avec une ligne « Rythme » (« Engagement régulier » ou
« Engagement ponctuel »). Le bloc d'action est un DsfrAlert « info »
(fond bleu très clair, bordure, icône info). L'encadré du responsable porte, pour référents et admins,
« Envoyer un message » et, pour l'admin seul, « Mettre hors ligne ses
missions ».
Grille identique à la prod : contenu de 1280px, colonnes 3/5 + 2/5 (gap 32px).
Au défilement, l'en-tête reste collé en haut (comme HeaderActions en prod) et
reprend les boutons du bloc d'action, sauf « Envoyer un message au
responsable » (trop long pour la barre).
L'encadré « Dates » reprend le bloc de la fiche front (dates, durée,
engagement souhaité), centré comme en front, sans visuel, sans logo ni « Je
propose mon aide ». Les places restent dans un encadré séparé (BoxPlace), pour
garder deux « Modifier » distincts (dates / bénévoles), avec le délai de réponse
de l'organisation et l'encart « Trouver des bénévoles » quand il s'applique.
La fiche montre tout ce qui est paramétré : encadré « Visuel » (vignette de
l'image vue par les bénévoles, juste après « Places », avec « Modifier ») et ligne « Mot de motivation »
(obligatoire ou facultatif) dans « Informations ». Encadrés de droite : 24px
de marge intérieure.

**18/11/2026 — La landing Semaine de la Fraternité n'a pas de header.**
La page commence directement par le hero bleu (pas de bandeau
JeVeuxAider.gouv.fr ni de navigation) ; les logos France.tv et
JeVeuxAider.gouv.fr du hero et le footer DSFR suffisent à situer la page.

**11/12/2026 — E-mail « participation validée » (bénévole) : dire de quelle organisation et de quelle mission il s'agit.**

Retour d'un bénévole qui postule à plusieurs endroits : impossible de savoir de quelle association parle le mail avant d'avoir tout lu.
- **Objet** : « Votre participation a été validée par [Organisation] » (préféré à « Participation validée par… », jugé froid).
- **Texte d'aperçu** (preheader) : titre de la mission · date · ville, quand elles sont connues.
- **Expéditeur** : inchangé (« JeVeuxAider.gouv.fr »).
- On garde « Votre participation est validée » en titre : c'est l'information attendue.
- Proposition en cours (Figma, fichier Emails, section « Participation validée ») : carte mission en haut (organisation, titre, quand, où), bloc « Et maintenant ? » avec un seul bouton principal « Écrire à [responsable] », bloc compétences rétrogradé en bouton secondaire, « Félicitations » réservé à la 1re participation.

**11/12/2026 — DsfrAlert : deux tailles, MD et SM.**
- **MD** (par défaut, l'actuel) : message de page, avec un titre et souvent des actions. Padding 24 px, icône 32 px, titre 18/28 gras, texte 16/24, boutons en taille MD (40 px). Exemple : bloc d'action de la fiche mission (« Cette mission attend votre validation »).
- **SM** : information de contexte dans un formulaire ou une liste. Padding 16 px, icône 24 px, texte 14/24, **sans titre ni bouton** (un lien au plus), pour qu'on ne s'en serve pas pour un message important juste parce qu'il prend moins de place. Exemple : « Le titre, la présentation… ne sont pas modifiables » à la création de mission.
- Côté code : prop `size: 'md' | 'sm'` sur `components/dsfr/Alert.vue`, `md` par défaut, sans changer les usages existants. Documenté dans `design-system/composants/dsfralert.html`, à valider avec les dev.

**11/12/2026 — Fiche mission : suivre l'échange avec le responsable pendant la modération.** Complète la décision du 07/12 (le message au responsable passe la mission en cours de traitement ; toujours pas de bouton ni de statut « Demander des modifications »).
- Contexte : environ 15 % des missions validées passent par « en cours de traitement » (incohérence de dates ou de lieu, informations manquantes, critères discriminants…). Les refus concernent les missions contraires à la charte. Les notes sont plus consultées que l'historique, surtout par qui reprend une modération en cours.
- **Le message crée une note**, case « Ajouter ce message aux notes » cochée par défaut. La note est marquée « Message envoyé au responsable ».
- **En cours de traitement**, le bloc d'action s'intitule « En attente de la réponse du responsable ». Il affiche le dernier message envoyé au responsable avec le lien « Ouvrir la messagerie », et propose « Valider la mission » et « Refuser la mission » (15/12/2026 : retirés la phrase « Demande envoyée par… », le lien « Voir les n notes » et le bouton « Relancer le responsable »). Côté responsable, « Le référent vous a envoyé un message » n'a plus de texte : le message cité et « Répondre au référent » suffisent.
- **Quand le responsable répond** (messagerie de la plateforme), la mission **reste en cours de traitement** (corrigé le 15/12/2026 : elle ne revient pas en attente de validation) et le modérateur est prévenu. Le bloc devient « Le responsable a répondu à la demande de modération » : « Lisez sa réponse et vérifiez les modifications avant de décider. », la réponse citée avec le lien « Ouvrir la messagerie », puis « Valider la mission » et « Refuser la mission » (plus de bouton « Lire sa réponse »). Côté responsable : « Vous avez répondu au référent », sans bouton.
- Pas de motifs prédéfinis pour l'instant, ni pour les demandes ni pour les refus : texte libre.
- Exemple : `prototypes/fiche-mission-admin.html` (réglage « Le responsable a répondu »).

**11/12/2026 — Fiche mission du back-office : ajustements repris de la version D (`prototypes/fiche-mission-admin-d.html`).**
- Le titre de la page est le titre de la mission ; « Mission #28319 » passe dans la ligne des badges et dans le fil d'Ariane. Le titre n'est plus répété dans le bloc de présentation.
- Pour un modérateur, sur une mission à modérer, les mots à risque relevés par l'outil (`DisclosureWarningWords`) sont aussi surlignés dans le texte. L'encadré « Aide à la modération » renvoie au passage (« Voir dans la présentation »).
- Le rythme (« Engagement régulier ») passe de l'encadré « Informations » à l'encadré « Dates », en premier ; l'encadré devient « Rythme et dates », contenu aligné à gauche, « Engagement régulier » sans intitulé (le titre de l'encadré le dit déjà).
- Bloc de présentation : le domaine d'action est un groupe comme l'activité (« Domaine d'action », filet). La ligne « Publié par » du bloc est supprimée.
- Organisation et responsable(s) : un seul encadré « Organisation et responsable » (« Responsable » pour le responsable lui-même), en haut de la colonne de droite, après « Participations » et « Aide à la modération ». Il remplace les encadrés « Organisation » et « 1 responsable ». L'organisation mène à sa page ; chaque responsable a son « … » (ResponsableListItem : « Envoyer un message », et pour l'admin « Mettre hors ligne ses missions », « Prendre sa place »). Versions écartées : en fin de bloc de présentation (trop bas, peu lisible) ; sous le titre, avec ou sans logo et menu (trop d'informations en haut de page).
- Retirés : « [Organisation] répond généralement en moins de 3 jours » (encadré « Places ») ; l'encart « Trouver des bénévoles » pour les référents et les admins (gardé pour le responsable). L'admin garde « Trouver des bénévoles » dans le menu « … », pour tester la recherche inversée.
- Titres des encadrés (colonne de droite et onglet Historique) dans le bloc blanc, en titre gras sans capitales, même style que « Présentation de la mission » (22 px), lien d'action sur la même ligne à droite ; plus de libellés en capitales au-dessus des blocs. L'encadré « Aide à la modération » n'a pas de titre en plus : « On peut vous aider à modérer ? » en tient lieu.
- Exemple : `prototypes/fiche-mission-admin.html`.
- Colonne de droite allégée (11/12/2026) : titres des encadrés en 18 px (22 px reste réservé au contenu principal). « Places » et « Participations » fusionnés en « Places et participations » quand la mission est en ligne (en tête de colonne), « Places » seul sinon (après « Rythme et dates »). Dates et places restent séparées. « Informations » et « Visites », secondaires, passent dans un onglet « Informations » : pas de bloc repliable, pour ne pas créer un nouveau comportement.
- Échelle typographique de la fiche mission back-office (11/12/2026) : titre de bloc 22 px (contenu, onglets) ou 18 px (colonne, sous-titres, « Mission sur le terrain », bloc d'action) ; étiquette 12/20 gras capitales gris (« Domaine d'action », « À partir du »… : un seul style) ; texte 16/24 dans la présentation de la mission, 14/24 partout ailleurs (colonne, Notes, Historique, Informations) ; valeur mise en avant 14/24 gras ; date et auteur 12/20 gris.
- « Rythme et dates » (11/12/2026) : liste libellé / valeur (Engagement, Dates, Fréquence + précision, Durée min.), même forme que l'onglet Informations. La copie du bloc de la fiche front (étiquettes en capitales, dates en deux colonnes, filets) est écartée : trop difficile à lire en back-office.
- Fiche organisation back-office (11/12/2026, test en cours) : même structure que la fiche mission. Nom de l'organisation en titre (« Organisation #id » dans la ligne des badges) ; bloc d'action pour la modération (Valider / Envoyer un message au responsable / Refuser), le menu déroulant de statut passe dans « … » (Changer le statut) ; onglets en pleine largeur Organisation / Notes / Responsables / Historique / Diffusion (organisation validée seulement) (au lieu des onglets de la colonne de droite) ; colonne : aide à la modération, « Missions et participations » (ex-« Votre activité en chiffres », validé), Logo, Score d'engagement (jauge pour le responsable, qu'elle motive ; simple chiffre « 72 sur 100 » pour référent et admin), Réseau, Référents ; le bloc « Informations » (adresse, SIRET, RNA, statut juridique, complétion) reste dans l'onglet principal, juste après la présentation : contrairement à la mission, ces données servent à la modération d'une organisation. Prototype : prototypes/fiche-organisation-admin.html.
- Places d'une mission (14/12/2026) : une participation en attente de validation, en cours de traitement ou validée occupe une place (règle de l'app). On affiche d'abord le nombre de **places restantes** : c'est l'indicateur qui dit au responsable s'il doit augmenter le nombre de bénévoles recherchés. Pour le responsable, une phrase rappelle la règle (« Les participations en attente et en cours occupent une place. »), sinon validées et restantes ne s'additionnent pas pour lui. Côté responsable, mission en ligne : encadré « Participations » avec le lien « Traiter les participations » (une ligne par statut, cliquable vers la liste filtrée, lignes à 0 masquées, seule « en attente de votre réponse » mise en avant) séparé de l'encadré « Places ». Prototype : prototypes/fiche-mission-admin.html.
- Visites d'une mission (14/12/2026) : selon le rôle. Responsable, mission en ligne : encadré « Visibilité » tout en bas de la colonne de gauche, après « Informations » (consultations depuis la mise en ligne, « dont N sur des sites partenaires » avec détail repliable en tableau trié par nombre, puis « Vos missions sont diffusées sur X sites partenaires sur Y » et « Gérer la diffusion de vos missions »). Le lien mène au réglage de l'organisation (`/admin/organisations/:id/diffusions`), valable pour toutes ses missions : jamais « Gérer » seul sur une fiche mission. « Sites partenaires » plutôt que « API Engagement » pour le responsable. Modérateur et référent : une ligne « Consultations » dans le bloc « Informations » (en bas de la colonne de gauche ; l'onglet « Informations » est supprimé). Prototype : prototypes/fiche-mission-admin.html. Côté responsable, l'encadré « Responsable » (lui-même) passe tout en bas de la colonne de droite ; pour le modérateur, « Organisation » reste en haut. Référent et admin (14/12/2026) : mêmes encadrés « Participations » et « Places » que le responsable (l'ancien « Places et participations », avec son total, n'était pas clair), mots adaptés : « en attente d’une réponse de l’organisation », rien de mis en avant, lien « Voir les participations », pas de conseil « augmentez le nombre de places » quand la mission est complète.

**14/12/2026 — Fiche mission du back-office : simplification par rôle et statut (`prototypes/fiche-mission-admin.html`).**
- Bloc d'action du responsable, pour chaque statut où il a quelque chose à faire : en cours de traitement, « Le référent vous a envoyé un message » (on ne sait pas ce qu'il a écrit : rien de plus précis), avec son dernier message (jamais les notes internes) et « Répondre au référent » ; refusée, « Votre mission a été refusée », avec le motif saisi par le référent, « Dupliquer pour la corriger » et « Contacter le référent » ; annulée, « Dupliquer la mission » ; terminée, pas de bloc d'action, juste « Dupliquer » en bouton principal en haut à droite (à la place de « Modifier ») ; validée et complète (0 place, rien à traiter), « Augmenter le nombre de places ».
- Les doublons d'accès (participations : bloc d'action, encadré, menu ; « Trouver des bénévoles » : encart et menu) sont acceptés.
- Encadré « Places » : en ligne (validée ou terminée), les places restantes, en tête de colonne ; avant la mise en ligne, « 10 bénévoles recherchés » dans un encadré à part (pas dans « Dates »), après « Dates » ; refusée ou annulée, rien.
- Badges de l'en-tête : le statut seul. Une mission terminée reste en ligne ; une mission validée peut être mise hors ligne (admin) : c'est le seul cas où un second badge « Hors ligne » s'affiche. Plus de badge « En ligne ».
- Lien à côté des badges : « Voir la mission » pour tous les statuts (simplifié le 15/12/2026 ; avant : « Aperçu de la mission » hors ligne).
- Encadré « Visibilité » (consultations, sites partenaires, diffusion) pour tous les rôles, en bas de la colonne de gauche ; pour le référent et l'admin : « Les missions de l'organisation sont diffusées… », « Gérer la diffusion des missions de l'organisation ».
- Menu « … » en quatre groupes séparés par un filet : statut (Changer le statut, Mettre hors ligne, Mettre en pause les inscriptions) ; suivi (Ajouter une note, Voir les participations, Trouver des bénévoles, Dupliquer) ; outils admin (Analyse AI, Gérer les tags, Synchroniser recherche) ; Supprimer, seul en bas.
- Caractéristiques de la mission (14/12/2026) : domaine d'action, activité, public aidé et « Qui peut proposer son aide » passent dans un bloc à part « En bref », le premier de la colonne de gauche : une colonne, libellé gris à gauche, valeur en gras, une valeur par ligne (jusqu'à 2 domaines, 2 activités, plusieurs publics), comme « Dates ». Intitulé au pluriel s'il y a plusieurs valeurs. Formes essayées et écartées : 4 colonnes (zigzag), intitulé au-dessus (paires mal séparées), tags non cliquables (trop chargé). L'ancien bloc à tags et séparateurs, repris de la fiche front, est retiré : sans titre et trop haut pour quatre valeurs. « Domaine » et « Domaine secondaire » quittent « Informations » (doublon).
- Encadré « Visibilité » simplifié (14/12/2026) : liste libellé / valeur comme « En bref » (Consultations : 192 depuis la mise en ligne ; Via des sites partenaires : 10 + « Voir le détail », qui déplie un site par ligne ; Diffusion : 8 sites partenaires sur 10), puis un seul lien « Gérer la diffusion… ». Plus de gros chiffre ni de filet.
- Personnes de la fiche mission (14/12/2026) : le « … » du responsable propose « Voir sa fiche » (`/admin/utilisateurs/:id`) au référent et à l'admin, en premier. Pour l'admin, l'encadré « Référents du département » montre l'e-mail du référent, les tags de son profil (comme `BoxReferents`, admin seulement) et un « … » avec « Voir sa fiche ».
- Hiérarchie visuelle de la fiche mission (14/12/2026) : après l'uniformisation en listes libellé / valeur, la page avait perdu ses repères (tous les blocs se ressemblaient). Principe retenu : **une forme par type d'information** — liste libellé / valeur pour les données de référence, gros chiffre pour les chiffres qui comptent, une période mise en avant pour les dates, le visuel pour l'identité de la mission. Pas de fond bleu sur « Places » ni « Dates » (essayé puis retiré le 14/12/2026) : la mise en avant passe par la forme (gros chiffre, période en gras), pas par la couleur du bloc. Pas plus de 2 ou 3 éléments marquants par écran.
  - Le visuel de la mission ouvre le bloc « En bref » en vignette de 240 px (taille de la carte de mission ; jamais plus grand, l'image source pixellise), avec « Affiché sur la fiche et la carte de la mission » et « Modifier le visuel » (absent si terminée), puis un filet ; l'encadré « Visuel » de la colonne de droite disparaît. Écartés : vignette dans l'en-tête (trop complexe avec l'en-tête épinglé), bandeau pleine largeur (pixellise, jamais affiché aussi grand).
  - « Dates » : 📅 + la période en 18/28 gras, puis « Engagement régulier · Une demi-journée par semaine », puis le délai relatif en bleu info `--text-default-info` ou en gris, jamais en bleu France (« Commence dans 12 jours », « Mission terminée » ; rien si refusée ou annulée), puis Créneaux et Durée min. en liste. Le délai aide le modérateur à repérer une incohérence de dates. Pour le référent et l'admin, « Dates » est au-dessus de « Organisation » ; pendant la modération (en attente de validation, en cours de traitement), « Organisation » passe tout en bas de la colonne.
  - Consultations du responsable : un seul encadré « Visibilité » dans la colonne de droite, sous « Dates » : le gros chiffre (« 192 consultations depuis la mise en ligne », même logique que la jauge du score d'engagement), puis sites partenaires (détail repliable) et « Gérer la diffusion de vos missions ». La ligne « Diffusion : 8 sites partenaires sur 10 » est retirée pour tous les rôles (14/12/2026). Essayé et écarté : chiffre dans un encadré « Consultations » et détail dans un autre en bas de page (on ne comprend plus). Référent et admin : encadré « Visibilité » en bas de la colonne de gauche, avec une ligne « Consultations », inchangé.
  - Encadrés « Places » et « Dates » sans titre visible (14/12/2026) : leur contenu suffit. « 3 places restantes sur 10 » (ou « 10 bénévoles recherchés ») chiffre 28/36, libellé 16/24 gras comme en prod (18/28 essayé : moins bien), la règle de calcul en dessous ; la période des dates est déjà en 18/28 gras. « Modifier » reste en haut à droite du bloc ; titre conservé pour les lecteurs d'écran.
  - Titres secondaires en 16/24 gras, comme en prod (14/12/2026) : titres des encadrés de la colonne de droite (Participations, Organisation, Visibilité…), « On peut vous aider à modérer ? », la période des dates, « places restantes sur 10 », « Mission sur le terrain », « Pré-requis pour réaliser cette mission ». Remplace le 18/28 de l'échelle du 11/12 pour ces titres ; 22 px reste pour les titres de bloc du contenu (« En bref », « Présentation de la mission »…).
- Blocs de la colonne de droite (15/12/2026) : même traitement que la colonne principale, fond blanc et ombre, sans bordure grise. La différence venait de la prod (BaseBox « flat »), pas d'un besoin ; deux niveaux de blocs sans raison faisaient paraître secondaires les chiffres utiles au responsable. Un bloc + son encart (« Places » + « Trouver des bénévoles ») = une seule ombre. Le bloc d'action reste plat (fond bleu, bordure) : c'est un message, pas du contenu. Marges intérieures 40 px à gauche, 24 px à droite (largeur des colonnes) ; même espacement entre blocs (24 px) dans les deux colonnes.
- Changement de statut dans « … » confirmé (15/12/2026). Le doute venait de l'habitude prise en prod (menu de statut visible dans l'en-tête), pas d'un besoin fréquent : les changements fréquents (valider, message au responsable, refuser ; publier) sont des boutons du bloc d'action, « … » ne garde que les exceptions (terminer, annuler, refuser une mission en ligne, retours en arrière de l'admin). Accompagner la transition plutôt que garder le menu visible : « Changer le statut » en premier dans « … », annonce aux référents à la mise en production, puis suivi de l'usage de « Changer le statut » et des demandes au support.
- Date de fin passée (15/12/2026) : les missions passent automatiquement en « Terminée » 1 mois après leur date de fin. Pendant ce mois, pour le responsable d'une mission validée, un bloc d'action « La date de fin de votre mission est passée » propose « Terminer la mission » (principal) et « Modifier les dates » (secondaire), et annonce la date de fin automatique ; s'il reste des participations à traiter, c'est le bloc des participations qui s'affiche à sa place (il passe en revanche avant le bloc « mission complète »). Le bloc Dates affiche pour tous les rôles « Date de fin passée · La mission sera terminée automatiquement le … » à la place du délai relatif, et garde son lien « Modifier ».
- Mission complète, bloc Places (15/12/2026) : « Mission complète » seul, en 16/24 gras comme « places restantes sur 10 » (pas de « 10 places occupées sur 10 », redondant). Responsable : « Pour accueillir plus de bénévoles, augmentez le nombre de places. » à la ligne, en texte de mention.
- Statut des inscriptions sur la fiche (15/12/2026) : mission validée seulement, comme dans la liste des missions. En tête du bloc Places, un badge gris comme dans la liste (pour ne pas concurrencer le badge de statut de la mission) : « Inscriptions ouvertes » avec un rond vert, ou « Inscriptions fermées » avec le pictogramme d'avertissement orange. Fermées : la ou les raisons (Mission hors ligne, Inscriptions en pause, Mission complète, Date de fin passée, cumulables, séparées par « · ») en 16/24 gras sous le badge, à la place du nombre de places restantes et de sa note (inutiles tant que personne ne peut s'inscrire, et « Mission complète » ne s'affiche plus en double). Un seul badge « Fermées » plutôt qu'un badge par raison : l'effet pour le bénévole est le même, les raisons peuvent se cumuler, et la raison dit quoi faire. Responsable, inscriptions en pause : bloc d'action « Les inscriptions à votre mission sont en pause » avec « Ouvrir les inscriptions » (verbe de la liste), après le bloc des participations à traiter ; « Mettre en pause / Ouvrir les inscriptions » dans « … ». L'encart « Trouver des bénévoles » n'apparaît que si les inscriptions sont ouvertes.
- Bloc Places, inscriptions fermées (15/12/2026) : sous la raison en 16/24 gras, le nombre de places restantes en mention (« 6 places restantes sur 10 »), sauf si la mission est complète. Lien du bloc : « Ouvrir les inscriptions » à la place de « Modifier » quand les inscriptions sont en pause (tous les rôles) ; aucun lien pour le responsable quand la mission est hors ligne (il ne peut pas agir), « Modifier » reste pour le référent et l'admin.
- Simplifications pour les specs (15/12/2026), qui remplacent les règles précédentes sur ces points : (1) l'admin n'a pas d'écran propre, c'est le référent plus l'encadré « Référents du département », les entrées admin du menu « … » et « Mettre hors ligne » ; (2) une seule raison de fermeture des inscriptions, par priorité hors ligne > en pause > complète > date passée ; (3) « Organisation » toujours en bas de la colonne de droite pour le référent et l'admin ; (4) « Visibilité » au même endroit pour tous les rôles, dans la colonne de droite sous « Dates » (même encadré avec le chiffre en gros) ; (5) ~~plus de bloc d'action « Votre mission est complète »~~ (annulé le 15/12/2026, voir plus bas) ; (6) l'en-tête épinglé reprend le bouton principal du bloc d'action, sinon « Modifier » (exception : « Dupliquer » sur une mission terminée côté responsable). Priorité du bloc d'action du responsable sur une mission validée : participations à traiter > inscriptions en pause > date de fin passée > mission complète. À vérifier avec les devs : l'état « le responsable a répondu » suppose de savoir que le dernier message de la conversation vient du responsable.
- Encadré Organisation (15/12/2026) : le nom de l'organisation n'est plus un lien ; ses actions passent par un bouton « … » aligné à droite, comme pour le responsable, pour rester homogène et accueillir plusieurs actions (aujourd'hui « Voir sa fiche »).
- Missions terminées, refusées, annulées (15/12/2026) : pas de bloc d'action (le responsable reçoit déjà un e-mail, et le bloc resterait affiché indéfiniment), « Modifier » masqué ainsi que les liens « Modifier » des blocs, « Dupliquer » en bouton principal dans l'en-tête pour le responsable. Refusée : la raison courte du refus (ex. « Non conforme à la charte », comme en prod) en badge gris à côté du badge de statut, pour tous les rôles ; le message détaillé du référent n'est pas affiché (pas sûr qu'il en écrive un systématiquement). À vérifier avec les devs : une mission refusée peut-elle être modifiée puis renvoyée en modération ? Si oui, revoir le masquage de « Modifier ».
- Mission terminée (15/12/2026) : les participations en attente et en cours sont refusées automatiquement à la fin (règle de l'app). L'encadré Participations ne montre que les validées, avec « Voir les participations » (plus « Traiter ») ; le bloc Places compte les places restantes sur les seules validées, sans la phrase sur les participations en attente et en cours.
- Menu « … » (15/12/2026) : « Changer le statut » apparaît dès qu'un changement est possible pour le rôle, y compris en attente et en cours de traitement (même si le bloc d'action propose déjà valider / refuser) : une règle de moins. Admin : « Mettre hors ligne / Mettre en ligne ».
- Bloc d'action « mission complète » rétabli (15/12/2026), pour le responsable d'une mission validée, complète, ni en pause ni hors ligne : « Votre mission est complète », « Toutes les places sont occupées : les bénévoles ne peuvent plus proposer leur aide. Pour en accueillir d’autres, augmentez le nombre de places. », bouton principal « Augmenter le nombre de places ». Il passe en dernier, après la date de fin passée (une mission peut-être finie est plus urgente qu'une mission pleine). Le bloc Places garde sa phrase d'aide, comme pour la pause.
- Ordre de la colonne de droite (15/12/2026, planche E) : pour l'admin, « Référents du département » passe sous « Organisation », en dernier. « Organisation » (référent, admin) et « Responsable » restent en bas des blocs communs à tous.
- Simplifications pour les devs, 2e série (15/12/2026), qui remplacent les règles précédentes sur ces points :
  - Mise hors ligne / en ligne : admin seulement. Bloc Places d'une mission hors ligne : « Passer la mission en ligne » pour l'admin, pas de lien pour le référent ni le responsable.
  - En cours de traitement : un seul bloc d'action par rôle, qui cite le dernier message de l'échange quel qu'en soit l'auteur. Référent et admin : « Échange en cours avec le responsable », lien « Ouvrir la messagerie », « Valider » et « Refuser ». Responsable : « Échange en cours avec le référent », « Répondre au référent ». Plus besoin de savoir qui a écrit en dernier.
  - « Modifier » dans l'en-tête : toujours tertiaire (corrigé le 15/12/2026 : ni principal, ni secondaire), masqué sur une mission terminée, refusée ou annulée.
  - Bloc Places : une seule position dans la colonne de droite, toujours juste avant « Dates ».
  - Ligne de délai du bloc Dates : « Commence dans … » avant le début, « Date de fin passée · … » pendant le mois avant la fin automatique, rien sinon (mission commencée, terminée, refusée, annulée).
  - Gardés tels quels (choix de Nicolas) : les liens différents du bloc Places selon le cas, et « Voir les participations » / « Trouver des bénévoles » dans « … ».
- Mission refusée (15/12/2026) : on peut la modifier dans l'app, mais ça n'a aucun effet ; « Modifier » reste donc masqué. Raison du refus, affichée en badge gris à côté du statut : « Non conforme à la charte », « Informations insuffisantes » ou « Autre » (ajouté le 15/12/2026), choisie dans la fenêtre « Refuser la mission » (avec des précisions facultatives) ; « Organisation refusée » ne s'y choisit pas, elle s'applique seule quand l'organisation est refusée.
- Le référent ne voit pas les missions en brouillon (15/12/2026) : seuls le responsable et l'admin les voient.
- Fiche organisation back-office alignée sur la fiche mission (15/12/2026, prototypes/fiche-organisation-admin.html), qui remplace les règles du 11/12 sur ces points :
  - En-tête : « Voir l'organisation » quel que soit le statut ; « Modifier » masqué sur une organisation refusée ou désinscrite ; « Changer le statut » dans « … » dès qu'un changement est possible ; l'en-tête épinglé reprend le bouton principal du bloc d'action ; raison du refus en badge gris (au choix dans la fenêtre de refus, avec des précisions facultatives).
  - Bloc d'action, un seul à la fois : référent et admin, en attente (Valider / Envoyer un message / Refuser) et en cours de traitement (« Échange en cours avec le responsable », dernier message, « Ouvrir la messagerie », Valider / Refuser) ; responsable, en attente (« Votre organisation est en cours de validation ») et en cours de traitement (« Échange en cours avec le référent », « Répondre au référent ») ; validée, refusée, désinscrite : pas de bloc (on ne parle pas de participations à traiter sur la fiche organisation). Plus de « Relancer le responsable ».
  - Colonne principale : « En bref » s'ouvre sur le logo en vignette (« Modifier le logo ») puis une liste libellé / valeur (Type, Causes défendues, Publics aidés, Réseau, En savoir plus) ; les encadrés « Logo » et « Réseau » de la colonne de droite disparaissent. « Informations » reste juste après (sert à la modération).
  - Colonne de droite : aide à la modération pendant la modération ; « Votre activité en chiffres » pour tous les rôles et tous les statuts (missions en ligne sur le total, participations validées, liens « Voir les missions » et « Voir les participations ») ; organisation validée : « Score d'engagement », « Visibilité » (chiffre en gros + « Gérer la diffusion… », remplace l'onglet « Diffusion ») ; « Référents du département » (admin) en dernier. Blocs avec ombre, sans bordure, titres en 16/24.
  - « Modifier » : bouton principal sur une organisation validée (pas de bloc d'action), tertiaire sinon (différence voulue avec la fiche mission).
  - Raisons de refus, mission comme organisation : « Non conforme à la charte », « Informations insuffisantes » ou « Autre » (comme plugins/labels.ts).
  - Onglets : Organisation / Notes / Responsables / Historique (l'onglet « Diffusion » disparaît).


- **Fiche organisation, 15/12/2026 (suite)** : « Votre activité en chiffres » remet les bénévoles recherchés (= nombre de places des missions en ligne) et le taux de remplissage, en plus des missions en ligne sur le total et des participations validées. Le « Score d'engagement » du responsable garde l'explication de la prod sous la jauge : « 🏆 Chez JeVeuxAider.gouv.fr, nous valorisons votre réactivité : apportez une réponse rapide aux bénévoles pour décupler la visibilité de vos missions ! Astuces › ».
- **Fiche organisation, « Votre activité en chiffres » (maquette de Nicolas, 15/12/2026)** : 4 chiffres sans sous-texte, dans cet ordre : bénévoles recherchés, taux de remplissage, missions en ligne (lien « Voir les missions » à droite), participations validées (lien « Voir les participations » à droite). Avant validation : 0, et « – » pour le taux.
- **Fiche organisation, ajustements de la maquette (15/12/2026)** : la vignette du logo n'a plus que « Modifier le logo » (la phrase « Affiché sur la page publique… » est retirée). « Score d'engagement » : lien « Voir le détail » dans l'en-tête de l'encadré, plus de libellé « Engagement et réactivité ». « Visibilité » : le lien « Gérer la diffusion… » passe dans l'en-tête de l'encadré ; le chiffre garde « consultations » en libellé et « de vos missions via des sites partenaires » en dessous. Pas d'espace sous le titre de la page avant les onglets.
- **Onglets Notes et Historique (fiches mission et organisation, 15/12/2026)** : leurs blocs (cartes de note, « Évolution des statuts », « Modifications ») ont une ombre et plus de bordure, comme tous les autres blocs de la page. Maquettes mission : écrans 7 (Notes) et 8 (Historique), vue référent.
- **Bloc « Informations » (fiche mission, 15/12/2026)** : la ligne « Type : Mission en présentiel » est retirée, redondante avec « Mission sur le terrain » (le lieu).
- **Score d'engagement (fiche organisation, 16/12/2026)** : la jauge utilise le dégradé de la barre de progression du profil bénévole, de #F95D5F à blue-france-main-525 (#6A6AF4).
- **Score d'engagement (16/12/2026)** : même jauge pour tous les rôles (avant : chiffre seul pour le référent et l'admin). L'astuce « 🏆 Chez JeVeuxAider.gouv.fr… » reste réservée au responsable.
- **Notes (fiches mission et organisation, 16/12/2026)** : plus de mention « Message envoyé au responsable » sur une note ni dans la citation du bloc d'action : l'app ne sait pas distinguer un message d'une note ; le référent le précise dans son texte s'il le souhaite.
- **Onglet Responsables (fiche organisation, 16/12/2026)** : tableau pleine largeur avec, pour chaque responsable, téléphone (sous l'e-mail), « Invité par » (prénom nom + rôle plateforme en tag ; « A créé l'organisation » pour le créateur) et dernière connexion. Invitations en attente : « Envoyée par Prénom Nom [rôle] le … » et menu « … » (Copier le lien d'invitation, Renvoyer l'e-mail, Supprimer l'invitation) pour tous les rôles.
- **Fiche organisation – menu « … » d'un responsable (16/12/2026)** : repris de la prod. Responsable : Voir ses missions, Modifier le rôle, Retirer ce responsable. Référent : + Envoyer un message. Admin : + Mettre hors ligne ses missions, Prendre sa place. Le référent garde « Inviter un responsable » (onglet et menu « … » de la page).
- **Onglet Responsables, espacements (16/12/2026)** : blocs à 32 px de marge intérieure, 24 px sous le titre, cellules du tableau à 20 px, avatar aligné en haut du texte ; chaque invitation sur fond gris clair (16/20 px).
- **Aperçu d'un modèle de mission, visuel (16/12/2026)** : le visuel du modèle s'affiche à gauche du titre, au ratio 354 × 199 (200 × 112 px), titre centré verticalement à côté. La restriction d’âge passe en dernière section « Mission réservée aux » avec un tag (plus sous le titre). Pas en pleine largeur : les visuels font 328 px de large et pixellisent au-delà.

- **Carte des organisations (21/12/2026, Figma « Organisations », section « Carte des associations – V2 »)** :
  - Un repère par organisation, à l'adresse du siège, assumé : la carte fait découvrir des organisations, les missions se voient ensuite sur la fiche. Écarté : un repère par lieu de mission (carte illisible, et trompeuse quand une mission a plusieurs lieux).
  - Toutes les organisations validées sont affichées, même sans mission en ligne : la fiche organisation aura un bouton « Me prévenir si l'association publie de nouvelles missions ».
  - La liste montre les organisations visibles sur la carte (« N organisations dans cette zone ») ; plus de pagination, un bouton « Afficher plus d'organisations ». La carte reste fixe pendant que la liste défile.
  - Liste et carte liées dans les deux sens : survoler une carte de la liste agrandit son repère (48 px au lieu de 32, même bleu) ; cliquer un repère ouvre une info-bulle compacte (logo, nom, ville, bénévoles recherchés, toute la bulle cliquable) et met la carte correspondante en état survol.
  - Groupes de repères en 3 tailles selon le nombre (moins de 100, 100 à 999, 1 000 et plus).
  - Pas d'encart outre-mer : la carte est centrée autour de chez soi par défaut.
  - Filtres : on garde « Activités » et les tags « Domaines » ; « Recherche » est un champ texte (sans chevron). Filtres secondaires (22/12/2026) : Domaines, Réseaux et un filtre on/off « Cherche des bénévoles » (libellé validé) ; « Types d'organisation », « Départements » et « Places restantes » sont retirés. Le filtre on/off est désactivé par défaut (toutes les organisations validées) ; activé, il ne garde que les organisations qui ont au moins une mission en ligne aux inscriptions ouvertes. Au défilement, la barre de filtres reste fixe en haut avec une 2e ligne qui garde ces filtres secondaires (variante A) ; écarté : un bouton « Plus de filtres » qui les regroupe (variante B).
  - « X bénévoles recherchés » reste sur les cartes : « 1 mission » découragerait alors qu'une seule mission peut chercher 50 bénévoles.
  - Liste en lignes (logo à gauche, domaine, nom, ville, bénévoles recherchés) plutôt que la grille de 3 cartes : retenue le 21/12/2026. Composant local `organisations/card ligne` (section V2), à passer dans Composants JVA.
  - Home, section « Les organisations près de chez vous » : pas de carte interactive. Cartes en ligne (22/12/2026) : 6 organisations en 3 colonnes × 2 rangées sur desktop, 3 organisations empilées sur mobile, puis un encart vers la carte (vignette statique, « Voir la carte des organisations »), qui remplace « Plus d'organisations ».
  - Mobile (21/12/2026, section « Carte des associations – Mobile ») : recherche avec le bloc de la prod (« Localisation / Autour de moi » + icône filtres), composant local `Filtres / Thème clair / Bloc filtres mobile` à passer dans Composants JVA ; il flotte sur la carte (carte en fond dès le bas de l'en-tête, ombre de l'info-bulle). Carte et liste dans un panneau qui glisse par-dessus la carte, comme Airbnb : état initial carte + liste (panneau à mi-hauteur), état carte (panneau replié en bas, « N organisations dans cette zone »), état liste (panneau déplié, bouton flottant « Carte »). Chaque état s'atteint par un appui, le glissement n'est jamais obligatoire. Repère sélectionné : info-bulle compacte en pleine largeur au-dessus du panneau replié. Pas de contrôle segmenté liste / carte. Écarté : liste seule avec un bouton « Carte » / « Liste » pour basculer.
  - Organisation sans place ouverte (22/12/2026) : la carte et l'info-bulle affichent « Pas de mission en ce moment » au lieu de « 0 bénévole recherché ».
  - Info-bulle d'un repère (22/12/2026) : toute la carte mène à la fiche organisation (lien sur le nom, étendu à la surface, comme les cartes de la liste) ; plus de lien « Voir l'organisation ». La croix est un bouton distinct posé au-dessus du lien, avec son propre focus ; Échap et un clic sur la carte ferment aussi.
  - État vide (21/12/2026) : deux cas, parce que la cause et l'action diffèrent. Zone sans organisation : « Aucune organisation dans cette zone », « Élargissez la zone pour découvrir les organisations un peu plus loin. Vous pouvez aussi aider à distance. », boutons « Élargir la zone » (secondaire) et « Voir les missions à distance » (tertiaire). Filtres sans résultat : « Aucune organisation ne correspond à vos filtres », « Retirez un filtre ou élargissez la zone pour voir plus d'organisations. », boutons « Effacer les filtres » et « Élargir la zone ». Pictogramme DSFR « map ». Mobile : dans le panneau ; desktop : à la place de la liste. L'écran des filtres reste celui de la prod.

- **Abonnement aux missions d'une organisation (22/12/2026, Figma « Organisations », fiche organisation publique)** :
  - Un e-mail à chaque nouvelle mission publiée par l'organisation, et pas un récapitulatif hebdomadaire comme les alertes actuelles.
  - Côté bénévole, un futur espace « Abonnements » regroupera tout ce qu'on suit : alertes, abonnements aux organisations et missions où l'on est en liste d'attente (introuvables aujourd'hui). Il remplace la section « Alertes ».
  - Les visiteurs arrivent surtout d'un moteur de recherche ou de la carte des organisations, donc souvent sans être connectés : prévoir le parcours non connecté (saisie de l'e-mail, confirmation par e-mail).
  - Le bouton se place dans les sections « Missions sur le terrain » (on demande une ville ou un code postal) et « Missions à distance » (rien à saisir), et dans leur état vide quand l'organisation n'a pas de mission de ce type. Pas dans le hero. Libellés épicènes : « Recevoir les nouvelles missions près de chez moi » / « … à distance », avec « par e-mail » en texte d'aide. Ces libellés remplacent « Me prévenir si l'association publie de nouvelles missions » (décision Carte des organisations du 21/12).
  - Ordre de la fiche organisation publique (22/12/2026) : 1. hero, dont le CTA « Trouver une mission de bénévolat » mène toujours à la liste complète des missions filtrée sur l'organisation ; 2. intro « … en quelques mots » (texte, publics aidés, causes défendues) ; 3. missions ; 4. chiffres clés et réseaux sociaux ; 5. le reste, sans changement. Les tags « Quelles sont vos disponibilités ? » restent : ils mènent à la liste complète filtrée sur la disponibilité et l'organisation.
  - Missions de la fiche organisation (22/12/2026) : un seul bloc « Les missions d'[organisation] » avec un contrôle segmenté DSFR « Afficher les missions : Sur le terrain (N) / À distance (N) », à la place des deux sections. Écarté : les onglets DSFR, qui attendent un panneau de contenu encadré et ressemblent ici à des boutons isolés. L'abonnement est un encart sous le carrousel et les tags de disponibilité : pictogramme cloche, « Ne manquez pas les prochaines missions d'[organisation] », « Recevez un e-mail pour chaque nouvelle mission près de chez vous, à distance, ou les deux. Vous pourrez vous désabonner à tout moment. », bouton secondaire « Recevoir les nouvelles missions ». Le libellé ne dépend pas du segment actif : le choix terrain / distance se fait à l'étape 1 du soft gate. Pas de segment vide : sans mission d'un des deux types, le contrôle n'est pas affiché. La photo reste avec les chiffres clés et les réseaux. Maquette : Figma « Organisations », section « Page organisation - Abonnement », frame « V2 ».
  - Parcours d'abonnement (22/12/2026) : créer un compte est obligatoire, comme pour la liste d'attente. Le parcours reprend le soft gate (`SoftGateOverlay`) dans cet ordre : 1. ce que je veux recevoir (cases « Près de chez moi » + ville, « À distance », pré-cochées selon l'onglet, au moins une) ; 2. e-mail, puis connexion ou inscription (ville pré-remplie depuis l'étape 1) ; 3. confirmation. Une personne connectée passe de 1 à 3, avec la ville de son profil pré-remplie. Un seul abonnement par organisation, avec un ou deux critères. Si la personne est déjà abonnée, le bouton de la page change d'état et propose de gérer l'abonnement. Les libellés d'accessibilité du Shell (« Candidature envoyée ») doivent dépendre du parcours.
  - Tags « Quelles sont vos disponibilités ? » gardés (22/12/2026), sous le carrousel. Plausible sur 12 mois, pages organisation : 8,8 k visiteurs uniques cliquent sur ces tags (0,8 %, +195 %), contre 19 k sur « Plus de missions » (1,8 %, −22 %). Les tags représentent presque la moitié du volume de « Plus de missions » alors qu'ils n'apparaissent qu'à un endroit. À mesurer après la mise en ligne : le CTA du hero (pas suivi aujourd'hui), le segment « À distance », le clic sur l'abonnement puis l'abonnement confirmé, et les trois « Plus de missions » séparément.
  - Composant local « Abonnement organisation / Encart » (22/12/2026, Figma « Organisations », section « Page organisation - Abonnement »), à passer dans Composants JVA. Propriété État : Non abonné (« Ne manquez pas les prochaines missions d'… », bouton « Recevoir les nouvelles missions ») ; Abonné (« Vous recevez les nouvelles missions d'… », rappel des critères, bouton « Gérer mon abonnement » vers l'espace Abonnements). Pas d'état « aucune mission » dans le composant. Le contrôle segmenté ne s'affiche que si l'organisation a des missions des deux types ; sinon, le carrousel montre directement le seul type disponible. Si l'organisation n'a aucune mission en ligne, le titre de la section devient « [organisation] n’a pas de mission en ce moment », et seul l'encart Non abonné s'affiche dessous (ni carrousel, ni flèches, ni « Plus de missions », ni tags de disponibilité). Maquette : écran « Missions – aucune mission en ligne ».
  - Version mobile de la fiche organisation (22/12/2026, même section Figma, sous la V2 desktop) : même ordre que le desktop ; contrôle segmenté avec la légende au-dessus ; comme en prod, flèches et « Plus de missions » (boutons secondaires LG) sous le titre de la section, carrousel avec la carte centrée et le bord des cartes voisines des deux côtés ; pas de bouton dans le hero, remplacé par la barre fixe en bas d'écran « Trouver une mission » + « Plus de X bénévoles recherchés » ; logos de « Rejoignez le mouvement » en grille décalée rognée, comme en prod ; question de disponibilité au-dessus des tags, qui passent à la ligne ; encart d'abonnement en variante Support=Mobile (vertical, bouton secondaire MD pleine largeur). Soft gate mobile : barre violette de 8 px tout en haut, barre « Étape X sur 3 » avec flèche retour et croix en icônes seules, contenu en colonne de 24 px de marge.
  - Espace « Mes abonnements » (22/12/2026) : remplace « Mes alertes » dans Mon espace. Il regroupe les alertes de missions, les abonnements aux organisations et les listes d'attente.
    - Un abonnement à une organisation est une alerte comme les autres (critères + rythme d'envoi). Rythme imposé selon le type : une fois par semaine pour une alerte de missions, à chaque nouvelle mission pour une organisation. Les abonnements aux organisations ne comptent pas dans la limite de 3 alertes. Leurs critères restent ceux du soft gate : près de chez moi (ville) et/ou à distance.
    - La liste d'attente est un objet différent (une mission, avec une fin). La personne sort de la liste quand elle reçoit l'e-mail « une place s'est libérée », quand elle participe, quand la mission se termine ou est supprimée, ou quand elle se retire. Quand une place se libère, la ligne passe à l'état « Une place s'est libérée » avec « Proposer mon aide » (plus d'e-mail pour cette mission) ; elle disparaît quand la personne participe, quand la mission est de nouveau complète ou se termine, ou quand la personne choisit de ne plus la voir.
    - Page en onglets DSFR « Alertes (N) » / « Listes d'attente (N) » (alertes de missions et abonnements aux organisations dans le même onglet, mêmes actions). Dans les listes d'attente, les places libérées passent en tête ; l'e-mail « une place s'est libérée » et le tableau de bord mènent directement à l'onglet Listes d'attente. Le bouton « Créer une alerte » n'est plus dans l'en-tête de la page mais dans l'onglet Alertes (bouton secondaire), car il ne concerne qu'un type d'abonnement.
    - Périmètre de la maquette : la page « Mes abonnements » et le bloc correspondant du tableau de bord Mon espace, dans le fichier Figma Organisations.
    - Maquettes (22/12/2026, Figma Organisations, section « 👷 Mes abonnements ») : composants locaux « Mes abonnements / Carte alerte » (Type Alerte de missions / Organisation × État Active / En pause : titre, critères en tags, rythme d'envoi en mention, interrupteur Active / En pause, actions supprimer / modifier / « Voir les missions ») et « Mes abonnements / Carte liste d'attente » (Place libérée : badge succès, « Ne plus afficher » + « Proposer mon aide » ; En attente : badge information « Mission complète », « Me retirer de la liste » + « Voir la mission »). Écrans : page desktop remplie, page desktop état vide, page mobile, bloc « Mes abonnements » du tableau de bord (remplace « 1 alerte active ») avec ou sans place libérée : la place libérée prend la place de l'alerte mise en avant.
    - Carte alerte sans modale (22/12/2026) : sur Mes abonnements, « Voir les missions » (bouton secondaire) mène à la recherche de missions avec les critères de l'alerte appliqués (organisation : liste de ses missions filtrée), plus à la modale des missions non lues (passer / ajouter aux favoris). La pastille du nombre de missions non lues disparaît de la carte et du tableau de bord. L'e-mail hebdomadaire ne change pas : s'il mène à la modale (paramètre `?overlay=`), la modale reste accessible depuis l'e-mail uniquement.
