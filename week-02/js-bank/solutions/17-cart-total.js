// 17 · Cart total · Practice (additional)
// SOLUTION: compare with your own answer. Other correct answers are possible.

const cart = [
    { name: "Book", price: 80, quantity: 3 },
    { name: "Pen", price: 20, quantity: 2 }
];
let total = 0;
for (const line of cart) {
    total = total + line.price * line.quantity;
}
if (total >= 250) {
    total = total * 0.9;
}
console.log(total.toFixed(2));
