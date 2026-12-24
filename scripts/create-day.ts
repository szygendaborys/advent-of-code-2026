import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const [day, ...extraArgs] = process.argv.slice(2);

if (!day || extraArgs.length > 0 || !/^([1-9]|1[0-9]|2[0-4])$/.test(day)) {
  console.error("Usage: pnpm create-day <1-24> (e.g. pnpm create-day 2)");
  process.exit(1);
}

const daysDirectory = fileURLToPath(new URL("../days/", import.meta.url));
const dayDirectory = join(daysDirectory, day);

mkdirSync(daysDirectory, { recursive: true });

try {
  mkdirSync(dayDirectory);
} catch (error) {
  if ((error as NodeJS.ErrnoException).code === "EEXIST") {
    console.error(`days/${day} already exists; leaving it unchanged.`);
    process.exit(1);
  }
  throw error;
}

writeFileSync(join(dayDirectory, "index.ts"), "", { flag: "wx" });
writeFileSync(join(dayDirectory, "input.ts"), "", { flag: "wx" });
console.log(`Created days/${day}/index.ts\nRun: pnpm watch days/${day}`);
