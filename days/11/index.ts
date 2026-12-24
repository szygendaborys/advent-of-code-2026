import { example, input } from "./input.ts";

class Instruction {
  constructor(
    private readonly instruction: string,
    private readonly acc: number,
  ) {}

  canRun() {
    const isConditional = this.instruction.includes("if");
    if (!isConditional) {
      return true;
    }

    const elements = this.instruction.split(" ").slice(-2);
    if (elements.length < 2) {
      // invalid condition
      return true;
    }

    const [condition, arg2] = elements;
    const isBigger = condition === ">";

    if (isBigger) {
      return this.acc > Number(arg2);
    }

    return this.acc < Number(arg2);
  }

  calculate() {
    const [arg1, parameter, arg2] = this.instruction.split(" ").slice(2, 5);
    const value1 = arg1 === "acc" ? this.acc : Number(arg1);
    const value2 = arg2 === "acc" ? this.acc : Number(arg2);

    if (parameter === "+") {
      return value1 + value2;
    }

    return value1 - value2;
  }
}

function main(itemNum: number, instructions: string[]) {
  let acc = itemNum;

  for (const i of instructions) {
    const instruction = new Instruction(i, acc);
    if (instruction.canRun()) {
      acc = instruction.calculate();
    }
    console.log(acc);
  }

  console.log(`Location ID is: ${acc}`);
}

main(2026, example);
