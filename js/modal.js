const modal = document.querySelector(".modal");
const btnOpen = document.querySelector("#btn-get");
const btnClose = document.querySelector(".modal_close");

const openModal = () => {
  modal.style.display = "block";
  document.body.style.overflow = "hidden";

  window.removeEventListener("scroll", showModalByScroll);
};

const closeModal = () => {
  modal.style.display = "none";
  document.body.style.overflow = "";
};

btnOpen.addEventListener("click", openModal);
btnClose.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

const modalTimer = setTimeout(() => {
  openModal();
}, 10000);

function showModalByScroll() {
  if (
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 1
  ) {
    openModal();
    clearTimeout(modalTimer);
    window.removeEventListener("scroll", showModalByScroll);
  }
}

window.addEventListener("scroll", showModalByScroll);
