// 22 · Stopping duplicates · Challenge (optional)
// SOLUTION: compare with your own answer. Other correct answers are possible.

const rolls = [];
function register(roll) {
    if (roll.trim() === "" || rolls.includes(roll)) {
        return false;
    }
    rolls.push(roll);
    return true;
}
console.log(register("105"), register("105"), register("  "));
