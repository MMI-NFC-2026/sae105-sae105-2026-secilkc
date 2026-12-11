/*
 * Agrandissement des photos des fiches animaux (R112)
 * Pages où cette interaction est visible :
 *   /gaia.html
 *   /hector.html
 */

const photos = document.querySelectorAll(".fiche__photo img, .galerie__liste img");

if (photos.length > 0) {
  initialiserAgrandissement(Array.from(photos));
}

function initialiserAgrandissement(images) {
  const boite = creerBoite(images.length > 1);
  let courante = 0;

  function afficher(index) {
    courante = (index + images.length) % images.length;

    const image = images[courante];
    const figure = image.closest("figure");
    const legende = figure ? figure.querySelector("figcaption") : null;

    boite.image.alt = image.alt;
    boite.image.src = image.src.replace(/-(480|600|800)\.webp$/, "-1200.webp");

    boite.legende.textContent = legende ? legende.textContent : "";
    boite.legende.hidden = !legende;

    boite.compteur.textContent = "Photo " + (courante + 1) + " sur " + images.length;
  }

  images.forEach((image, index) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "photo-bouton";
    bouton.setAttribute("aria-haspopup", "dialog");
    bouton.setAttribute("aria-label", "Agrandir la photo : " + image.alt);

    image.replaceWith(bouton);
    bouton.append(image);

    bouton.addEventListener("click", () => {
      afficher(index);
      boite.dialogue.showModal();
    });
  });

  boite.image.addEventListener("error", () => {
    const origine = images[courante].src;
    if (boite.image.src !== origine) {
      boite.image.src = origine;
    }
  });

  boite.precedent.addEventListener("click", () => afficher(courante - 1));
  boite.suivant.addEventListener("click", () => afficher(courante + 1));
  boite.fermer.addEventListener("click", () => boite.dialogue.close());

  boite.dialogue.addEventListener("click", (evenement) => {
    if (evenement.target === boite.dialogue) {
      boite.dialogue.close();
    }
  });

  boite.dialogue.addEventListener("keydown", (evenement) => {
    if (evenement.key === "ArrowLeft") {
      afficher(courante - 1);
    }
    if (evenement.key === "ArrowRight") {
      afficher(courante + 1);
    }
  });
}

function creerBoite(plusieursPhotos) {
  const dialogue = document.createElement("dialog");
  dialogue.className = "agrandi";
  dialogue.setAttribute("aria-label", "Photo agrandie");

  dialogue.innerHTML = `
    <button class="agrandi__bouton agrandi__fermer" type="button" aria-label="Fermer la photo">✕</button>
    <figure class="agrandi__figure">
      <img class="agrandi__image" alt="">
      <figcaption class="agrandi__legende" hidden></figcaption>
    </figure>
    <div class="agrandi__commandes">
      <button class="agrandi__bouton agrandi__precedent" type="button" aria-label="Photo précédente">←</button>
      <p class="agrandi__compteur" aria-live="polite"></p>
      <button class="agrandi__bouton agrandi__suivant" type="button" aria-label="Photo suivante">→</button>
    </div>
  `;

  dialogue.querySelector(".agrandi__commandes").hidden = !plusieursPhotos;
  document.body.append(dialogue);

  return {
    dialogue: dialogue,
    image: dialogue.querySelector(".agrandi__image"),
    legende: dialogue.querySelector(".agrandi__legende"),
    compteur: dialogue.querySelector(".agrandi__compteur"),
    precedent: dialogue.querySelector(".agrandi__precedent"),
    suivant: dialogue.querySelector(".agrandi__suivant"),
    fermer: dialogue.querySelector(".agrandi__fermer")
  };
}