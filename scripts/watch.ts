import { statSync } from "node:fs";
import { join, resolve } from "node:path";
import nodemon from "nodemon";

const [directory, ...extraArgs] = process.argv.slice(2);

if (!directory || extraArgs.length > 0) {
  console.error("Usage: pnpm watch <directory> (e.g. pnpm watch days/7)");
  process.exit(1);
}

const dayDirectory = resolve(directory);
const entrypoint = join(dayDirectory, "index.ts");

if (!statSync(entrypoint, { throwIfNoEntry: false })?.isFile()) {
  console.error(`No index.ts found in ${dayDirectory}`);
  process.exit(1);
}

process.chdir(dayDirectory);

nodemon({
  script: "index.ts",
  exec: "tsx",
  watch: ["."],
  ext: "ts,mts,cts,json,txt",
})
  .on("log", (event) => console.log(event.colour))
  .on("quit", (code) => process.exit(code ?? 0));
