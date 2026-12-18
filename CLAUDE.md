# CLAUDE.md — Portfolio d'Anaëlle Staelen

Ce fichier donne à Claude les règles du projet. Il est lu automatiquement au début de chaque session.

## Le projet

- Portfolio de product designer, codé à partir de la maquette Figma :
  https://www.figma.com/design/T6QVNylLHREHWG2G6InPnF (page « Portfolio »).
- Pages de la maquette : 01 Accueil, 02 à 04 Études de cas (CEA, Biocoop, Veolia Franciliane), 05 Articles et talks, plus le menu mobile ouvert. Chaque page existe en desktop (1440 px) et en mobile (390 px).
- Faites pour l'instant, en desktop et mobile :
  - **01 — Accueil** (`index.html`) ;
  - **02 — Étude de cas CEA** (`etude-de-cas-cea.html`) ;
  - **03 — Étude de cas Biocoop** (`etude-de-cas-biocoop.html`) ;
  - **04 — Étude de cas Veolia Franciliane** (`etude-de-cas-veolia.html`) ;
  - **05 — Articles et talks** (`articles-et-talks.html`).

## La personne avec qui tu travailles

- Elle débute en code. **Explique chaque étape simplement**, en français, sans jargon (ou en expliquant le jargon).
- Avant de modifier quelque chose, dis ce que tu vas faire et pourquoi ; après, dis comment le vérifier.
- Préfère un code simple et lisible à un code « malin ». Commente le code en français.

## Technique

