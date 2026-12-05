
document.addEventListener("DOMContentLoaded", () => {
  const filters = document.querySelectorAll(".social-filter");
  const cards = document.querySelectorAll(".social-card");

  filters.forEach(filter => {
    filter.addEventListener("click", () => {

      // Update active filter
      filters.forEach(btn => btn.classList.remove("active"));
      filter.classList.add("active");

      const category = filter.dataset.filter;

      // Filter projects
      cards.forEach(card => {
        const matches =
          category === "all" ||
          card.dataset.category === category;

        card.classList.toggle("hide", !matches);
      });

    });
  });
});
