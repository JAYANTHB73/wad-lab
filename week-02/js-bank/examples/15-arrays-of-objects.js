// 15 · Arrays of objects · Practice (additional)
// EXAMPLE: read it, run it, then change a value and run it again.

// The shape of almost every real app's data: a list of objects
const menu = [
    { name: "Idli", price: 35 },
    { name: "Veg Meals", price: 85 },
    { name: "Upma", price: 40 }
];
for (const item of menu) {
    if (item.price < 50) {
        console.log(item.name);       // Idli, then Upma
    }
}
