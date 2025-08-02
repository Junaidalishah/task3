document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const teamCards = document.querySelectorAll(".team-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const filterRole = button.getAttribute("data-role");

      teamCards.forEach((card) => {
        const cardRole = card.getAttribute("data-role");

        if (filterRole === "all" || cardRole === filterRole) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
});
