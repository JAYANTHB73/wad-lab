// Builds the menu cards from the MENU array (menu-data.js) and filters them as you type.

const breakfastList = document.getElementById("breakfast-list");
const lunchList = document.getElementById("lunch-list");
const searchBox = document.getElementById("search");
const noMatch = document.getElementById("no-match");

// Create ONE card for ONE item, using DOM methods (no HTML strings)
function createCard(item) {
    const card = document.createElement("article");
    card.className = "menu-card";

    const title = document.createElement("h3");
    title.textContent = item.name;

    const description = document.createElement("p");
    description.textContent = item.description;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = "Rs. " + item.price;

    const link = document.createElement("a");
    link.href = "order.html";
    link.textContent = "Order this";

    card.append(title, description, price, link);
    return card;
}

// Show only the items whose name or description contains the search text
function showMenu() {
    const text = searchBox.value.trim().toLowerCase();
    breakfastList.innerHTML = "";   // remove old cards (safe: we add no user text as HTML)
    lunchList.innerHTML = "";
    let shown = 0;

    for (const item of MENU) {
        const matches = item.name.toLowerCase().includes(text) ||
                        item.description.toLowerCase().includes(text);
        if (!matches) continue;

        const card = createCard(item);
        if (item.meal === "breakfast") {
            breakfastList.appendChild(card);
        } else {
            lunchList.appendChild(card);
        }
        shown++;
    }
    noMatch.hidden = shown > 0;
}

searchBox.addEventListener("input", showMenu);
showMenu();
