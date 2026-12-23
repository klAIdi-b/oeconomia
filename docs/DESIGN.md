# Œconomia, principes de design

Identité validée le 10.12.2026. Les valeurs exactes sont dans les variables CSS au début de `index.html`, qui font foi, et dans la maquette `maquettes/identite-geist/`.

## L'idée

Un billet de banque déplié. Du papier, de l'encre, des rosaces, et la typographie d'une belle revue. Œconomia est le membre éditorial d'une famille de trois sites, avec TaCompta et Espace cours.

## Le socle commun aux trois sites

Papier clair (#F5F2EC), encre (#111014), police Geist, thème clair par défaut quel que soit l'appareil, sombre au choix du lecteur. Un changement de ce socle se décide pour les trois sites.

## Ce qui est propre à Œconomia

- **Vert sapin** (`--sapin`, #1E5A43) comme couleur dominante, jaune (`--jaune`, #FFD84D) pour signaler, toujours avec du texte à l'encre.
- **Geist Serif** pour les titres seulement, à partir d'environ 22 px. Une seule graisse, sans italique. Geist pour le texte, Geist Mono pour les chiffres alignés.
- **Une couleur par école de pensée** (`--c-classique`, `--c-keynes`, `--c-marx`…), constante sur tout le site. Le nom de l'école reste écrit, la couleur ne porte jamais seule le sens.

## Règles

- Toute couleur passe par une variable, avec sa valeur sombre.
- Un tableau large va dans un conteneur `.tablewrap`, pour défiler seul sans élargir la page sur téléphone.
- Un schéma a un `aria-label` qui dit ce qu'il montre.
- Les animations se coupent avec `prefers-reduced-motion`.
- Aucune police, image ou feuille de style chargée d'un autre site.
