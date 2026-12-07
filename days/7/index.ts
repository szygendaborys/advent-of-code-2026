import { get } from "http";
import { input } from "./input.ts";

type LocationKey = string;
type Coordinates = { key: LocationKey; x: number; y: number };
type CoordinatesMap = Map<LocationKey, Coordinates>;
type InstructionKind = "exact" | "relative" | "between";

const COORDINATES_REGEXP = /\d+/gm;
const COORDINATES_ADJUSTMENT_REGEXP = /[+-]\d+/gm;

export function main(instructions: string[], find: LocationKey) {
  const map: CoordinatesMap = new Map();

  let everySkipped = false;

  while (instructions.length && !everySkipped) {
    let allocated = false;

    for (let i = 0; i < instructions.length; i++) {
      const instruction = instructions[i];

      const coordinates = getCoordinatesFrom(instruction, map);
      if (coordinates !== "skip") {
        map.set(coordinates.key, coordinates);

        console.log(
          `ALLOCATED: ${coordinates.key} ${JSON.stringify(coordinates, null, 2)}`,
        );

        instructions.splice(i, 1);
        allocated = true;
        continue;
      }

      console.log(
        `NOT ALLOCATED IN FIRST ROUND: ${getLocationKey(instruction)}`,
      );
    }

    everySkipped = !allocated;
  }

  const searchingCoordinates = map.get(find);
  if (!searchingCoordinates) {
    console.error(`CANNOT GET ${find} COORDINATES`);
    return;
  }

  console.log(
    `${find} COORDINATES ARE: ${JSON.stringify(searchingCoordinates, null, 2)}`,
  );
}

function getCoordinatesFrom(
  instruction: string,
  map: CoordinatesMap,
): Coordinates | "skip" {
  const kind: InstructionKind = getKind(instruction);

  switch (kind) {
    case "exact":
      const output = Array.from(instruction.matchAll(COORDINATES_REGEXP));
      if (!output) {
        return "skip";
      }

      return {
        key: getLocationKey(instruction),
        x: Number(output[0]),
        y: Number(output[1]),
      };
    case "between":
      const lastThreeWords = instruction.split(" ").slice(-3);
      const firstKey = lastThreeWords.shift();
      const lastKey = lastThreeWords.pop();

      if (!firstKey || !lastKey) {
        return "skip";
      }

      const firstCoordinates = map.get(firstKey);
      const lastCoordinates = map.get(lastKey);

      if (!firstCoordinates || !lastCoordinates) {
        /**
         * TODO: Haven't finished that one but I'm missing some code here
         * X is between Y and Z
         * if X is known, and at least Y or Z is known, you can still get coordinates for the other missing Y or Z
         * X = (Y + Z) / 2
         * 2x = Y + Z
         * Z - 2X - Y (assuming that Y is known)
         */
        return "skip";
      }

      return {
        key: getLocationKey(instruction),
        x: getBetweenFor(firstCoordinates.x, lastCoordinates.x),
        y: getBetweenFor(firstCoordinates.y, lastCoordinates.y),
      };

    case "relative":
      const relativeKey = getLocationKey(instruction, true);
      const relativeCoordinates = map.get(relativeKey);

      const adjustments = Array.from(
        instruction.matchAll(COORDINATES_ADJUSTMENT_REGEXP),
      );

      // Not found, try reverse
      if (!relativeCoordinates) {
        if (!adjustments) {
          return "skip";
        }

        const locationKey = getLocationKey(instruction);
        const initialCoordinates = map.get(locationKey);

        if (initialCoordinates) {
          return {
            key: relativeKey,
            x: initialCoordinates.x - Number(adjustments[0]),
            y: initialCoordinates.y - Number(adjustments[1]),
          };
        }

        return "skip";
      }

      return {
        key: getLocationKey(instruction),
        x: relativeCoordinates.x + Number(adjustments[0]),
        y: relativeCoordinates.y + Number(adjustments[1]),
      };

    default:
      return "skip";
  }
}

function getKind(instruction: string): InstructionKind {
  if (instruction.includes("is at")) {
    return "exact";
  }

  if (instruction.includes("between")) {
    return "between";
  }

  return "relative";
}

function getLocationKey(
  instruction: string,
  last: boolean = false,
): LocationKey {
  const words = instruction.split(" ");

  if (!words.length) {
    throw new Error("Empty instructions");
  }

  return last ? String(words.pop()) : String(words.shift());
}

function getBetweenFor(pos1: number, pos2: number): number {
  return (pos2 + pos1) / 2;
}

main(input, "X");
