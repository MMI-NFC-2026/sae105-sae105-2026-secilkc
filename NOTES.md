# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

J'ai relevé la charte du kit n° 8 (« Éditorial sobre ») dans les deux templates Figma : 4 couleurs de base (texte, accent, texte secondaire, surface), deux polices (Newsreader pour les titres, Libre Franklin pour le texte), une marge de 24 px et des rayons de 2 px. Les cadres sont nommés comme les fichiers HTML (Accueil, animaux, gaia…). [Ce que j'ai dessiné moi-même : page 404, boutons du carrousel…]

## Le HTML

Une page par fichier, avec le même `header` et le même `footer` partout, un seul `h1` par page et des `section` avec un titre. Le fil d'Ariane est une `nav` avec une liste ordonnée. Les formulaires utilisent les attributs natifs (`type`, `autocomplete`, `required`, `label` relié par `for`). Le menu mobile est un `popover`, donc sans JavaScript. Difficulté : choisir entre `section` et `div`.

## Le CSS

Tout part des variables de la charte (`--texte`, `--accent`, `--fond`…), nommées par rôle et non par couleur. J'ai mis `box-sizing: border-box` partout, une mise en page en flexbox, des classes en BEM (`.carte__titre`) et une approche mobile d'abord : la maquette fait 360 px, puis deux media queries (48 rem et 60 rem). Les petites icônes sont des masques CSS, pour qu'elles prennent la couleur du texte. Difficulté : les chemins des fichiers (`medias/images/`, `src/fonts/`) ne correspondaient pas au CSS au début, donc rien ne s'affichait.

## Le défi de ma charte

Le défi était la typographie fine : lettrine sur le chapô (`::first-letter` avec `initial-letter`), titres équilibrés (`text-wrap: balance`) et césure (`hyphens`). Firefox ne gère pas `initial-letter`, donc j'ai ajouté un repli avec `@supports not`, en flottant la première lettre. La césure est automatique dans le texte courant, mais coupée sur les titres, les étiquettes et les boutons, pour ne pas couper « Adopter » en deux.

## L’accessibilité

La page courante est signalée par `aria-current` et un soulignement, pas seulement par la couleur. Les `alt` décrivent ce que l'image apporte, et sont vides pour le cœur décoratif du logo. Le focus est visible au clavier (`:focus-visible`), les cibles tactiles font au moins 44 px, aucun texte ne passe sous 14 px et les bordures des champs sont assez contrastées. Chaque carte est entièrement cliquable. [Vérifié au clavier et avec le validateur : à compléter.] Reste à faire : sous-titres de la vidéo.

## Le poids des pages

Les photos sources faisaient jusqu'à 1600 px. Je les ai redimensionnées à la taille réellement affichée (480, 600, 800 px) et recompressées en WebP : les 12 images utilisées sont passées de 684 ko à 232 ko, la plus lourde pèse 47 ko. Les images sont recadrées en CSS (`aspect-ratio` et `object-fit`), avec `width` et `height` dans le HTML pour éviter que la page saute, et `loading="lazy"` sous la ligne de flottaison. Les polices sont des `woff2` avec `font-display: swap`.

## Le JavaScript

[Pour l'instant, le site fonctionne sans JavaScript : menu en popover, validation native des formulaires.] Reste à faire : le carrousel de l'accueil (boutons Précédent et Suivant). Les filtres de la page animaux envoient seulement un formulaire GET, ils ne filtrent pas encore la liste.

## L’IA

J'ai utilisé Claude pour générer une première version du HTML et du CSS à partir du cours et de la maquette Figma, puis pour corriger mes pages. Il fallait tout vérifier : il avait oublié la césure demandée dans le brief, laissé des liens trop petits pour le tactile (40 px au lieu de 44), et supposé des chemins de fichiers qui n'étaient pas les miens. 