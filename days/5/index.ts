import { Button } from "./buttons/button.ts";
import { ButtonsRegistry } from "./buttons/index.ts";
import { input } from "./input.ts";

function main(inputs: string[]) {
  const pool = getButtons(inputs);
  const seen = new Set<number>([0]); // 0 - no numbers pushed

  function record(counter: number, button: Button): number {
    console.log(`Modifying ${counter} with ${button.toString()}`);
    counter = button.modify(counter);
    seen.add(counter);

    return counter;
  }

  console.log(`Pool of buttons: ${pool.toString()}`);

  for (const startingButton of pool) {
    let counter = 0;

    counter = record(counter, startingButton);
    console.log(`First Iter: ${counter}`);

    for (const option of pool) {
      let secondCounter = counter;
      secondCounter = record(secondCounter, option);
      console.log(`Second Iter: ${secondCounter}`);

      /**
       * Iterate twice because:
       * 1st push - starting button
       * 2nd push - first option
       * 3rd push - second option (at most)
       */
      for (const secondOption of pool) {
        let thirdCounter = secondCounter;
        thirdCounter = record(thirdCounter, secondOption);
        console.log(`Third Iter: ${thirdCounter}`);
      }
    }
  }

  const sum = Array.from(seen).reduce((acc, cur) => acc + cur, 0);
  console.log(`Sum: ${sum}`);
}

function getButtons(inputs: string[]): Button[] {
  return inputs.map((i) => {
    for (const ButtonCls of ButtonsRegistry) {
      const button = new ButtonCls(i);
      if (button.isValid()) {
        return button;
      }
    }

    throw new Error(`Invalid Input for ${i}`);
  });
}

main(input);
