// 23 · Order status rules · Challenge (optional)
// EXAMPLE: read it, run it, then change a value and run it again.

// An order can only move forward: pending -> ready -> collected
const order = { id: 101, status: "pending" };

function markReady(order) {
    if (order.status === "pending") {
        order.status = "ready";
        return true;
    }
    return false;
}
console.log(markReady(order), order.status);   // true ready
console.log(markReady(order), order.status);   // false ready (already ready)
