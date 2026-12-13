// 20 · Sorting numbers · Practice (additional)
// EXAMPLE: read it, run it, then change a value and run it again.

const prices = [55, 120, 35, 85];
// sort() alone compares as TEXT, so 120 would come before 35!
prices.sort(function (a, b) {
    return a - b;                    // negative: a first. positive: b first.
});
console.log(prices.join(", "));      // 35, 55, 85, 120
