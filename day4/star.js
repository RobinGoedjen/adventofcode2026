const { readLines } = require("../helper/import")
const input = readLines();

const determineAlphabet = (code) => {
    let result = '';
    for (const char of code) {
        if (char === '?') continue;
        if (!result.includes(char)) {
            result += char;
        }
    }
    return result || 'r'
}

function splitInto(str, len) {
    const out = [];
    for (let i = 0; i < str.length; i += len) out.push(str.slice(i, i + len));
    return out;
}

const unifyCodes = (current, next) => {
    next += current.substring(next.length);
    let newCode = current;
    for (let i = 0; i < next.length; i++) {
        if (next[i] === '?') continue;

        if (newCode[i] === next[i] || newCode[i] === '?') {
            newCode = newCode.substring(0, i) + next[i] + newCode.substring(i + 1);
            // newCode[i] = next[i];
            // console.log(newCode)
        } else {
            throw new Error("invalid code length")
        }
    }
    return newCode;
}

let sum = 0;
for (const code of input) {
    const alphabet = determineAlphabet(code);
    for (let i = alphabet.length; i <= code.length; i++) {
        const chunks = splitInto(code, i);
        let solution = chunks[0];
        try {
            for (const chunk of chunks) {
                solution = unifyCodes(solution, chunk);
            }
        } catch (error) {
            continue; //not optimal using error for code flow
        }
        console.log(code, solution, solution.length)
        sum += solution.length;
        break;
    }
}

console.log("Star:", sum);