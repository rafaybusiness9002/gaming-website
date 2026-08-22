// ================================
// GAMEVERSE - SEARCH & FILTER
// ================================

const searchInput = document.querySelector(".search-box input");
const platformCards = document.querySelectorAll(".platform-card");

// Search platforms
searchInput.addEventListener("input", function () {

    const searchText = this.value.toLowerCase().trim();

    platformCards.forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();

        if (
            title.includes(searchText) ||
            description.includes(searchText)
        ) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });

});