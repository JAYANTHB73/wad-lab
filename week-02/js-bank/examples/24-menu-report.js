// 24 · Menu report · Challenge (optional)
// EXAMPLE: read it, run it, then change a value and run it again.

const menu = [
    { name: "Tea", stock: 0 },
    { name: "Dosa", stock: 4 },
    { name: "Idli", stock: 0 }
];
for (const item of menu) {
    // condition ? value-if-true : value-if-false
    console.log(item.name + ": " + (item.stock === 0 ? "Sold out" : "Available"));
}
