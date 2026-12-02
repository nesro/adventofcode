import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fetchFromAoc } from '../src/utils.ts';

const HTML_ENTITIES: Record<string, string> = { '&lt;': '<', '&gt;': '>', '&amp;': '&', '&quot;': '"', '&#39;': "'" };

const now = new Date();
const [year = now.getFullYear(), day = now.getDate()] = process.argv.slice(2).map(Number);

if (!Number.isInteger(year) || !Number.isInteger(day) || day < 1 || day > 25) {
    throw new Error('Usage: pnpm day [year] [day], e.g. pnpm day 2026 1');
}

const target = `src/${year}/day-${String(day).padStart(2, '0')}.ts`;
if (existsSync(target)) {
    throw new Error(`${target} already exists`);
}

const extractExample = (puzzleHtml: string): string => {
    const part1Html = puzzleHtml.split('<article')[1] ?? '';
    const blocks = [...part1Html.matchAll(/<p>((?:(?!<\/p>)[\s\S])*)<\/p>\s*<pre><code>([\s\S]*?)<\/code><\/pre>/g)];
    const exampleBlock = blocks.find(([, intro]) => /example/i.test(intro)) ?? blocks[0];
    return (exampleBlock?.[2] ?? '')
        .replaceAll(/<[^>]+>/g, '')
        .replaceAll(/&(lt|gt|amp|quot|#39);/g, (entity) => HTML_ENTITIES[entity])
        .trimEnd();
};

const escapeForTemplateLiteral = (text: string) =>
    text.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${');

let example = '';
try {
    example = extractExample(await fetchFromAoc(`${year}/day/${day}`));
} catch (error) {
    console.warn(`Example not filled in: ${(error as Error).message}`);
}

const template = await readFile('scripts/day.ts.tmpl', 'utf8');
await mkdir(`src/${year}`, { recursive: true });
await writeFile(
    target,
    template
        .replace('YEAR, DAY', `${year}, ${day}`)
        .replace('input: ``', () => `input: \`${escapeForTemplateLiteral(example)}\``),
);

console.log(
    [
        `Created ${target}`,
        example ? `Example: ${example.split('\n').length} lines filled in, set its expected answer` : 'Example: empty',
        `Puzzle:  https://adventofcode.com/${year}/day/${day}`,
        `Run:     node ${target}`,
    ].join('\n'),
);
