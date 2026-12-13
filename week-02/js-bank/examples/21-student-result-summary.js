// 21 · Result summary · Challenge (optional)
// EXAMPLE: read it, run it, then change a value and run it again.

const students = [
    { name: "Anu", mark: 80 },
    { name: "Ravi", mark: 35 },
    { name: "Sita", mark: 62 }
];
let passed = 0;
for (const student of students) {
    if (student.mark >= 40) {
        passed++;
    }
}
console.log("Passed:", passed, "Failed:", students.length - passed);
