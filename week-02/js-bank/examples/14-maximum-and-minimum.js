// 14 · Finding the largest value · Practice (additional)
// EXAMPLE: read it, run it, then change a value and run it again.

const prices = [55, 35, 90, 40];
let cheapest = prices[0];            // start with the first item
for (const price of prices) {
    if (price < cheapest) {
        cheapest = price;            // found a smaller one
    }
}
console.log(cheapest);               // 35
