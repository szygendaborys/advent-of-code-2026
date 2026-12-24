import { Button } from "./button.ts";

export class MultiplicationButton extends Button {
  isValid(): boolean {
    return this.input.includes("*");
  }

  modify(counter: number): number {
    const chars = this.input.split("");
    chars.shift();

    const value = Number(chars.join(""));
    return counter * value;
  }
}
