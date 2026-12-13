// Example 03: read form values, convert them, calculate, show the result

const itemSelect = document.getElementById("item");
const quantityInput = document.getElementById("quantity");
const bill = document.getElementById("bill");

function updateBill() {
    // .value is ALWAYS a string, so convert it with Number()
    const price = Number(itemSelect.value);
    const quantity = Number(quantityInput.value);

    // Check before calculating. Number("") is 0, so a blank box is caught by quantity < 1.
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 3) {
        bill.textContent = "Choose a quantity from 1 to 3.";
        bill.className = "message error";
        return;   // stop here
    }

    bill.textContent = "Total: Rs. " + price * quantity;
    bill.className = "message success";
}

// "change" fires when a new option is chosen; "input" fires on every key press
itemSelect.addEventListener("change", updateBill);
quantityInput.addEventListener("input", updateBill);

updateBill();   // show the first total when the page opens
