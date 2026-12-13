// 17 · Cart total · Practice (additional)
// EXAMPLE: read it, run it, then change a value and run it again.

const cart = [
    { name: "Idli", price: 35, quantity: 2 },
    { name: "Dosa", price: 55, quantity: 1 }
];
let total = 0;
for (const line of cart) {
    total = total + line.price * line.quantity;
}
console.log(total);                  // 125
console.log(total.toFixed(2));       // "125.00" : always 2 decimal places
