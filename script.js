const buttons = document.querySelectorAll(".menu-toggle");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const details = button.nextElementSibling;
    details.classList.toggle("active");
    if (details.classList.contains("active")) {
      button.textContent = "Réduire";
    } else {
      button.textContent = "Découvrir";
    }
  });
});