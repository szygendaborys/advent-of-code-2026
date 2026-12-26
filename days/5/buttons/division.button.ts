import { Button } from "./button.ts";

export class DivisionButton extends Button {
  isValid(): boolean {
    return this.input.includes("/");
  }

  modify(counter: number): number {
    const chars = this.input.split("");
    chars.shift();

    const value = Number(chars.join(""));
    return Math.floor(counter / value);
  }
}
