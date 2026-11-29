// Année courante dans le pied de page
const yearEl = document.querySelector(".current-year");
if (yearEl) {
  const year = String(new Date().getFullYear());
  yearEl.textContent = year;
  yearEl.setAttribute("datetime", year);
}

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
