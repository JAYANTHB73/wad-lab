// 13 · Going through an array · Practice (additional)
// SOLUTION: compare with your own answer. Other correct answers are possible.

const marks = [70, 80, 90, 60];
let total = 0;
for (const mark of marks) {
    total = total + mark;
}
console.log(total / marks.length);
