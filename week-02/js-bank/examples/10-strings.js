// 10 · Strings · Core (read the example before Week 2; exercise during or after the lab)
// EXAMPLE: read it, run it, then change a value and run it again.

const typed = "  Masala Dosa  ";
const clean = typed.trim();          // removes spaces at both ends
console.log(clean.length);           // 11
console.log(clean.toUpperCase());    // MASALA DOSA
console.log(clean.includes("Dosa")); // true
