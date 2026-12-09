# Fiche mission (back-office) adaptée au rôle et au statut — design

Date : 07/12/2026. Page concernée : `pages/admin/missions/[id]/index.vue`.

## Intention

Aujourd'hui, la fiche mission du back-office est identique pour les
responsables, les référents et les admins. Pourtant, ils ne viennent pas y
faire la même chose :

- **responsable** : modifier la mission tant qu'elle n'est pas publiée, puis
  suivre les participations une fois qu'elle l'est ;
- **référent** : modérer la mission quand elle est en attente, lire et écrire
  les notes internes ;
- **admin** : lire les notes, modérer de temps en temps.

La nouvelle fiche garde une seule structure, reconnaissable d'un rôle à
l'autre. Elle met en avant ce que le rôle a à faire, selon le statut de la
mission. Une première version existe (maquette HTML « Page détail mission —
maquettes par rôle ») : elle ne suit pas le DSFR et elle est trop chargée.

## Objectifs

- Montrer en un coup d'œil ce que le rôle a à faire sur la mission, à son
  statut actuel.
- Corriger le défaut de structure de la prod : la grille deux tiers / un tiers
  avec des onglets dans la colonne d'un tiers contraint chaque évolution.
- Respecter le DSFR et le style du site.

## Non-objectifs

- Traiter les participations dans la fiche. Les responsables le font déjà
  depuis l'entrée « Participations » de la navigation principale, puis filtrent
  par mission.
- Revoir le contenu de la mission (présentation, lieu, détails) ou
  l'historique, au-delà de leur nouvelle place dans la page.
- Changer le circuit des statuts.

## Anti-objectifs (échec même si « ça marche »)

- Une page qui change de forme d'un rôle à l'autre : on chamboule tout.
- Plus de blocs qu'aujourd'hui, ou deux endroits pour faire la même action.
- Une action inventée qui n'existe pas dans le circuit des statuts. Exemple :
  « Demander des modifications », proposé puis retiré.

## Contraintes

- Circuit des statuts (`plugins/labels.ts`, `mission_workflow_states`) : depuis
  « En attente de validation », la mission peut passer à « En cours de
  traitement », « Validée » ou « Refusée ». Depuis « En cours de traitement »,
  à « Validée » ou « Refusée ». Seul l'admin agit sur « Terminée »,
  « Refusée », « Annulée » et « Brouillon ».
- Les modales existantes sont réutilisées : `ModalMissionValidate`,
  `ModalMissionRefuse` (motif du refus).
- Les notes internes restent invisibles pour le responsable, comme en prod.
- Vocabulaire : « participation », jamais « candidature » (`decisions.md`).
- Prototype HTML autonome dans `prototypes/`, construit à partir de
  `prototype-starter.html`, avec les composants déjà documentés.

## Approches envisagées (mise en page)

Les trois ont été montrées en maquette, sur le cas d'un référent qui ouvre une
mission en attente de validation.

- **A. Une seule colonne, onglets en pleine largeur.** La plus simple, mais le
  contenu reste étroit sans rien à côté.
- **B. Onglets en pleine largeur. Dans l'onglet « Mission », le contenu sur
  deux tiers de la largeur et une colonne d'encadrés simples sur le tiers
  restant, jamais d'onglets.** **Retenue par Nicolas.** La colonne d'encadrés
  s'adapte au rôle sans casser la page, et les onglets ne sont plus enfermés
  dans une colonne étroite.
- **C. Menu latéral, une page par section.** La plus extensible, mais elle
  ajoute des clics et c'est celle qui s'éloigne le plus de la page actuelle.

Pour la modération, deux options ont été comparées :

1. le bloc d'action remplace le menu de statut de l'en-tête ;
2. on garde le menu et le bloc se contente d'informer.

**Option 1 retenue.** Elle évite d'avoir deux endroits pour la même action.

## Ce qui a été décidé

### Structure (commune à tous les rôles)

1. **En-tête.** Fil d'Ariane, titre « Mission #id », badge de statut,
   organisation et ville, puis les boutons « Voir la mission », « Modifier » et
   « … ». Le menu de statut (`SelectMissionState`) disparaît de l'en-tête.
2. **Bloc d'action.** Il apparaît seulement quand le rôle a quelque chose à
   faire avec ce statut (tableau ci-dessous). Sinon, il n'y a pas de bloc.
3. **Onglets en pleine largeur.**
   - Référent et admin : « Mission », « Notes (n) », « Historique ».
   - Responsable : « Mission », « Historique ».

   Le nombre de notes dans l'onglet montre tout de suite s'il y en a. L'onglet
   s'affiche même à 0, sous le nom « Notes (0) », pour qu'on puisse écrire la
   première note.
4. **Onglet « Mission ».** Le contenu de la mission sur deux tiers de la
   largeur (présentation, lieu et dates, détails). Sur le tiers restant, une
   colonne d'encadrés simples : organisation, responsables, et pour le
   responsable un encadré « Participations ».
5. **Onglets « Notes » et « Historique ».** Pleine largeur, sans colonne de
   droite. L'historique reprend `prototypes/mission-moderation-historique.html`.
6. **Changements de statut rares** (annuler, terminer, remettre en brouillon,
   etc., selon le circuit) : depuis « … », par l'ancien menu de statut.

### Participations

Elles restent dans la page « Participations » de la navigation principale.
Côté responsable, la fiche affiche le nombre de participations à traiter. Ce
nombre est indispensable : Nicolas l'a demandé. Le lien mène à la liste
existante, filtrée sur la mission.

### Bloc d'action selon le rôle et le statut

| Statut | Référent / admin | Responsable |
|---|---|---|
| Brouillon | — | « Votre mission n'est pas encore publiée » → Compléter la mission |
| En attente de validation | « Cette mission attend votre validation » → Valider · Envoyer un message au responsable (passe la mission en cours de traitement) · Refuser | Information : « En cours de validation par le référent de votre département », sans bouton |
| En cours de traitement | « Vous traitez cette mission » → Valider · Refuser | Même information que ci-dessus |
| Validée | — | Si au moins une participation est à traiter : « 3 participations à traiter » → Voir les participations. Sinon, pas de bloc. |
| Terminée, Refusée, Annulée | — | — |

« Valider » et « Refuser » ouvrent les modales existantes.

## Choix laissés au builder (signalés comme proposition, à vérifier à la relecture)

- **Encadré « Participations » de la colonne de droite (responsable).**
  Toujours visible pour une mission validée, avec le nombre à traiter et le
  lien. Le bloc d'action ne fait que doubler l'appel quand ce nombre est
  supérieur à 0.
- **Référent sur une mission « Validée ».** Aucun bloc d'action.
  « Refuser » reste disponible dans « … ».
- **Libellés exacts du bloc d'action.** Ceux du tableau sont des brouillons, à
  relire avec `produit/redaction.md`. Composant DSFR pressenti : encadré de mise
  en avant (`fr-callout`) avec un groupe de boutons. À confirmer dans
  `design-system/index.html`.
- **Prototype.** Une seule page avec un sélecteur de démonstration
  « rôle × statut », hors de la page simulée, pour parcourir les cas du
  tableau. Il est ajouté à `design-system/prototypes.html`.
- **Décisions de cette session.** À reporter dans `produit/decisions.md` une
  fois ce document approuvé.
