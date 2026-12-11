/* ==========================================================================
   Clé de 15 — filtre des ateliers (page ateliers.html)
   IA : écrit avec Claude Opus 5.5 (Anthropic), relu par Marcus MICHEL — voir NOTES.md.

   Amélioration progressive : sans JavaScript, le formulaire recharge simplement
   la page et les 6 ateliers restent affichés. Avec JavaScript, les cartes sont
   filtrées sur place et le compteur annonce le résultat (aria-live sur le h2).
   ========================================================================== */

const formulaire = document.querySelector(".filters");
const cartes = document.querySelectorAll(".cards li[data-niveau]");
const compteur = document.querySelector("#compteur");

// Le script ne fait rien sur les pages sans liste d'ateliers
if (formulaire && cartes.length > 0 && compteur) {
  const nomsDesMois = {
    "2027-01": "janvier",
    "2027-02": "février",
  };

  // Affiche seulement les cartes du niveau et du mois choisis, puis met à jour le compteur
  function filtrer(niveau, mois) {
    let nombre = 0;

    cartes.forEach(function (carte) {
      // « Tous niveaux » (atelier libre) convient à tout le monde : la carte reste visible
      const bonNiveau =
        niveau === "tous" ||
        carte.dataset.niveau === niveau ||
        carte.dataset.niveau === "tous";
      const bonMois = carte.dataset.mois === mois;
      const visible = bonNiveau && bonMois;

      carte.hidden = !visible;
      if (visible) {
        nombre = nombre + 1;
      }
    });

    const nomDuMois = nomsDesMois[mois] || "";
    if (nombre === 0) {
      compteur.textContent = "Aucun atelier en " + nomDuMois;
    } else if (nombre === 1) {
      compteur.textContent = "1 atelier en " + nomDuMois;
    } else {
      compteur.textContent = nombre + " ateliers en " + nomDuMois;
    }
  }

  // Au clic sur « Filtrer » : on filtre sans recharger la page
  formulaire.addEventListener("submit", function (evenement) {
    evenement.preventDefault();
    const niveau = formulaire.elements.niveau.value;
    const mois = formulaire.elements.mois.value;
    filtrer(niveau, mois);

    // L'adresse garde le filtre : on peut la partager ou la mettre en favori
    history.replaceState(null, "", "?niveau=" + niveau + "&mois=" + mois);
  });

  // Au chargement : si l'adresse contient déjà un filtre (lien partagé, formulaire de la page 404),
  // on remplit le formulaire et on l'applique
  const parametres = new URLSearchParams(window.location.search);
  const champNiveau = formulaire.elements.niveau;
  const champMois = formulaire.elements.mois;

  // On n'accepte que des valeurs qui existent dans les listes déroulantes
  function existe(champ, valeur) {
    return Array.from(champ.options).some(function (option) {
      return option.value === valeur;
    });
  }

  const niveauDemande = parametres.get("niveau");
  const moisDemande = parametres.get("mois");

  if (niveauDemande && existe(champNiveau, niveauDemande)) {
    champNiveau.value = niveauDemande;
  }
  if (moisDemande && existe(champMois, moisDemande)) {
    champMois.value = moisDemande;
  }
  if (niveauDemande || moisDemande) {
    filtrer(champNiveau.value, champMois.value);
  }
}


// *** LIGHTBOX — ticket #3 (demande de Karim Benali) ***
// Pages où on la voit :
// - https://[TON-DOMAINE]/atelier-crevaison.html
// - https://[TON-DOMAINE]/atelier-freins.html
//
// Reprend la lightbox du TP5 (R112) : <dialog>, showModal(), attribut data-full-img
// et un seul écouteur sur document.body (délégation).
// Ajouts demandés par le client : Précédent, Suivant, Fermer, légende, compteur.
// Amélioration par rapport au TP5 (accessibilité) : data-full-img est posé sur un lien <a>
// qui entoure la photo, et non sur l'<img>. Un lien reçoit le focus : la photo s'ouvre
// aussi au clavier (Tab puis Entrée). Sans JavaScript, le lien ouvre simplement l'image.
// showModal() gère seul la touche Échap, le focus gardé dans la boîte, et le retour
// du focus sur la photo cliquée à la fermeture (on revient au même endroit de la fiche).
// Source : https://developer.mozilla.org/fr/docs/Web/HTML/Element/dialog
// IA : réécrit avec Claude Opus 5.5 (Anthropic) dans le style du TP5, relu par Marcus MICHEL.
// Prompt : « Réécris le JS du ticket #3 dans le style de mon TP5 : fonctions fléchées,
// délégation sur document.body, data-full-img, mêmes noms de variables ; garde le lien <a> ».

