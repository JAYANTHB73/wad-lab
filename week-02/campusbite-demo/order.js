// Order page: live total, validation, a confirmation dialog and the last order saved in localStorage.

const form = document.getElementById("order-form");
const studentInput = document.getElementById("student");
const itemSelect = document.getElementById("item");
const quantityInput = document.getElementById("quantity");
const pickupInput = document.getElementById("pickup");
const totalText = document.getElementById("total");
const message = document.getElementById("message");
const dialog = document.getElementById("confirm-dialog");
const lastOrderBox = document.getElementById("last-order");
const STORAGE_KEY = "campusbite-last-order";

// 1. Fill the drop-down from the MENU array
for (const item of MENU) {
    const option = document.createElement("option");
    option.value = item.name;
    option.textContent = item.name + " - Rs. " + item.price;
    itemSelect.appendChild(option);
}

// 2. Find the price of an item by its name
function findPrice(name) {
    for (const item of MENU) {
        if (item.name === name) return item.price;
    }
    return 0;
}

// 3. Show the live total, with a short highlight (CSS transition)
function updateTotal() {
    const quantity = Number(quantityInput.value);
    if (itemSelect.value === "" || !Number.isInteger(quantity) || quantity < 1 || quantity > 3) {
        totalText.textContent = "Choose an item and a quantity from 1 to 3.";
        return;
    }
    totalText.textContent = "Total: Rs. " + findPrice(itemSelect.value) * quantity;
    totalText.classList.add("flash");
    setTimeout(function () { totalText.classList.remove("flash"); }, 300);
}

// 4. Check every field and return an error message, or "" if all is fine
function findError() {
    const quantity = Number(quantityInput.value);
    if (studentInput.value.trim().length < 2) return "Enter your name (at least 2 letters).";
    if (itemSelect.value === "") return "Choose a menu item.";
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 3) return "Quantity must be a whole number from 1 to 3.";
    if (pickupInput.value === "") return "Choose a pickup time.";
    if (pickupInput.value < "08:00" || pickupInput.value > "15:00") return "Pickup time must be between 8 AM and 3 PM.";
    return "";
}

// 5. Show the saved last order (an object stored as JSON text)
function showLastOrder() {
    let saved = null;
    try {
        saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch (error) {
        saved = null;   // storage blocked or the saved text is not valid JSON
    }
    if (saved === null) {
        lastOrderBox.hidden = true;
        return;
    }
    document.getElementById("last-order-text").textContent =
        saved.quantity + " x " + saved.item + " at " + saved.pickup + " (Rs. " + saved.total + ")";
    lastOrderBox.hidden = false;
}

// 6. Submit: validate, save the order object, open the dialog
form.addEventListener("submit", function (event) {
    event.preventDefault();   // stop the page from reloading

    const error = findError();
    if (error !== "") {
        message.textContent = error;
        message.classList.add("error");
        return;
    }

    const order = {
        item: itemSelect.value,
        quantity: Number(quantityInput.value),
        pickup: pickupInput.value,
        total: findPrice(itemSelect.value) * Number(quantityInput.value)
    };

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
    } catch (error) {
        // Saving is optional; the preview still works
    }

    message.textContent = "";
    message.classList.remove("error");
    document.getElementById("confirm-text").textContent =
        "Thank you, " + studentInput.value.trim() + ". " + order.quantity + " x " + order.item +
        ", pickup at " + order.pickup + ". Total Rs. " + order.total + ". (Nothing was sent.)";
    dialog.showModal();
    showLastOrder();
});

// 7. Clear button: wait until the browser has reset the fields, then update the total
form.addEventListener("reset", function () {
    setTimeout(function () {
        updateTotal();
        message.textContent = "";
    }, 0);
});

document.getElementById("forget").addEventListener("click", function () {
    try { localStorage.removeItem(STORAGE_KEY); } catch (error) { }
    showLastOrder();
});

itemSelect.addEventListener("change", updateTotal);
quantityInput.addEventListener("input", updateTotal);

updateTotal();
showLastOrder();
