import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const now = new Date();
const [year = now.getFullYear(), day = now.getDate()] = process.argv.slice(2).map(Number);

if (!Number.isInteger(year) || !Number.isInteger(day) || day < 1 || day > 25) {
    throw new Error('Usage: pnpm day [year] [day], e.g. pnpm day 2026 1');
}

const target = `src/${year}/day-${String(day).padStart(2, '0')}.ts`;
if (existsSync(target)) {
    throw new Error(`${target} already exists`);
}

const template = await readFile('scripts/day.ts.tmpl', 'utf8');
await mkdir(`src/${year}`, { recursive: true });
await writeFile(target, template.replace('YEAR, DAY', `${year}, ${day}`));

console.log(`Created ${target}\nPuzzle: https://adventofcode.com/${year}/day/${day}\nRun:    node ${target}`);
