// 15 · Arrays of objects · Practice (additional)
// SOLUTION: compare with your own answer. Other correct answers are possible.

const products = [
    { name: "Pen", price: 20 },
    { name: "Bag", price: 500 },
    { name: "Book", price: 80 }
];
for (const product of products) {
    if (product.price < 100) {
        console.log(product.name);
    }
}
