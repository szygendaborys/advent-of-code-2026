import { Button } from "./button.ts";

export class NumericButton extends Button {
  modify(counter: number): number {
    return Number(`${counter}${this.value}`);
  }

  isValid(): boolean {
    return !Number.isNaN(Number(this.input));
  }
}
