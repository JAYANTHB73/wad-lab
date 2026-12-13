// 09 · Functions · Core (read the example before Week 2; exercise during or after the lab)
// EXAMPLE: read it, run it, then change a value and run it again.

// A function is a named, reusable piece of code.
// itemPrice and quantity are PARAMETERS; 55 and 2 below are ARGUMENTS.
function calculateBill(itemPrice, quantity) {
    return itemPrice * quantity;     // return sends the answer back
}

console.log(calculateBill(55, 2));   // 110
console.log(calculateBill(35, 3));   // 105
