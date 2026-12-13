// Example 02: DOM + events
// The DOM is the page as JavaScript sees it. An event is something that happens, like a click.

// 1. Find the elements once and keep them in variables
const special = document.getElementById("special");
const dosaButton = document.getElementById("pick-dosa");
const biryaniButton = document.getElementById("pick-biryani");

// 2. Say what should happen when each button is clicked.
//    The function runs LATER, every time the click happens, not now.
dosaButton.addEventListener("click", function () {
    special.textContent = "Today's special: Masala Dosa (Rs. 55)";
});

biryaniButton.addEventListener("click", function () {
    special.textContent = "Today's special: Veg Biryani (Rs. 90)";
});
