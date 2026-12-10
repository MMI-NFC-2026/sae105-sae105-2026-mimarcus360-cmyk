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
