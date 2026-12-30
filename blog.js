document.addEventListener("DOMContentLoaded", function () {

    const buttons = document.querySelectorAll("#articles .filter");
    const cards = document.querySelectorAll("#articles .card");

    buttons.forEach(button => {
        button.addEventListener("click", function () {

            const filter = this.dataset.filter;

            // Update active filter button
            buttons.forEach(btn => {
                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");
            });

            this.classList.add("active");
            this.setAttribute("aria-pressed", "true");

            // Filter article cards
            cards.forEach(card => {

                const categories = card.dataset.category.split(/\s+/);

                if (filter === "all" || categories.includes(filter)) {
                    card.hidden = false;
                    card.style.removeProperty("display");
                } else {
                    card.hidden = true;
                    card.style.setProperty("display", "none", "important");
                }

            });
        });
    });
});