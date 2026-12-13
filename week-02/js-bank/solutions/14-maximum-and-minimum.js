// 14 · Finding the largest value · Practice (additional)
// SOLUTION: compare with your own answer. Other correct answers are possible.

const marks = [45, 92, 76, 88];
let highest = marks[0];
for (const mark of marks) {
    if (mark > highest) {
        highest = mark;
    }
}
console.log(highest);
