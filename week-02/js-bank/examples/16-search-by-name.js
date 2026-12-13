// 16 · Searching · Practice (additional)
// EXAMPLE: read it, run it, then change a value and run it again.

const menu = ["Idli", "Masala Dosa", "Upma"];
const typed = "DOSA";
let found = "Not found";
for (const item of menu) {
    if (item.toLowerCase().includes(typed.toLowerCase())) {
        found = item;
    }
}
console.log(found);                  // Masala Dosa
