# Portfolio — SAÉ 105 · Marcus MICHEL

## Mon positionnement

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| AC14.01 · Exploiter de manière autonome un environnement de développement efficace et productif | fait avec aide | Historique de commits réguliers du mercredi au vendredi (git log).« Structure des dossiers » (dossiers renommés en minuscules). Rechercher-remplacer en expression régulière dans VS Code pour corriger les dimensions des photos dans toutes les pages. |
| AC14.02 · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | fait avec aide | atelier-crevaison.html : <article class="workshop">, <dl> des infos pratiques, <time datetime>. ateliers.html : <search> autour du formulaire de filtre. Les 8 pages validées au W3C. Page fluide de 320 à 480 px (css/style.css, règle body). |
| AC14.03 · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | fait avec aide | src/js/script.js : lightbox, reprise de mon TP5. Carrousel, repris de mon TP3. Filtre des cartes par niveau à partir des attributs data-niveau et data-mois. |
| AC14.04 · Mettre en ligne une application Web en utilisant une solution d’hébergement standard | fait seul | Site en ligne : https://sae-105.marcus-michel.fr. Domaine personnel chez Infomaniak, DNS pointant vers Netlify. Dépôt manuel sur Netlify (une seule publication). README avec l'URL. Tag v1. |


## Ma trace

**Le moment**
Vendredi matin, sur la page d’accueil (`index.html`), en intégrant le carrousel des prochains ateliers :
les cartes s’affichaient écrasées, trop fines, avec un grand vide à gauche.

**Mon argumentation**
Pour transformer la liste en carrousel, il fallait ajouter la classe `carousel__item` sur chaque `<li>`.
Au lieu de modifier les `<li>` existants, j’en avais ajouté de nouveaux, vides, juste en dessous :
chaque carte avait donc un `<li>` vide (qui prenait la place de la carte dans le carrousel)
et l’ancien `<li>` sans classe (qui contenait la vraie carte, sans largeur).
J’ai d’abord cru à un problème de CSS ; en relisant le HTML ligne par ligne, j’ai vu les `<li>` en double
et j’ai fusionné chaque paire en un seul `<li class="carousel__item">`.
J’ai retenu qu’en CSS, une mise en page dépend de la structure HTML : une seule balise mal placée suffit à tout casser.
La prochaine fois, je passerai le validateur W3C après chaque modification.

**La composante essentielle illustrée**
Méthodologie : la validité et l’organisation du code. Il faut vérifier la structure HTML avant de chercher l’erreur dans le CSS.