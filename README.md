# advent-of-code-2026

[Advent of Code 2026](https://adventofcode.com/2026)

Requires Node.js 22+ and pnpm.

```sh
pnpm install
pnpm create-day 7
pnpm watch days/7
```

Each day lives in `days/1` through `days/24`, with `index.ts` as its entrypoint.
Create days as needed with `pnpm create-day <1-24>`. This creates the day's
directory and an empty `index.ts`, and refuses to overwrite an existing day.

The watcher runs the selected day immediately and reruns it whenever a `.ts`,
`.mts`, `.cts`, `.json`, or `.txt` file changes inside that directory, including
subdirectories. It keeps watching after the script finishes or crashes. Press
Ctrl+C to stop.

The working directory is the selected day, so input files can be read using
relative paths:

```ts
import { readFileSync } from "node:fs";

const input = readFileSync("input.txt", "utf8").trimEnd();
```

Place `input.txt` alongside that day's `index.ts`. ES modules, imports of other
TypeScript files (for example `import { solve } from "./solve.ts"`), and top-level
`await` are supported.

Execution uses `tsx`; type checking runs separately:

```sh
pnpm typecheck        # Check all days and scripts
pnpm typecheck:watch  # Keep checking as you edit (in another terminal)
```

Cursor is configured to format on save using Prettier. Install the recommended
**Prettier - Code formatter** extension (`esbenp.prettier-vscode`) in Cursor.
Formatting uses the repo's local Prettier version and `.prettierrc.json` settings.

```sh
pnpm format        # Format the repo
pnpm format:check  # Check formatting without changing files
```
