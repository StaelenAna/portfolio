/* =========================================================
   ÉTUDE DE CAS : sommaire et carrousels
   ---------------------------------------------------------
   1. Le sommaire (mobile) : le bouton « Sommaire de l'étude »
      ouvre et ferme la liste des parties.
   2. Le sommaire (desktop et mobile) : le lien de la partie
      en cours de lecture est mis en avant.
   3. Les carrousels d'écrans (mobile) : flèches + compteur.
   ========================================================= */


/* ---------- 1. Ouvrir / fermer le sommaire (mobile) ---------- */

const boutonSommaire = document.querySelector(".sommaire__bouton");
const listeSommaire = document.getElementById("sommaire-liste");

function ouvrirSommaire(ouvrir) {
  boutonSommaire.setAttribute("aria-expanded", ouvrir ? "true" : "false");
}

boutonSommaire.addEventListener("click", function () {
  const estOuvert = boutonSommaire.getAttribute("aria-expanded") === "true";
  ouvrirSommaire(!estOuvert);
});

// Un clic sur une partie du sommaire referme la liste
listeSommaire.querySelectorAll("a").forEach(function (lien) {
  lien.addEventListener("click", function () {
    ouvrirSommaire(false);
  });
});

// Clic à l'extérieur : on ferme
document.addEventListener("click", function (evenement) {
  if (!evenement.target.closest(".sommaire")) {
    ouvrirSommaire(false);
  }
});

// Échap : on ferme et on rend le focus au bouton
document.addEventListener("keydown", function (evenement) {
  if (evenement.key === "Escape" && boutonSommaire.getAttribute("aria-expanded") === "true") {
    ouvrirSommaire(false);
    boutonSommaire.focus();
  }
});


/* ---------- 2. Partie en cours de lecture ----------
   « IntersectionObserver » prévient quand une partie passe
   dans le haut de l'écran : on met alors son lien en avant
   (aria-current="true", texte plus foncé). */

const liensSommaire = listeSommaire.querySelectorAll("a");

function marquerPartie(id) {
  liensSommaire.forEach(function (lien) {
    if (lien.getAttribute("href") === "#" + id) {
      lien.setAttribute("aria-current", "true");
    } else {
      lien.removeAttribute("aria-current");
    }
  });
}

const observateur = new IntersectionObserver(function (entrees) {
  entrees.forEach(function (entree) {
    if (entree.isIntersecting) {
      marquerPartie(entree.target.id);
    }
  });
}, {
  // Zone surveillée : une bande entre 20 % et 40 % de la hauteur de l'écran
  rootMargin: "-20% 0px -60% 0px"
});

liensSommaire.forEach(function (lien) {
  const partie = document.querySelector(lien.getAttribute("href"));
  if (partie) observateur.observe(partie);
});

marquerPartie("contexte"); // au chargement : la première partie


/* ---------- 3. Carrousels d'écrans (mobile) ---------- */

document.querySelectorAll(".carrousel").forEach(function (carrousel) {
  const bande = carrousel.querySelector(".carrousel__ecrans");
  const ecrans = bande.querySelectorAll("li");
  const compteur = carrousel.querySelector(".carrousel__compteur");
  const boutonPrecedent = carrousel.querySelector('[data-sens="-1"]');
  const boutonSuivant = carrousel.querySelector('[data-sens="1"]');
  let position = 0; // numéro de l'écran affiché (0 = le premier)

  // Distance entre deux écrans : largeur d'un écran + espace
  function pas() {
    return ecrans.length > 1 ? ecrans[1].offsetLeft - ecrans[0].offsetLeft : bande.clientWidth;
  }

  // Met à jour le compteur et grise la flèche inutile (premier / dernier écran)
  function mettreAJour(nouvellePosition) {
    if (nouvellePosition === position && compteur.dataset.pret) return;
    position = nouvellePosition;
    compteur.dataset.pret = "oui";
    compteur.textContent = "Écran " + (position + 1) + " sur " + ecrans.length;
    // aria-disabled (et non disabled) : le bouton reste atteignable au clavier
    boutonPrecedent.setAttribute("aria-disabled", position === 0 ? "true" : "false");
    boutonSuivant.setAttribute("aria-disabled", position === ecrans.length - 1 ? "true" : "false");
  }

  // Clic sur une flèche : on fait défiler d'un écran
  [boutonPrecedent, boutonSuivant].forEach(function (bouton) {
    bouton.addEventListener("click", function () {
      if (bouton.getAttribute("aria-disabled") === "true") return;
      const cible = position + Number(bouton.dataset.sens);
      bande.scrollTo({ left: cible * pas() });
      mettreAJour(cible);
    });
  });

  // Défilement au doigt : on recalcule l'écran affiché
  bande.addEventListener("scroll", function () {
    const finAtteinte = bande.scrollLeft + bande.clientWidth >= bande.scrollWidth - 2;
    const calcul = finAtteinte ? ecrans.length - 1 : Math.round(bande.scrollLeft / pas());
    mettreAJour(calcul);
  });

  mettreAJour(0);
});
