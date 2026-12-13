// 06 · switch · Pre-lab (read the example, do the exercise before Week 2)
// EXAMPLE: read it, run it, then change a value and run it again.

const counter = 2;

switch (counter) {
    case 1:
        console.log("Breakfast counter");
        break;                       // stop here; without break the next case also runs
    case 2:
        console.log("Lunch counter");
        break;
    default:
        console.log("No such counter");
}
