const { readLines } = require("../helper/import")
const input = readLines()[0].split(" ");

const instructions = [];
const states = {};
const states2 = {};

const append = (state, input) => state === "0" ? input : state + input;
const multiply = (state, input) => String(state * input);
const divide = (state, input) => String(Math.trunc(state / input));
const replace = (state, from, to) => String(state).replaceAll(from, to);
const octo = (state) => Number(state).toString(8);
const bksp = (state) => state.length === 1 ? 0 : String(state).substring(0, state.length -1);


for (const button of input) {
    const numbers = button.match(/\d+/g);
    if (button.includes("*")) {
        instructions.push((state) => {return multiply(state, numbers[0])})
    } else if (button.includes("/")) {
        instructions.push((state) => {return divide(state, numbers[0])})
    } else if (button.includes("->")) {
        instructions.push((state) => {return replace(state, numbers[0], numbers[1])})
    } else if (button.includes("oct")) {
        instructions.push((state) => {return octo(state)})
    } else if (button.includes("bksp")) {
        instructions.push((state) => {return bksp(state)})
    } else {
        instructions.push((state) => {return append(state, numbers[0])})
    }
}

const explore = (depth, state) => {
    if (states[state] || depth === 0) {
        return;
    }
    states[state] = [];
    for (let i = 0; i < instructions.length; i++) {
        const op = instructions[i];
        const result = op(state);
        states[state][i] = result;
        explore(depth - 1, result);
    }
}

const explore2 = (state) => {
    if (states2[state] || state.length > 4) {
        return;
    }
    states2[state] = [];
    for (let i = 0; i < instructions.length; i++) {
        const op = instructions[i];
        const result = op(state);
        if (result.length > 4) {
            states2[state][i] = state;
            continue;
        }
        states2[state][i] = result;
        explore2(result);
    }
}

explore(3, "0");
explore2("0");

const calcSum = (inputStates) => {
    let deduplicate = new Set();
    for (const results of Object.values(inputStates)) {
        for (const x of results) {
            deduplicate.add(x);
        }
    }
    let sum = 0;
    for (const number of deduplicate) {
        sum+= Number(number);
    }
    return sum;
}


console.log("Star 1:", calcSum(states));
console.log("Star 2:", calcSum(states2));