// 20 · Sorting numbers · Practice (additional)
// SOLUTION: compare with your own answer. Other correct answers are possible.

const amounts = [400, 90, 1500, 250];
amounts.sort(function (a, b) {
    return a - b;
});
console.log(amounts.join(", "));
