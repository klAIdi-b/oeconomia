# Œconomia

Un site francophone d’histoire de la pensée économique, pour le grand public : vingt-quatre siècles de débats sur la valeur, la monnaie, les crises, le commerce et les inégalités.

- **Site en ligne** : https://klaidi-b.github.io/oeconomia/
- **Version de référence** (avec ŒconoChat) : https://claude.ai/artifact/7cm6THQkHe7xCzbPEPxpsH

## Contenu

- 39 portraits d’économistes, d’Aristote à Esther Duflo, en version courte et complète
- 66 notions expliquées, chacune avec une notice longue : raisonnement, preuves, cas, objections, texte source et quiz
- 15 dossiers sur les grandes questions, 10 controverses, 10 parcours guidés
- 3 grands dossiers de crise (krach de 1929, subprimes, dette de la zone euro) et neuf crises racontées phase par phase
- 360 exercices corrigés sur trois niveaux (douze par thème et par niveau), 12 fiches de méthode, 6 simulateurs
- un test de positionnement et une révision espacée des exercices

## Fonctionnement

Le site est une application d’une seule page, en HTML, CSS et JavaScript, sans serveur ni dépendance externe. Les notices, portraits et exercices sont chargés à la demande (`chargement.js`). Les progrès des visiteurs restent dans leur navigateur.

Pour l’essayer localement, il suffit de servir ce dossier avec n’importe quel serveur web statique, par exemple :

```
npx serve .
```

ŒconoChat, l’assistant qui fait parler les économistes, et le mode édition ne fonctionnent que dans la version publiée sur claude.ai.

## Application installable

Le site peut s’installer comme une application, sans passer par un store : bouton « Installer l’application » dans le menu Affichage (Aa) ou dans le menu mobile. Sur Chrome, Edge et Android, l’installation se fait en un clic ; sur iPhone, iPad et Mac (Safari), le bouton affiche la marche à suivre. Une fois installé, Œconomia s’ouvre en plein écran, avec son icône, et reste consultable hors ligne. Le site continue de fonctionner normalement dans le navigateur.

- `manifest.webmanifest` : nom, icônes, couleurs et raccourcis de l’application
- `sw.js` : le service worker (réseau d’abord pour les pages et les scripts, copie enregistrée en secours ; polices et images enregistrées). Sa liste `FICHIERS` énumère les fichiers enregistrés d’avance pour le hors-ligne ; un fichier absent de la liste s’enregistre quand on l’ouvre une première fois.
- `application.js` : balises d’en-tête de l’application, bouton d’installation, enregistrement de tout le site pour le hors-ligne (une fois par jour au plus), bandeau hors ligne, bouton Retour dans l’application installée

Rien de tout cela ne s’active dans la version claude.ai.

## Licence

© 2026 klAIdi-b. Sauf mention contraire, les textes, schémas, exercices et le code sont sous licence [Creative Commons BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr) : réutilisation libre, y compris commerciale, en citant « Œconomia, klAIdi-b » et en partageant les adaptations sous la même licence. Les polices (SIL Open Font License), les citations d’auteurs et les données de sources publiques font exception : voir [LICENSE.md](LICENSE.md).
