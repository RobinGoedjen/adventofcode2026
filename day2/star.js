const { readLines } = require('../helper/import');
const [path] = readLines();

let sum = 0;
let offset = 0;
for (const instruction of path) {
    const steps = "roygbvroygbvroygbv".substring((offset + 1) % 6).indexOf(instruction) +1;
    sum += steps !== -1 ? steps : 0;
    offset += steps;
}
console.log("Star 1:", sum);

const score = {};
for (const element of path) {
    score[element] = score[element] +1 || 1;
}
console.log(score)
let star2Sum = 0;
star2Sum += score["r"] * 6;
for (const element of "vbgyo") {
    if (score[element]) {
        star2Sum += 5;
        star2Sum += (score[element] -1) * 6;
    } else {
        star2Sum--;
    }
}
console.log("Star 2:", star2Sum) //passt nicht ganz wenn Farben fehlen wegen rot

