// 21 · Result summary · Challenge (optional)
// SOLUTION: compare with your own answer. Other correct answers are possible.

const marks = [75, 35, 90, 40, 20];
let passed = 0;
let total = 0;
for (const mark of marks) {
    total = total + mark;
    if (mark >= 40) {
        passed++;
    }
}
console.log(passed, marks.length - passed, total / marks.length);
