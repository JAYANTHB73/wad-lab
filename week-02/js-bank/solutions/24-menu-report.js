// 24 · Menu report · Challenge (optional)
// SOLUTION: compare with your own answer. Other correct answers are possible.

const stock = [0, 5, 2, 0, 10];
let soldOut = 0;
let units = 0;
for (const quantity of stock) {
    if (quantity === 0) {
        soldOut++;
    }
    units = units + quantity;
}
console.log(soldOut, units);
