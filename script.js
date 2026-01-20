

const modalServicii = document.getElementById("modal-servicii");
const modalExplore = document.getElementById("modal-explore");
const modalContact = document.getElementById("modal-contact");

const contractBtn = document.getElementById("contractBtn");
const exploreBtn = document.querySelector(".explore-btn");
const openModalBtns = document.querySelectorAll(".open-modal");
const closeBtns = document.querySelectorAll(".close");

// Deschide un modal
function openModal(modal) {
  if (modal) {
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }
}

// Închide toate modalurile
function closeModals() {
  [modalServicii, modalExplore, modalContact].forEach(m => m.style.display = "none");
  document.body.style.overflow = "auto";
}

// ====================
// Evenimente
// ====================

// Contract → Contact
if (contractBtn) {
  contractBtn.addEventListener("click", () => openModal(modalContact));
}

// Detalii servicii → Modal Servicii
openModalBtns.forEach(btn => {
  btn.addEventListener("click", () => openModal(modalServicii));
});

// Explorează → Galerie fullscreen
if (exploreBtn) {
  exploreBtn.addEventListener("click", (e) => {
    e.preventDefault();
    openModal(modalExplore);
  });
}

// Închidere la click pe X
closeBtns.forEach(btn => btn.addEventListener("click", closeModals));

// Închidere la click pe fundal
window.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal")) closeModals();
});
