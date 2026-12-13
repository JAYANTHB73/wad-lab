// 19 · Counting with an object · Practice (additional)
// SOLUTION: compare with your own answer. Other correct answers are possible.

const votes = ["Kart", "Buzz", "Kart", "Vibe", "Buzz"];
const counts = {};
for (const vote of votes) {
    if (counts[vote] === undefined) {
        counts[vote] = 0;
    }
    counts[vote] = counts[vote] + 1;
}
for (const name in counts) {
    console.log(name + ": " + counts[name]);
}
