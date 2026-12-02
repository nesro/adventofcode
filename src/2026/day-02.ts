import * as utils from '../utils.ts';

const example = {
    input: `obbvb`,
    expected: 16,
};

function getPattern(x) {
    const pattern = 'roygbv';
    return pattern[x % pattern.length];
}

const main = (input: string, partTwo = false) => {
    input = input.trim();

    const colorsLeft = new Map<string, number>();
    for (const color of input) {
        colorsLeft.set(color, (colorsLeft.get(color) ?? 0) + 1);
    }

    let partOneSteps = 0;
    let partTwoSteps = 0;
    for (let i = 0; i < input.length; i++) {
        // check how far is the next pattern in input
        const whatWeNeed = input[i];
        for (let q = 1; ; q++) {
            const nowWeHave = getPattern(partOneSteps + q);
            if (whatWeNeed === nowWeHave) {
                partOneSteps += q;
                break;
            }
        }

        // try all variants
        let maxStepForColor = 0;
        let colorToUse = '';
        for (const color of 'roygbv') {
            // are any color left?
            const left = colorsLeft.get(color) ?? 0;
            if (left === 0) {
                continue;
            }

            let partTwoStepsForColor = 0;
            for (let q = 1; ; q++) {
                const nowWeHave = getPattern(partTwoSteps + q);
                if (color === nowWeHave) {
                    partTwoStepsForColor += q;
                    break;
                }
            }

            if (partTwoStepsForColor > maxStepForColor) {
                colorToUse = color;
            }

            maxStepForColor = Math.max(maxStepForColor, partTwoStepsForColor);
        }

        for (const color of 'roygbv') {
            if (color === colorToUse) {
                colorsLeft.set(color, colorsLeft.get(color) - 1);
                break;
            }
        }

        partTwoSteps += maxStepForColor;
    }

    return partTwo ? partTwoSteps : partOneSteps;
};

utils.testPart1(main, example);
utils.test(main('roygbv'), 11);
utils.test(main('vbgyor'), 30);
utils.test(main('vvvvvv'), 35);
const input = await utils.getInputData(2026, 2);
console.log(`Result 1: ${main(input)}`);

utils.test(main('rybryb', true), 32);
utils.test(main('vrvbvg', true), 33);
utils.test(main('groovyyoyo', true), 55);
utils.test(main('roygbvroygbvroygbv', true), 103);
console.log(`Result 2: ${main(input, true)}`);

console.log();
