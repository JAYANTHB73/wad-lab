// 11 · Arrays · Core (read the example before Week 2; exercise during or after the lab)
// EXAMPLE: read it, run it, then change a value and run it again.

const menu = ["Idli", "Dosa"];
menu.push("Upma");                   // add to the end
console.log(menu.length);            // 3
console.log(menu[0]);                // first item: Idli (counting starts at 0)
menu.pop();                          // remove the last item
console.log(menu.join(", "));        // Idli, Dosa
