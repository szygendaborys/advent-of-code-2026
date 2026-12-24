import { Button } from "./button.ts";

export class NumericButton extends Button {
  override readonly isStarting = true;

  isValid(): boolean {
    return !Number.isNaN(Number(this.input));
  }
}
