import { input } from "./input.ts";

type Id = number;
type CounterMap = Map<Id, number>;

const TOP_X = 3;

function main(ids: Id[], condition: "bigger" | "smaller" = "smaller") {
  const counterMap: CounterMap = new Map();

  for (const id of ids) {
    const counter = counterMap.get(id) ?? 0;
    counterMap.set(id, counter + 1);
  }

  const selected = Array.from(counterMap.entries())
    .sort(([, countA], [, countB]) =>
      condition === "bigger" ? countB - countA : countA - countB,
    )
    .slice(0, TOP_X);

  console.log(
    `Top ${TOP_X} ids:\n${selected
      .map(([id, count]) => `Id: ${id} \n Count: ${count}`)
      .join("\n")}`,
  );

  const multiplied = selected.reduce((product, [id]) => product * id, 1);

  console.log(`Multiplied (${condition}): ${multiplied}`);
}

main(input.map(Number), "smaller");
