// Année courante dans le pied de page
const yearEl = document.querySelector(".current-year");
if (yearEl) {
  const year = String(new Date().getFullYear());
  yearEl.textContent = year;
  yearEl.setAttribute("datetime", year);
}

// En-tête : fond noir dès que la page défile
const header = document.querySelector(".site-header");
if (header) {
  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

// Quintette : « Lire la suite » déplie la biographie.
// Le bouton est masqué quand le texte tient déjà en entier.
const moreButtons = document.querySelectorAll(".member-more");
moreButtons.forEach((button) => {
  const bio = document.getElementById(button.getAttribute("aria-controls"));
  if (!bio) return;
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Réduire" : "Lire la suite";
    bio.classList.toggle("is-expanded", open);
  });
});

const updateMoreButtons = () => {
  moreButtons.forEach((button) => {
    const bio = document.getElementById(button.getAttribute("aria-controls"));
    if (!bio || bio.classList.contains("is-expanded")) return;
    button.hidden = bio.scrollHeight <= bio.clientHeight + 1;
  });
};
updateMoreButtons();
window.addEventListener("resize", updateMoreButtons);
document.fonts?.ready.then(updateMoreButtons);

// Formulaire de contact : message de confirmation (à brancher sur un vrai service d'envoi)
const form = document.querySelector(".contact-form");
if (form) {
  const status = form.querySelector(".form-status");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "Merci ! Votre message a bien été envoyé.";
    status.hidden = false;
    form.reset();
  });
}
