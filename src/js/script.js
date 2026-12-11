/* ==========================================================================
   Clé de 15 — filtre des ateliers (page ateliers.html)
   IA : écrit avec Claude Opus 5.5 (Anthropic), relu par Marcus MICHEL — voir NOTES.md.
   Page où on le voit : http://sae-105.marcus-michel.fr
   Prompt : « Écris le filtre des ateliers par niveau et par mois, sans recharger la page ».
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
// Pages où on la voit : https://sae-105.marcus-michel.fr/atelier-crevaison
//                       https://sae-105.marcus-michel.fr/atelier-freins
// Reprend la lightbox de mon TP5 (R112) : <dialog>, showModal(), data-full-img, délégation sur body.
// Amélioration : data-full-img est sur un lien <a> pour que la photo s'ouvre aussi au clavier.
// Source : https://developer.mozilla.org/fr/docs/Web/HTML/Element/dialog
// IA : Claude Opus 5.5 (Anthropic). Prompt : « Réécris le JS du ticket #3 dans le style de mon TP5 ».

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

// *** CAROUSEL ***
// Page où on le voit : https://sae-105.marcus-michel.fr/
// Repris de mon TP3 (R112) : scroll-snap en CSS, scrollBy() en JS.
// Source : https://developer.mozilla.org/fr/docs/Web/API/Element/scrollBy
// IA : Claude Opus 5.5 (Anthropic). Prompt : « Adapte mon carrousel du TP3 aux cartes de l'accueil ».
  // La légende de la <figure> qui contient la photo, si elle en a une
  const caption = photo.closest("figure")?.querySelector("figcaption");
  lightboxCaption.textContent = caption ? caption.textContent : "";
  lightboxCaption.hidden = !caption;

  lightboxCounter.textContent = `${photoIndex + 1} / ${photos.length}`;
};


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
