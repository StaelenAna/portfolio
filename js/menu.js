/* =========================================================
   MENUS : ouvrir et fermer
   ---------------------------------------------------------
   1. Le menu déroulant « Projets » (desktop)
   2. Le menu plein écran (mobile)
   3. Le sous-menu « Projets » dans le menu mobile
   Règles d'accessibilité (description du composant Figma) :
   - ouverture au clic, Entrée ou Espace (pas au survol) ;
   - Échap ferme et remet le focus sur le bouton ;
   - un clic à l'extérieur ferme aussi.
   ========================================================= */

/* Petite fonction utile : ouvre ou ferme un panneau lié à un bouton.
   « aria-expanded » dit aux lecteurs d'écran si le panneau est ouvert. */
function basculer(bouton, panneau, ouvrir) {
  bouton.setAttribute("aria-expanded", ouvrir ? "true" : "false");
  panneau.hidden = !ouvrir;
}


/* ---------- 1. Menu déroulant « Projets » (desktop) ---------- */

const boutonProjets = document.querySelector(".nav__bouton-projets");
const menuProjets = document.getElementById("menu-projets");

boutonProjets.addEventListener("click", function () {
  const estOuvert = boutonProjets.getAttribute("aria-expanded") === "true";
  basculer(boutonProjets, menuProjets, !estOuvert);
});

// Clic en dehors du bouton et du menu : on ferme
document.addEventListener("click", function (evenement) {
  const clicDansLeMenu = menuProjets.contains(evenement.target);
  const clicSurLeBouton = boutonProjets.contains(evenement.target);
  if (!clicDansLeMenu && !clicSurLeBouton) {
    basculer(boutonProjets, menuProjets, false);
  }
});


/* ---------- 2. Menu plein écran (mobile) ---------- */

const boutonMenu = document.querySelector(".nav__bouton-menu");
const menuMobile = document.getElementById("menu-mobile");
const boutonFermer = document.querySelector(".menu-mobile__fermer");

function ouvrirMenuMobile() {
  basculer(boutonMenu, menuMobile, true);
  document.body.classList.add("menu-ouvert"); // bloque le défilement derrière
  boutonFermer.focus();
}

function fermerMenuMobile() {
  basculer(boutonMenu, menuMobile, false);
  document.body.classList.remove("menu-ouvert");
  boutonMenu.focus(); // on rend le focus au bouton « Menu »
}

boutonMenu.addEventListener("click", ouvrirMenuMobile);
boutonFermer.addEventListener("click", fermerMenuMobile);

// Un clic sur un lien du menu mobile (ex. « Articles ») ferme le menu
menuMobile.querySelectorAll("a").forEach(function (lien) {
  lien.addEventListener("click", function () {
    basculer(boutonMenu, menuMobile, false);
    document.body.classList.remove("menu-ouvert");
  });
});


/* ---------- 3. Sous-menu « Projets » du menu mobile ---------- */

const boutonSousMenu = document.querySelector(".menu-mobile__bouton-projets");
const sousMenu = document.getElementById("sous-menu-projets");

boutonSousMenu.addEventListener("click", function () {
  const estOuvert = boutonSousMenu.getAttribute("aria-expanded") === "true";
  basculer(boutonSousMenu, sousMenu, !estOuvert);
});


/* ---------- Touche Échap : ferme le menu ouvert ---------- */

document.addEventListener("keydown", function (evenement) {
  if (evenement.key !== "Escape") return;

  if (!menuProjets.hidden) {
    basculer(boutonProjets, menuProjets, false);
    boutonProjets.focus();
  }
  if (!menuMobile.hidden) {
    fermerMenuMobile();
  }
});
