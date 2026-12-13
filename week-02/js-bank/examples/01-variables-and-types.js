// 01 · Variables and types · Pre-lab (read the example, do the exercise before Week 2)
// EXAMPLE: read it, run it, then change a value and run it again.

// const = a value that will not be reassigned. let = a value that can change.
const mealName = "Masala Dosa";   // string (text)
let price = 55;                   // number
const available = true;           // boolean (true or false)

console.log(mealName, price, available);
console.log(typeof price);        // typeof tells you the type

price = 60;                       // allowed: price was made with let
console.log("New price:", price);
