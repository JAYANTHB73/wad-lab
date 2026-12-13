// 04 · Conditions (if / else) · Pre-lab (read the example, do the exercise before Week 2)
// EXAMPLE: read it, run it, then change a value and run it again.

const stock = 2;
const wanted = 3;

if (stock === 0) {
    console.log("Sold out");
} else if (stock >= wanted) {
    console.log("Order accepted");
} else {
    console.log("Not enough stock");
}