- **HTML, CSS et un peu de JavaScript, sans framework ni outil de build.** On ouvre `index.html` dans un navigateur et ça marche.
- N'ajoute pas de framework (React, Tailwind…) ni de dépendance sans le demander.
- Structure des fichiers :
  - `index.html` : la page d'accueil
  - `etude-de-cas-cea.html` : l'étude de cas CEA (modèle pour les autres études de cas)
  - `etude-de-cas-biocoop.html` : l'étude de cas Biocoop
  - `etude-de-cas-veolia.html` : l'étude de cas Veolia Franciliane
  - `articles-et-talks.html` : la page « Articles et talks » (filtres par thème, webinaire, grille d'articles)
  - `css/tokens.css` : couleurs et styles de texte de Figma (la source de vérité)
  - `css/styles.css` : la mise en page commune et l'accueil, section par section
  - `css/etude-de-cas.css` : les styles des études de cas (nav claire, sommaire, carrousels…)
  - `css/articles.css` : les styles de la page « Articles et talks »
  - `js/menu.js` : ouverture et fermeture des menus (toutes les pages)
  - `js/etude-de-cas.js` : sommaire (repliable en mobile, partie en cours) et carrousels d'écrans
  - `js/articles.js` : filtres par thème de la page « Articles et talks »
  - `js/clients.js` : défilement des logos clients de l'accueil (boucle, boutons précédent / pause / suivant)
  - `js/plus-projets.js` : cartes « Plus de projets » de l'accueil qu'on fait glisser au doigt en mobile
  - `images/` : images et icônes exportées de Figma (`images/cea/`, `images/biocoop/` et `images/veolia/` pour les études de cas, `images/articles/` pour les visuels des articles, `images/clients/` pour les logos clients, photos d'équipe et icônes des boutons)
  - `favicon.ico`, `images/favicon.png`, `images/apple-touch-icon.png` : l'icône du site (« A » orchidée sur fond aubergine)
  - `images/partage/` : les images d'aperçu (1200 × 630) affichées quand on partage une page sur LinkedIn ou dans une messagerie
  - `cv-anaelle-staelen.pdf` : le CV
- Noms des classes CSS en français, au format `bloc__element--variante` (ex. `carte-projet__titre`).

## Règles de design (issues du fichier Figma)

### Couleurs
- Utilise **uniquement** les variables de `css/tokens.css`, jamais un code couleur écrit en dur dans les fichiers CSS de mise en page.
- Palette « figue » : aubergine `#462639`, orchidée `#f3bbca`, rubis `#63001f`, rose clair `#fbeaef`, rose filet `#ead3da`, navy `#131936`, navy doux `#50546b`, blanc `#ffffff`.
- Préfère les variables sémantiques (`--color-text-primary`, `--color-text-secondary`, `--color-text-brand`, `--color-bg-surface`…) quand elles existent.
- Si la maquette utilise une nouvelle couleur, ajoute-la d'abord dans `tokens.css` avec le nom de la variable Figma.

### Styles de texte
- Polices : **Fraunces** (titres), **DM Sans** (texte), **Instrument Serif** (logo), chargées depuis Google Fonts.
- Styles Figma disponibles dans `tokens.css` : Brand/Logo, Display/L, Display/M, Heading/M, Heading/S, Heading/XS, Body/L, Body/M, et Label (DM Sans Medium 16).
- Utilisation : `font: var(--style-heading-m);` puis `letter-spacing: var(--style-heading-m-ls);`.
- **Toujours** ajouter juste après `font:` la ligne `font-variation-settings: var(--reglages-fraunces);` (titres) ou `var(--reglages-dm-sans);` (texte) : le raccourci `font` efface ces réglages.
- L'espacement des lettres Figma est en % : -1 % s'écrit `-0.01em`.
- Si une taille de la maquette ne correspond à aucun style, écris la valeur et indique-le dans un commentaire.

### Mise en page
- **Mobile d'abord** : on écrit les styles mobile, puis ce qui change en desktop dans `@media (min-width: 1024px)`.
- Marges latérales : variable `--marge` (20 px en mobile, 80 px en desktop, contenu limité à 1280 px).
- Respecte les espacements de la maquette au pixel près (padding, gap).

### Images
- Poids : une image ne dépasse pas 2 fois sa taille d'affichage. Photo avec transparence en WebP, autres images en JPEG (pas de PNG lourd).
- Les images viennent de Figma (outil `download_assets` / `get_design_context`), téléchargées dans `images/`. Ne jamais laisser de lien temporaire `figma.com/api/mcp/asset/…` dans le code.
- Images décoratives : `alt=""`. Photo et images porteuses de sens : un `alt` descriptif.

## Accessibilité (règles des composants Figma)

- Lien d'évitement « Aller au contenu » : premier élément focusable, vers `<main id="contenu" tabindex="-1">`.
- Menu « Projets » : un `<button aria-expanded aria-controls>`, panneau = liste de liens (pas de `role="menu"`). Ouverture au clic / Entrée / Espace, pas au survol. Échap ferme et rend le focus au bouton ; clic à l'extérieur ferme.
- Mobile : bouton « Menu » qui ouvre un menu plein écran.
- Lien « Mon CV (PDF) » : ouvre le PDF (`cv-anaelle-staelen.pdf`) dans un nouvel onglet (`target="_blank" rel="noopener"`, choix d'Anaëlle), sans attribut `download`. Nom accessible = « Mon CV (PDF, 2,7 Mo) (nouvel onglet) » (poids et « nouvel onglet » en texte `visuellement-cache`). Si le CV change, mettre à jour son poids sur toutes les pages.
- Liens externes (articles, YouTube, LinkedIn…) : ils s'ouvrent dans un nouvel onglet (`target="_blank" rel="noopener"`). Icône décorative (`alt=""`), et « (site externe, nouvel onglet) » ajouté au nom accessible (texte `visuellement-cache`).
- Logos clients (accueil) : défilement lent en boucle, avec une pastille sombre de 3 boutons (`aria-label` « Logo précédent », « Mettre en pause le défilement » / « Reprendre le défilement », « Logo suivant »). Pas de défilement automatique si `prefers-reduced-motion` ; pause au survol. La copie de la liste qui sert à la boucle est en `aria-hidden="true"` (logos lus une seule fois). Sans JavaScript, les logos restent fixes et les boutons cachés.
- Bloc « Plus de projets » (accueil, 4e case de la grille des projets) : deux cartes inclinées décoratives ; titre « Besoin d’en voir plus ? » en `<h3>`, bouton « Prendre contact » = lien `mailto:`, barre de progression en `aria-hidden="true"` (le « 70% » est écrit en texte). En mobile, on fait glisser la carte de devant au doigt pour échanger les cartes ; pastille sombre « Carte précédente » / « Carte 1 sur 2 » (`aria-live="polite"`) / « Carte suivante » pour le clavier. Si « Prendre contact » reçoit le focus alors que sa carte est derrière, elle revient devant. Pas de glissement animé si `prefers-reduced-motion`. Sans JavaScript et en desktop, cartes fixes et pastille cachée.
- Filtres de la page « Articles et talks » : de vrais `<button>` avec `aria-pressed` (« true » sur le filtre choisi) ; le nombre de contenus est annoncé en `aria-live="polite"`. Le lien « Articles » de la page en cours porte `aria-current="page"`.
- Ligne article et carte article : **seul le lien « Lire sur UX Republic » est cliquable** (choix d'Anaëlle, différent du composant Figma où le titre était le lien). Le titre de l'article est ajouté au nom accessible en texte `visuellement-cache`, pour que chaque lien ait un nom unique. Survol = soulignement plus épais ; focus = contour rubis 2 px.
- Focus visible partout : anneau 2 px blanc + 3 px rubis.
- Études de cas :
  - Sommaire : `<nav aria-labelledby>` avec un titre `<h2>`. En desktop, colonne collante ; en mobile, bouton « Sommaire de l'étude » (`aria-expanded`) qui ouvre la liste (Échap et clic extérieur ferment). Le lien de la partie en cours porte `aria-current="true"`.
  - Carrousel (mobile) : boutons ronds 48 × 48 avec `aria-label` « Écran précédent / suivant » ; au premier / dernier écran, `aria-disabled="true"` et opacité 40 %. Compteur « Écran 1 sur 3 » en `aria-live="polite"`. En desktop, une seule image montre tous les écrans.
  - Tableau « Indicateurs à suivre » : un vrai `<table>` (un `<tbody>` par objectif), réorganisé en groupes en mobile.
- Hiérarchie des titres : un seul `<h1>` par page, puis `<h2>` par section, `<h3>` dans les cartes.

## Adresse du site et partage

- Le site est en ligne sur https://anaelle-staelen-portfolio.netlify.app (Netlify, branche `main`).
- Chaque page a dans son `<head>` : favicon, adresse officielle (`canonical`) et balises d'aperçu de partage (`og:…`). Les adresses y sont complètes : **si l'adresse du site change, la remplacer dans toutes les pages.**
- Une nouvelle page doit recevoir ces mêmes balises et sa propre image dans `images/partage/`.

## Vérifier son travail

- Comparer la page avec la maquette Figma en **1440 px** et en **390 px** (et vérifier aussi 1024 px et 768 px).
- Pas de défilement horizontal, pas d'erreur dans la console.
- Tester les menus au clavier (Tab, Entrée, Échap).
- Audit Lighthouse (performance, accessibilité, bonnes pratiques, SEO) : viser 90 ou plus partout.

## Reste à faire (repéré par `À FAIRE` dans le code)

- Rien pour l'instant : toutes les pages de la maquette sont faites.
