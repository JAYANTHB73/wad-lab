// 16 · Searching · Practice (additional)
// SOLUTION: compare with your own answer. Other correct answers are possible.

const topics = ["HTML", "CSS", "JavaScript"];
const search = "css";
let result = "Not found";
for (const topic of topics) {
    if (topic.toLowerCase() === search.toLowerCase()) {
        result = topic;
    }
}
console.log(result);
