// Example 05: localStorage keeps small pieces of TEXT in this browser, even after a refresh.
// It is NOT a database and NOT secure. Never store passwords in it.

const mealSelect = document.getElementById("meal");
const message = document.getElementById("message");
const KEY = "campusbite-favourite-meal";   // the name under which we save

// 1. When the page opens, read the saved value (null if nothing is saved)
const saved = localStorage.getItem(KEY);
if (saved !== null) {
    mealSelect.value = saved;
    message.textContent = "Welcome back! Your favourite is " + saved + ".";
}

// 2. Save
document.getElementById("save").addEventListener("click", function () {
    localStorage.setItem(KEY, mealSelect.value);
    message.textContent = "Saved " + mealSelect.value + ". Now refresh the page.";
});

// 3. Forget
document.getElementById("forget").addEventListener("click", function () {
    localStorage.removeItem(KEY);
    mealSelect.selectedIndex = 0;
    message.textContent = "Forgotten. Refresh: nothing is remembered now.";
});
