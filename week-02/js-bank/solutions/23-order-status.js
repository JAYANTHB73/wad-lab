// 23 · Order status rules · Challenge (optional)
// SOLUTION: compare with your own answer. Other correct answers are possible.

const order = { status: "pending" };
function moveTo(next) {
    const allowed = (order.status === "pending" && next === "ready") ||
                    (order.status === "ready" && next === "collected");
    if (allowed) {
        order.status = next;
    }
    return allowed;
}
const first = moveTo("collected");
const second = moveTo("ready");
const third = moveTo("collected");
console.log(first, second, third, order.status);
