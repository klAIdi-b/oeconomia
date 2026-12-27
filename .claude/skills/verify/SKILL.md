---
name: verify
description: Vérifie qu'un changement d'Œconomia marche vraiment, en visitant le site dans un navigateur au format téléphone (chaque adresse ouvre sa page, rien ne dépasse, aucun texte cassé, aucun autre site contacté, tout disponible hors ligne), puis contrôle les faits et le style. À utiliser après tout changement de contenu ou de code, avant de dire que c'est terminé.
argument-hint: "[page ou contenu changé, facultatif]"
---

Vérifier : $ARGUMENTS

1. **Dire ce qui doit être vrai** pour le lecteur une fois le changement fait.
2. **Visiter le site** depuis le dossier qui contient `index.html` :
   - `node .claude/skills/verify/parcours.mjs vq-loyer` pour la page changée (une partie de son adresse suffit) ;
   - `node .claude/skills/verify/parcours.mjs` pour toutes les rubriques et un échantillon de pages ;
   - `node .claude/skills/verify/parcours.mjs --tout` pour toutes les pages (environ une minute), avant une mise en ligne ou après un changement de code ou de style.

   Si Playwright manque : `npm i --no-save playwright && npx playwright install chromium`, une seule fois. Ne pas enregistrer `node_modules/` dans git.
3. **Faits** : pour tout texte ajouté ou modifié, relever chaque chiffre, date, citation et référence, puis le retrouver dans une source ouverte pendant cette session. Lister à part ce qui n'a pas pu être vérifié, sans l'arrondir en « vérifié ».
4. **Calculs** : refaire chaque calcul d'un exercice ou d'un corrigé, sans regarder la réponse écrite.
5. **Style** : relire à voix haute, avec `.claude/rules/redaction.md`. Signaler tout passage dont le sens a changé.
6. **Interaction** : dans un simulateur, un quiz ou un exercice, essayer une valeur extrême, une réponse vide, recommencer, recharger au milieu.
7. **Regarder** la page à 360 et 1366 px, en clair et en sombre.
8. **Un défaut** : le corriger, puis reprendre au point 2.

Le script vérifie que les pages marchent, pas qu'elles disent vrai. Les points 3 et 4 comptent donc autant que le point 2.

Compte rendu en français, sans jargon : ce qui a été vérifié et comment, ce qui a été corrigé, ce qui n'a pas pu être vérifié.
