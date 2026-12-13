// 13 · Going through an array · Practice (additional)
// EXAMPLE: read it, run it, then change a value and run it again.

const prices = [35, 55, 40];
let total = 0;
for (const price of prices) {        // for...of visits every item in turn
    total = total + price;
}
console.log(total);                  // 130
console.log(total / prices.length);  // average
