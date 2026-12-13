// 22 · Stopping duplicates · Challenge (optional)
// EXAMPLE: read it, run it, then change a value and run it again.

const registered = ["101", "102"];
function register(roll) {
    if (roll.trim() === "" || registered.includes(roll)) {
        return false;                // blank or already registered
    }
    registered.push(roll);
    return true;
}
console.log(register("103"));        // true
console.log(register("101"));        // false
