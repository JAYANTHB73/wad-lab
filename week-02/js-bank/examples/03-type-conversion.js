// 03 · Type conversion · Pre-lab (read the example, do the exercise before Week 2)
// EXAMPLE: read it, run it, then change a value and run it again.

// Values typed into a web form always arrive as STRINGS.
const a = "35";
const b = "20";
console.log(a + b);                  // "3520" : + joins two strings
console.log(Number(a) + Number(b));  // 55    : convert first, then add
console.log(Number("abc"));          // NaN   : "Not a Number"
