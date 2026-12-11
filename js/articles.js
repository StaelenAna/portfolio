/* =========================================================
   FILTRES DE LA PAGE « ARTICLES ET TALKS »
   ---------------------------------------------------------
   Quand on clique sur un filtre :
   1. il devient « appuyé » (aria-pressed="true"), les autres non ;
   2. on cache les contenus d'un autre thème (attribut hidden) ;
   3. on met à jour le nombre de contenus (lu par les lecteurs d'écran).
   ========================================================= */

const filtres = document.querySelectorAll(".filtre");
// Tous les contenus filtrables : le webinaire et les cartes d'articles
const contenus = document.querySelectorAll("[data-theme]");
const nombre = document.getElementById("nombre-contenus");

filtres.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    const themeChoisi = bouton.dataset.filtre;

    // 1. Un seul filtre appuyé à la fois
    filtres.forEach(function (autre) {
      autre.setAttribute("aria-pressed", autre === bouton ? "true" : "false");
    });

    // 2. On montre ou on cache chaque contenu, et on compte ceux visibles
    let visibles = 0;
    contenus.forEach(function (contenu) {
      const garder = themeChoisi === "tout" || contenu.dataset.theme === themeChoisi;
      contenu.hidden = !garder;
      if (garder) {
        visibles = visibles + 1;
      }
    });

    // 3. Nouveau nombre de contenus
    nombre.textContent = visibles;
  });
});
