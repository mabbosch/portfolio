"use strict";
const filters = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".project-card");
for (const button of filters) {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        for (const other of filters) {
            const active = other === button;
            other.classList.toggle("active", active);
            other.setAttribute("aria-pressed", String(active));
        }
        for (const card of cards) {
            const categories = (card.dataset.category || "").split(" ");
            card.hidden = filter !== "todos" && !categories.includes(filter);
        }
    });
}
