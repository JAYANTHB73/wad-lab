// Example 08: localStorage only stores TEXT.
// JSON.stringify turns an array or object into text; JSON.parse turns it back.

const KEY = "campusbite-cart";
const cartList = document.getElementById("cart-list");
const cartTotal = document.getElementById("cart-total");

// 1. Load the saved cart, or start with an empty array
function loadCart() {
    const text = localStorage.getItem(KEY);   // e.g. '[{"name":"Idli","price":35}]'
    if (text === null) {
        return [];
    }
    try {
        return JSON.parse(text);              // text -> real array
    } catch (error) {
        return [];                            // saved text was broken: start again
    }
}

function saveCart() {
    localStorage.setItem(KEY, JSON.stringify(cart));   // real array -> text
}

// 2. Draw the cart on the page
function showCart() {
    cartList.innerHTML = "";   // clear the old list (safe: we insert no user text as HTML)
    let total = 0;
    for (const item of cart) {
        const li = document.createElement("li");
        li.textContent = item.name + " - Rs. " + item.price;
        cartList.appendChild(li);
        total = total + item.price;
    }
    cartTotal.textContent = cart.length + " item(s). Total: Rs. " + total;
}

let cart = loadCart();

// 3. One listener for all "Add" buttons. data-name and data-price come from the HTML.
for (const button of document.querySelectorAll("button[data-name]")) {
    button.addEventListener("click", function () {
        cart.push({ name: button.dataset.name, price: Number(button.dataset.price) });
        saveCart();
        showCart();
    });
}

document.getElementById("empty-cart").addEventListener("click", function () {
    cart = [];
    saveCart();
    showCart();
});

showCart();
