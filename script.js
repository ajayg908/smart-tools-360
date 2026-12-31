const searchBox = document.querySelector(".hero input");
const toolCards = document.querySelectorAll(".tool-card");

searchBox.addEventListener("input", function () {
    const searchText = searchBox.value.toLowerCase().trim();

    toolCards.forEach(function (card) {
        const toolName = card.innerText.toLowerCase();

        if (toolName.includes(searchText)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
});
