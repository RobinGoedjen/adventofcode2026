const { readLines } = require('../helper/import');

const input = readLines();
const count = {};
for (const number of input) {
    count[number] = count[number] ? count[number] + 1 : 1;
}
const max = Object.entries(count).sort((a, b) => b[1]-a[1])
const min = Object.entries(count).sort((a, b) => a[1]-b[1])
console.log("Max:",max[0][0]*max[1][0]*max[2][0])
console.log("Min",min[0][0]*min[1][0]*min[2][0])