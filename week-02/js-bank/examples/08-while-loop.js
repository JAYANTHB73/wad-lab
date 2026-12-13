// 08 · while loop · Core (read the example before Week 2; exercise during or after the lab)
// EXAMPLE: read it, run it, then change a value and run it again.

// Serve plates until none are left
let plates = 3;
while (plates > 0) {
    console.log("Serving, plates left:", plates);
    plates--;                        // without this line the loop never ends!
}
console.log("All served");
