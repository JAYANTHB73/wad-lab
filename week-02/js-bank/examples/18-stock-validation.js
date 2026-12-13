// 18 · Validating input · Practice (additional)
// EXAMPLE: read it, run it, then change a value and run it again.

// Accept only whole numbers from 1 to 3 (the CampusBite limit)
function isValidQuantity(quantity) {
    return Number.isInteger(quantity) && quantity >= 1 && quantity <= 3;
}
console.log(isValidQuantity(2));     // true
console.log(isValidQuantity(1.5));   // false
console.log(isValidQuantity(0));     // false
