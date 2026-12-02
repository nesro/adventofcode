import * as utils from '../utils.ts';

const example = {
    input: `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`,
    expected: 186276,
    expectedPartTwo: 193050,
};

const main = (input: string, partTwo = false) => {
    const numbers = input.trim().split('\n').filter(Boolean).map(Number);
    const map = new Map<number, number>();
    for (const number of numbers) {
        map.set(number, (map.get(number) ?? 0) + 1);
    }
    const e = map
        .entries()
        .toArray()
        .sort((a, b) => (partTwo ? a[1] - b[1] : b[1] - a[1]));
    const res = e[0][0] * e[1][0] * e[2][0];

    return res;
};

utils.testPart1(main, example);
const input = await utils.getInputData(2026, 1);
console.log(`Result 1: ${main(input)}`);

utils.testPart2(main, example);
console.log(`Result 2: ${main(input, true)}`);

console.log();
