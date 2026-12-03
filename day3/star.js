const { readLines } = require('../helper/import');
const map = readLines();
let sum = 0;

//Solution for Star 1
// for (let i = 0; i < map.length; i++) { //each row
//     const row = map[i];
//     for (let j = 0; j < row.length; j++) { //each element
//         if (row[j] !== '#') continue;
//         for (let k = i + 1; k < map.length; k++) { //row after corner found
//             if (map[k][j] !== '#') continue;
//             const distance =k-i; // corner found
//             if (map[i][j + distance] === '#' && map[k][j + distance] === '#') {
//                 sum++;
//             }
//         }
//     }
// }

// console.log("Star 1:", sum);

//Solution for Star 2
sum = 0;
for (let tilt = 0; tilt < map.length; tilt++) {
    for (let i = 0; i < map.length; i++) { //each row
        const row = map[i];
        for (let j = 0; j < row.length; j++) { //each element
            if (row[j] !== '#') continue;
            for (let k = i + 1; k < map.length; k++) { //row after corner found
                if (map[k][j-tilt] !== '#') continue;
                const distance =k-i; // corner found
                if (map[i+tilt]?.[j + distance] === '#' && map[k+tilt]?.[j + distance-tilt] === '#') {
                    sum++;
                }
            }
        }
    }
    if (tilt === 0) console.log("Star 1:", sum)
}

console.log("Star 2:", sum)