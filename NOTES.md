# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette
- Maquette mobile sur Figma à partir du kit 2 (charte « Artisanal chaleureux »), avec mes variables : couleurs, tailles de texte, polices (Bricolage Grotesque pour les titres, Atkinson Hyperlegible Next pour le texte).
- J’ai conçu moi-même la page 404 et l’état ouvert du menu, absents des wireframes.
- Ajouts en cours de semaine, reportés dans la maquette : l’encadré « Bourse aux vélos » (ticket #2), l’état ouvert de la photo agrandie (ticket #3), le carrousel des prochains ateliers.
- Difficulté : l’ombre des photos en bichromie (#66220a) n’était pas dans mes variables ; je l’ai mesurée sur la maquette.

## Le HTML
- Les sept pages + la 404 en HTML sémantique : landmarks (header, nav, main, footer), fil d’Ariane en <ol>, un <label> par champ, <dl> pour les infos pratiques, <time datetime> pour les dates, <search> autour des formulaires de recherche.
- Photos rangées dans assets/img/, avec leurs vraies dimensions en width et height.
- Difficulté : les noms de dossiers en majuscules (Assets, Img), corrigés en minuscules parce que le serveur en ligne fait la différence.
- Validation W3C : une erreur sur le select obligatoire du formulaire (pas d’option vide), corrigée en retirant required.
- En intégrant le carrousel, j’avais ajouté un <li> vide au lieu de mettre la classe sur le <li> existant ; la carte s’affichait écrasée.

## Le CSS
- Les variables reprises de Figma, puis des rôles (--fond, --texte, --accent…) plutôt que les couleurs directes : une couleur se change à un seul endroit.
- Mobile uniquement : sur grand écran, la page garde une largeur de téléphone (480 px), centrée. J’avais d’abord une mise en page ordinateur, supprimée car le sujet demande un site mobile.
- Les nouvelles classes suivent BEM (event__title, carousel__item, lightbox__button).

## Le défi de ma charte
- Bichromie des photos : la photo passe en niveaux de gris (filter: grayscale), se fond sur un conteneur brun rouille avec mix-blend-mode: screen (les ombres), puis un calque pêche en multiply donne les lumières.
- Difficulté : sans la couleur #66220a (absente des variables Figma), les photos sortaient noires.
- Lisibilité : aucun texte n’est posé sur les photos, donc la bichromie ne gêne pas la lecture.

## L’accessibilité
- Les alt de CONTENU.md ne décrivaient pas les photos fournies : je les ai réécrits pour décrire ce qu’on voit vraiment.
- Les icônes ont un alt="" parce qu’elles sont décoratives, le texte est juste à côté.
- Contrastes calculés pour chaque couleur de texte (tous ≥ 4,5:1). Le contour sable de la maquette (#CFC3AD, 1,3:1) était trop clair pour les champs : remplacé par #857D70 (3:1).
- Lien « Aller au contenu », focus visible partout, cibles tactiles de 44 px.
- Dans le pied de page, « Courriel : » et « Téléphone : » sont masqués à l’écran (comme la maquette) mais lus par les lecteurs d’écran.

## Le poids des pages
- Photos exportées en 1920 px alors qu’elles s’affichent sur moins de 600 px : réduites à 800 px (960 px pour l’accroche), en AVIF. 509 Ko → 332 Ko.
- Vidéo : 4K de 55 Mo → 1280 px en H.264 sans son, 1 Mo, chargée seulement au clic (preload="none").
- Polices en woff2, sous-ensemble latin seulement.

## Le JavaScript
Tout est dans src/js/script.js, chaque interaction porte en commentaire l’adresse de sa page.
- Menu (toutes les pages) : popover vu en TP, sans JavaScript. J’ai ajouté en CSS une transition (@starting-style) et le blocage du défilement quand il est ouvert.
- Carrousel (accueil) : repris de mon TP3 (scroll-snap + scrollBy). Changements : le script vérifie que le carrousel existe, les boutons sont grisés au début et à la fin.
- Photos agrandies (fiches, ticket #3) : reprise de ma lightbox du TP5 (<dialog>, showModal, data-full-img, délégation sur body), avec Précédent, Suivant, Fermer et la légende. data-full-img est sur un lien <a> au lieu de l’<img>, pour que la photo s’ouvre aussi au clavier.
- Filtre des ateliers (liste) : filtre les cartes sans recharger la page, met à jour le compteur ; sans JavaScript, la page reste utilisable.

## L’IA
J’ai utilisé Claude (Opus 5.5, Anthropic) toute la semaine. Le modèle et le prompt sont en commentaire en haut de chaque fichier.
- Ce que Claude a écrit : la première version du HTML des 7 pages et de la 404, la plus grande partie du CSS (à partir de mes variables Figma et de mes captures de maquette), le JavaScript du filtre, la lightbox (réécrite ensuite dans le style du cours) et le carrousel, les 4 logos SVG des partenaires fictifs, la compression de la vidéo et le redimensionnement des photos.
- Mes questions : comment intégrer la charte et le défi bichromie, comment corriger les écarts entre mon site et ma maquette, comment traiter les deux tickets du client, comment faire un carrousel et une lightbox qui ressemblent à mes TP.
- Ce que j’ai vérifié moi-même : validation W3C des pages, chemins des images, textes comparés à CONTENU.md, comparaison écran par écran avec ma maquette, test au clavier et en vue mobile.
- Ce que j’ai corrigé ou refusé : l’erreur du select signalée par le validateur, les alt qui ne correspondaient pas aux photos ; j’ai renoncé à mettre des logos de vraies marques (Michelin, Look…) comme partenaires ; j’ai fait réécrire la lightbox pour qu’elle ressemble au code vu en TP.
- Ce que j’ai retenu : <dialog> et showModal gèrent seuls le focus et la touche Échap ; scroll-snap pour un carrousel ; la bichromie avec filter et mix-blend-mode.

## La mise en ligne
- Publié une seule fois sur Netlify (dépôt manuel, sans relier GitHub) : 
- Nom de domaine : l’interface d’Infomaniak ne répondait pas le jour du rendu, je n’ai pas pu configurer le DNS.