const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox img");
const lightboxCaption = document.querySelector("#lightbox figcaption");
const lightboxCounter = document.querySelector("#lightbox .lightbox__counter");
const photos = document.querySelectorAll("[data-full-img]");
let photoIndex = 0; // numéro de la photo ouverte (0 = la première)

// Affiche la photo numéro « index » dans la lightbox
const showPhoto = (index) => {
  // On boucle : après la dernière on revient à la première, avant la première on va à la dernière
  photoIndex = (index + photos.length) % photos.length;

  const photo = photos[photoIndex];
  const thumbnail = photo.querySelector("img");
  lightboxImg.src = photo.dataset.fullImg;
  lightboxImg.alt = thumbnail.alt;
  lightboxImg.width = thumbnail.width;
  lightboxImg.height = thumbnail.height;

  // La légende de la <figure> qui contient la photo, si elle en a une
  const caption = photo.closest("figure")?.querySelector("figcaption");
  lightboxCaption.textContent = caption ? caption.textContent : "";
  lightboxCaption.hidden = !caption;

  lightboxCounter.textContent = `${photoIndex + 1} / ${photos.length}`;
};

// Un clic sur une photo l'ouvre en grand (comme au TP5, un seul écouteur sur la page).
// closest() plutôt que matches() : le clic peut tomber sur l'<img> ou le <span> à l'intérieur du lien.
document.body.addEventListener("click", (evt) => {
  const photo = evt.target.closest("[data-full-img]");
  if (!photo) return;
  evt.preventDefault(); // on n'ouvre pas l'image seule dans l'onglet
  showPhoto([...photos].indexOf(photo));
  lightbox.showModal();
});

// Boutons Précédent, Suivant et Fermer
lightbox?.querySelector(".lightbox__button--prev").addEventListener("click", () => showPhoto(photoIndex - 1));
lightbox?.querySelector(".lightbox__button--next").addEventListener("click", () => showPhoto(photoIndex + 1));
lightbox?.querySelector(".lightbox__button--close").addEventListener("click", () => lightbox.close());

// Les flèches du clavier passent aussi d'une photo à l'autre
lightbox?.addEventListener("keydown", (evt) => {
  if (evt.key === "ArrowLeft") showPhoto(photoIndex - 1);
  if (evt.key === "ArrowRight") showPhoto(photoIndex + 1);
});

// Un clic sur le fond, autour de la photo, referme aussi
lightbox?.addEventListener("click", (evt) => {
  if (evt.target === lightbox) lightbox.close();
});


// *** CAROUSEL ***
// Page où on le voit : https://[TON-DOMAINE]/index.html (« Les prochains ateliers »)
//
// Reprend le carrousel du TP3 (R112) : défilement horizontal avec scroll-snap en CSS,
// et scrollBy() en JS pour les boutons Précédent et Suivant.
// Changements par rapport au TP3 :
// - on vérifie que le carrousel existe AVANT de chercher ses éléments
//   (sinon le script plante sur les pages qui n'en ont pas) ;
// - on défile de la largeur d'une carte, mesurée au moment du clic (l'écran peut avoir tourné) ;
// - un bouton est désactivé quand on est au début ou à la fin ;
// - pas de défilement animé si l'utilisateur a demandé moins d'animations.
// Source scrollBy : https://developer.mozilla.org/fr/docs/Web/API/Element/scrollBy
// IA : adapté avec Claude Opus 5.5 (Anthropic) à partir de mon TP3, relu par Marcus MICHEL.
// Prompt : « Adapte mon carrousel du TP3 aux cartes des prochains ateliers de l'accueil ».

const carousel = document.querySelector(".carousel__container");

if (carousel) {
  const prevButton = document.querySelector(".carousel__button--prev");
  const nextButton = document.querySelector(".carousel__button--next");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Largeur d'une carte + l'espace entre deux cartes
  const scrollAmount = () => {
    const premierItem = carousel.querySelector(".carousel__item");
    const gap = parseFloat(getComputedStyle(carousel).columnGap) || 0;
    return premierItem.clientWidth + gap;
  };

  const scrollCarousel = (direction) => {
    carousel.scrollBy({
      left: direction * scrollAmount(),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  prevButton.addEventListener("click", () => scrollCarousel(-1));
  nextButton.addEventListener("click", () => scrollCarousel(+1));

  // Au début, « Précédent » ne sert à rien ; à la fin, « Suivant » non plus
  const updateButtons = () => {
    const fin = carousel.scrollWidth - carousel.clientWidth - 1;
    prevButton.disabled = carousel.scrollLeft <= 0;
    nextButton.disabled = carousel.scrollLeft >= fin;
  };

  carousel.addEventListener("scroll", updateButtons);
  updateButtons();
}