/* =========================================================
   DÉFILEMENT DES LOGOS CLIENTS (page d'accueil)
   ---------------------------------------------------------
   - Les logos avancent lentement vers la gauche, en boucle.
   - Boutons : logo précédent, pause / lecture, logo suivant.
   - Le défilement s'arrête quand la souris est sur les logos.
   - Si la personne a demandé à réduire les animations dans les
     réglages de son appareil (« prefers-reduced-motion »),
     rien ne bouge tout seul : seuls les boutons font avancer.
   ========================================================= */

const zoneClients = document.querySelector(".clients__defilement");

if (zoneClients) {
  const piste = zoneClients.querySelector(".clients__piste");
  const liste = piste.querySelector(".clients__logos");
  const controles = document.querySelector(".clients__controles");
  const boutonPause = controles.querySelector('[data-action="pause"]');
  const iconePause = boutonPause.querySelector("img");

  // Vitesse du défilement automatique, en pixels par seconde (lent)
  const VITESSE = 30;
  // Durée du glissement quand on clique sur précédent / suivant (en ms)
  const DUREE_GLISSEMENT = 500;

  // L'appareil demande-t-il moins d'animations ?
  const reduireAnimations = window.matchMedia("(prefers-reduced-motion: reduce)");

  // 1. On ajoute une copie de la liste juste après : quand la première
  //    liste est sortie à gauche, la copie a pris sa place (effet de boucle).
  //    La copie est cachée aux lecteurs d'écran (sinon les logos seraient lus 2 fois).
  const copie = liste.cloneNode(true);
  copie.setAttribute("aria-hidden", "true");
  copie.removeAttribute("aria-label");
  copie.querySelectorAll("img").forEach(function (image) {
    image.alt = "";
  });
  piste.appendChild(copie);

  // 2. Les boutons n'apparaissent que maintenant (le JavaScript fonctionne)
  controles.hidden = false;

  // État du défilement
  let position = 0;              // de combien de pixels la piste a avancé
  let enPause = reduireAnimations.matches; // en pause d'office si moins d'animations
  let survol = false;            // la souris est-elle sur les logos ?
  let glissement = null;         // glissement en cours (précédent / suivant)
  let tempsPrecedent = null;

  // Largeur d'une liste complète (logos + écarts) : au-delà, on revient au début
  function largeurListe() {
    return copie.offsetLeft - liste.offsetLeft;
  }

  // Position de départ de chaque logo dans la liste
  function positionsDesLogos() {
    return Array.from(liste.children).map(function (logo) {
      return logo.offsetLeft - liste.offsetLeft;
    });
  }

  // Garde la position entre 0 et la largeur d'une liste (la boucle)
  function ramener(valeur) {
    const largeur = largeurListe();
    return ((valeur % largeur) + largeur) % largeur;
  }

  function afficher() {
    piste.style.transform = "translateX(" + (-position) + "px)";
  }

  // Met le bouton pause / lecture à jour (icône et nom lu par les lecteurs d'écran)
  function mettreAJourBoutonPause() {
    if (enPause) {
      boutonPause.setAttribute("aria-label", "Reprendre le défilement");
      iconePause.src = "images/clients/lecture.svg";
    } else {
      boutonPause.setAttribute("aria-label", "Mettre en pause le défilement");
      iconePause.src = "images/clients/pause.svg";
    }
  }

  // Fait glisser la piste jusqu'au logo voisin (sens = 1 : suivant, -1 : précédent)
  function allerAuLogo(sens) {
    const largeur = largeurListe();
    const depart = glissement ? glissement.arrivee : position;
    // On regarde les logos de la liste, et ceux des listes d'avant et d'après
    const positions = [];
    positionsDesLogos().forEach(function (p) {
      positions.push(p - largeur, p, p + largeur);
    });
    positions.sort(function (a, b) { return a - b; });

    let arrivee;
    if (sens > 0) {
      arrivee = positions.find(function (p) { return p > depart + 1; });
    } else {
      arrivee = positions.reverse().find(function (p) { return p < depart - 1; });
    }

    if (reduireAnimations.matches) {
      // Moins d'animations : on saute directement au logo
      glissement = null;
      position = ramener(arrivee);
      afficher();
    } else {
      glissement = { depart: position, arrivee: arrivee, debut: null };
    }
  }

  // Boucle d'animation : appelée environ 60 fois par seconde
  function animer(temps) {
    const ecoule = tempsPrecedent === null ? 0 : (temps - tempsPrecedent) / 1000;
    tempsPrecedent = temps;

    if (glissement) {
      if (glissement.debut === null) {
        glissement.debut = temps;
      }
      const avancement = Math.min((temps - glissement.debut) / DUREE_GLISSEMENT, 1);
      // Démarrage rapide puis ralenti à l'arrivée
      const adouci = 1 - Math.pow(1 - avancement, 3);
      position = glissement.depart + (glissement.arrivee - glissement.depart) * adouci;
      if (avancement === 1) {
        position = ramener(glissement.arrivee);
        glissement = null;
      }
    } else if (!enPause && !survol && !reduireAnimations.matches) {
      position = ramener(position + VITESSE * ecoule);
    }

    afficher();
    window.requestAnimationFrame(animer);
  }

  // Clics sur les boutons
  controles.addEventListener("click", function (evenement) {
    const bouton = evenement.target.closest("button");
    if (!bouton) {
      return;
    }
    const action = bouton.dataset.action;
    if (action === "pause") {
      enPause = !enPause;
      mettreAJourBoutonPause();
    } else if (action === "suivant") {
      allerAuLogo(1);
    } else if (action === "precedent") {
      allerAuLogo(-1);
    }
  });

  // Pause pendant que la souris est sur les logos (plus facile à lire)
  zoneClients.addEventListener("mouseenter", function () { survol = true; });
  zoneClients.addEventListener("mouseleave", function () { survol = false; });

  // Si le réglage « moins d'animations » change pendant la visite
  reduireAnimations.addEventListener("change", function () {
    if (reduireAnimations.matches) {
      enPause = true;
      mettreAJourBoutonPause();
    }
  });

  mettreAJourBoutonPause();
  window.requestAnimationFrame(animer);
}
