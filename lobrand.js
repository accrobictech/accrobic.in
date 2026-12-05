
document.addEventListener("DOMContentLoaded", () => {

  const brandingFilters =
    document.querySelectorAll(".branding-filter");

  const brandingCards =
    document.querySelectorAll(".branding-card");

  brandingFilters.forEach(filter => {

    filter.addEventListener("click", () => {

      brandingFilters.forEach(button =>
        button.classList.remove("active")
      );

      filter.classList.add("active");

      const selectedCategory = filter.dataset.filter;

      brandingCards.forEach(card => {

        const matches =
          selectedCategory === "all" ||
          card.dataset.category === selectedCategory;

        card.classList.toggle("hide", !matches);

      });

    });

  });

});
