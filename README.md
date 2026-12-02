# Advent of Code

My [Advent of Code](https://adventofcode.com) solutions in TypeScript, run directly by Node (no build step).

## Setup

Node 24+ and pnpm.

```bash
pnpm install
cp .env.example .env
```

Put your `session` cookie from adventofcode.com into `.env` as `USER_SESSION`. Inputs are downloaded once into `inputs/<year>/<day>.txt` and are not committed ([the author asks not to share them](https://adventofcode.com/about#faq_copying)).

## Daily flow

```bash
pnpm day            # today's puzzle, or: pnpm day 2026 1
node src/2026/day-01.ts
```

`pnpm day` copies the example input from the puzzle page; you add its expected answer. Each day file checks the example first, then prints the answers. Once an answer is accepted, pin it with `utils.test(result, answer)`, so `pnpm test` catches regressions.

## Commands

| Command     | What it does                                                  |
| ----------- | ------------------------------------------------------------- |
| `pnpm day`  | Create `src/<year>/day-XX.ts` from the template               |
| `pnpm test` | Run every solved day against its example and accepted answers |
| `pnpm lint` | ESLint, Prettier and the TypeScript check                     |

## Progress

| Year | Days                                                      |
| ---- | --------------------------------------------------------- |
| 2020 | 1–6                                                       |
| 2021 | 1–25 (day 23 by hand, day 24 unfinished: `wip-day-24.ts`) |
| 2022 | 1–6                                                       |
| 2026 | —                                                         |
