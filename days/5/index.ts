import { start } from "repl";
import { Button } from "./buttons/button.ts";
import { ButtonsRegistry } from "./buttons/index.ts";
import { NumericButton } from "./buttons/numeric.button.ts";
import { input } from "./input.ts";

class Display {
  private counter: number = 0;

  constructor(private readonly inputs: string[]) {}
}

function main(inputs: string[]) {
  const buttons = getButtons(inputs);
  const flyweight: { startingButtons: Button[]; otherButtons: Button[] } = {
    startingButtons: [],
    otherButtons: [],
  };

  const { startingButtons, otherButtons } = buttons.reduce((acc, cur) => {
    if (cur.isStarting) {
      acc.startingButtons.push(cur);
    } else {
      acc.otherButtons.push(cur);
    }

    return acc;
  }, flyweight);

  const pool = [...startingButtons, ...otherButtons];
  const seen = new Set<number>([0]); // 0 - no numbers pushed

  function record(counter: number, button: Button): number {
    counter = button.modify(counter);
    seen.add(counter);

    return counter;
  }

  for (const startingButton of startingButtons) {
    let counter = 0;

    counter = record(counter, startingButton);

    for (let i = 0; i < pool.length, i++;) {
      const option = pool[i];

      counter = record(counter, option);

      /**
       * Iterate twice because:
       * 1st push - starting button
       * 2nd push - first option
       * 3rd push - second option (at most)
       */
      for (let j = 0; j < pool.length, i++;) {
        const secondOption = pool[j];

        counter = record(counter, secondOption);
      }
    }
  }
}

function getButtons(inputs: string[]): Button[] {
  return inputs.map((i) => {
    for (const ButtonCls of ButtonsRegistry) {
      const button = new ButtonCls(i);
      if (button.isValid()) {
        return button;
      }
    }

    throw new Error("Invalid Input");
  });
}

main(input);
