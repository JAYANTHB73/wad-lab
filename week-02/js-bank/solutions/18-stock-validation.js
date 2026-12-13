// 18 · Validating input · Practice (additional)
// SOLUTION: compare with your own answer. Other correct answers are possible.

let stock = 8;
function sell(quantity) {
    if (Number.isInteger(quantity) && quantity >= 1 && quantity <= stock) {
        stock = stock - quantity;
    }
}
sell(3);
console.log(stock);
sell(9);
console.log(stock);
