// Example 01: the core of JavaScript in one small file.
// Read each line, guess what it prints, then check the Console (F12).

// 1. Variables: const cannot be reassigned, let can
const studentName = "Ravi";
let quantity = 2;
const idliPrice = 35;

// 2. An expression: JavaScript works out the value
const total = quantity * idliPrice;
console.log(studentName, "pays Rs.", total);

// 3. A decision
if (total > 100) {
    console.log("Over budget");
} else {
    console.log("Within budget");
}

// 4. A function: reusable code with inputs (parameters) and an output (return)
function calculateBill(price, count) {
    return price * count;
}
console.log("Two dosas cost Rs.", calculateBill(55, 2));

// 5. An array and a loop
const menu = ["Idli", "Masala Dosa", "Upma"];
for (let i = 0; i < menu.length; i++) {
    console.log("Item", i + 1, ":", menu[i]);
}

// 6. An object
const item = { name: "Idli", price: 35 };
console.log(item.name, "costs Rs.", item.price);

// 7. Changing the page: find the element by its id and set its text
document.getElementById("result").textContent = studentName + " pays Rs. " + total;
