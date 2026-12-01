import { getInputData } from '../utils.ts';

const getHighest = (numbers: number[]): number => {
    let last = null;
    let highers = 0;
    for (const n of numbers) {
        if (last && n > last) {
            highers++;
        }
        last = n;
    }
    return highers;
};

(async () => {
    {
        const data = await getInputData(2021, 1);
        const numbers = data.split('\n').filter(Boolean).map(Number);

        console.log(getHighest(numbers)); // part one solution

        const windows = [];
        for (let i = 0; i < numbers.length - 2; i++) {
            windows.push(numbers.slice(i, i + 3).reduce((a: number, b: number) => a + b));
        }
        console.log(getHighest(windows)); // part two solution
    }
})();
