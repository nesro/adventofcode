import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const USER_AGENT = 'github.com/nesro/adventofcode';
const FETCH_TIMEOUT_MS = 10_000;

if (existsSync('.env')) {
    process.loadEnvFile('.env');
}

export const fetchFromAoc = async (path: string): Promise<string> => {
    const url = `https://adventofcode.com/${path}`;
    const headers: Record<string, string> = { 'User-Agent': USER_AGENT };
    if (process.env.USER_SESSION) {
        headers.Cookie = `session=${process.env.USER_SESSION}`;
    }

    let response: Response;
    try {
        response = await fetch(url, { headers, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
    } catch (error) {
        throw new Error(`GET ${url} failed`, { cause: error });
    }
    if (!response.ok) {
        throw new Error(`GET ${url} failed: ${response.status} ${response.statusText}`);
    }
    return response.text();
};

export const getInputData = async (year: number, day: number): Promise<string> => {
    const inputPath = `inputs/${year}/${String(day).padStart(2, '0')}.txt`;

    if (existsSync(inputPath)) {
        return readFile(inputPath, 'utf8');
    }

    if (!process.env.USER_SESSION) {
        throw new Error(`${inputPath} is missing and USER_SESSION is not set in .env`);
    }

    const data = await fetchFromAoc(`${year}/day/${day}/input`);
    await mkdir(dirname(inputPath), { recursive: true });
    await writeFile(inputPath, data);
    return data;
};

export const test = (input: unknown, expected: unknown) => {
    if (typeof input !== typeof expected) {
        throw new Error(
            `Input type is not the same as expected type. Expected: ${typeof expected}, got: ${typeof input}`,
        );
    }

    if (typeof input === 'object') {
        if (JSON.stringify(input) !== JSON.stringify(expected)) {
            throw new Error(
                `Input is not the same as expected. Expected: ${JSON.stringify(expected)}, got: ${JSON.stringify(
                    input,
                )}`,
            );
        }
    } else if (input !== expected) {
        throw new Error(`Expected ${expected} but got ${input}`);
    }
};

export const testPart1 = (
    func: (input: string, partTwo: boolean) => unknown,
    { input, expected }: { input: string; expected: unknown },
) => {
    test(func(input, false), expected);
};

export const testPart2 = (
    func: (input: string, partTwo: boolean) => unknown,
    { input, expectedPartTwo }: { input: string; expectedPartTwo: unknown },
) => {
    test(func(input, true), expectedPartTwo);
};
