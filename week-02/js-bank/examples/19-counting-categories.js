// 19 · Counting with an object · Practice (additional)
// EXAMPLE: read it, run it, then change a value and run it again.

const orders = ["Tea", "Dosa", "Tea", "Idli", "Tea"];
const counts = {};
for (const order of orders) {
    if (counts[order] === undefined) {
        counts[order] = 0;           // first time we see this item
    }
    counts[order] = counts[order] + 1;
}
for (const name in counts) {         // for...in visits every key of an object
    console.log(name + ": " + counts[name]);
}
