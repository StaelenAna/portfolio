/* =========================================================
   PLUS DE PROJETS : échanger les deux cartes en mobile
   ---------------------------------------------------------
   - On fait glisser la carte de devant avec le doigt (ou la souris) :
     si on la tire assez loin, elle part sur le côté puis repasse
     derrière l'autre carte.
   - Les boutons « Carte précédente / suivante » font la même chose
     (pour le clavier et les lecteurs d'écran).
   - En desktop (1024 px et plus), rien ne bouge.
   - Sans JavaScript, les cartes restent fixes et les boutons cachés.
   ========================================================= */

(function () {
  const bloc = document.querySelector('.plus-projets');
  if (!bloc) return;

  const pile = bloc.querySelector('.plus-projets__pile');
  const carteContact = bloc.querySelector('.plus-projets__carte--contact');
  const carteChargement = bloc.querySelector('.plus-projets__carte--chargement');
  const controles = bloc.querySelector('.plus-projets__controles');
  const compteur = bloc.querySelector('.plus-projets__compteur');

  // Distance (en px) à partir de laquelle un glissement échange les cartes
  const SEUIL = 70;
  // Durée pendant laquelle la carte « jetée » reste sur le côté (en ms)
  const DUREE_SORTIE = 250;

  const ecranMobile = window.matchMedia('(max-width: 1023.98px)');
  const moinsDanimations = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Le JavaScript marche : on montre les boutons
  controles.hidden = false;

  // Quelle carte est devant ? (contact au départ, comme dans la maquette)
  function carteDevant() {
    return bloc.classList.contains('plus-projets--inverse') ? carteChargement : carteContact;
  }

  // Met à jour le texte « Carte 1 sur 2 » (lu par les lecteurs d'écran)
  function majCompteur() {
    const numero = carteDevant() === carteContact ? 1 : 2;
    compteur.textContent = 'Carte ' + numero + ' sur 2';
  }

  let enCours = false; // vrai pendant l'animation d'échange

  // Échange les cartes. « sens » vaut -1 (vers la gauche) ou 1 (vers la droite).
  function echanger(sens, sansAnimation) {
    if (enCours) return;
    const devant = carteDevant();

    // Moins d'animations demandées, ou échange immédiat : on change juste de place
    if (sansAnimation || moinsDanimations.matches) {
      devant.style.removeProperty('--glisse');
      bloc.classList.toggle('plus-projets--inverse');
      majCompteur();
      return;
    }

    enCours = true;
    // 1. La carte de devant part sur le côté (85 % de sa largeur)
    bloc.classList.remove('plus-projets--glisse');
    devant.style.setProperty('--glisse', sens * devant.offsetWidth * 0.85 + 'px');

    // 2. Puis elle repasse derrière l'autre carte, qui prend sa place devant
    setTimeout(function () {
      bloc.classList.toggle('plus-projets--inverse');
      devant.style.removeProperty('--glisse');
      majCompteur();
      enCours = false;
    }, DUREE_SORTIE);
  }

  // Boutons précédent / suivant
  controles.addEventListener('click', function (evenement) {
    const bouton = evenement.target.closest('button');
    if (!bouton) return;
    echanger(bouton.dataset.sens === 'precedent' ? 1 : -1);
  });

  // Si on arrive au clavier (Tab) sur « Prendre contact » alors que sa carte
  // est derrière, on la ramène devant pour qu'elle soit visible
  carteContact.addEventListener('focusin', function () {
    if (ecranMobile.matches && carteDevant() !== carteContact) {
      echanger(1, true);
    }
  });

  // ----- Glisser avec le doigt -----
  let departX = 0;
  let departY = 0;
  let ecart = 0;
  let suiviEnCours = false; // le doigt est posé
  let glisse = false;       // le geste est bien horizontal : on tire la carte
  let ignorerClic = false;  // évite d'ouvrir « Prendre contact » après un glissement

  pile.addEventListener('pointerdown', function (evenement) {
    if (!ecranMobile.matches || enCours) return;
    suiviEnCours = true;
    glisse = false;
    ecart = 0;
    departX = evenement.clientX;
    departY = evenement.clientY;
  });

  pile.addEventListener('pointermove', function (evenement) {
    if (!suiviEnCours) return;
    const dx = evenement.clientX - departX;
    const dy = evenement.clientY - departY;

    // On ne commence à tirer la carte que si le geste est surtout horizontal
    if (!glisse) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
      glisse = true;
      bloc.classList.add('plus-projets--glisse');
      // On enlève le texte éventuellement sélectionné par le geste
      window.getSelection().removeAllRanges();
      pile.setPointerCapture(evenement.pointerId);
    }

    ecart = dx;
    carteDevant().style.setProperty('--glisse', dx + 'px');
  });

  function finDuGeste() {
    if (!suiviEnCours) return;
    suiviEnCours = false;
    if (!glisse) return;

    glisse = false;
    // Le « clic » envoyé juste après le geste sera ignoré (pendant 300 ms seulement)
    ignorerClic = true;
    setTimeout(function () { ignorerClic = false; }, 300);
    bloc.classList.remove('plus-projets--glisse');

    if (Math.abs(ecart) > SEUIL) {
      // Tirée assez loin : les cartes s'échangent
      echanger(ecart > 0 ? 1 : -1);
    } else {
      // Pas assez loin : la carte revient à sa place
      carteDevant().style.removeProperty('--glisse');
    }
  }

  // Empêche le navigateur de « déplacer » du texte sélectionné à la place des cartes
  pile.addEventListener('dragstart', function (evenement) {
    if (ecranMobile.matches) evenement.preventDefault();
  });

  pile.addEventListener('pointerup', finDuGeste);
  pile.addEventListener('pointercancel', finDuGeste);

  // Après un glissement, le navigateur envoie un « clic » : on l'annule
  pile.addEventListener('click', function (evenement) {
    if (ignorerClic) {
      evenement.preventDefault();
      ignorerClic = false;
    }
  }, true);

  // En passant en desktop, on remet les cartes dans l'ordre de la maquette
  ecranMobile.addEventListener('change', function () {
    if (!ecranMobile.matches) {
      bloc.classList.remove('plus-projets--inverse', 'plus-projets--glisse');
      carteContact.style.removeProperty('--glisse');
      carteChargement.style.removeProperty('--glisse');
      majCompteur();
    }
  });
})();
