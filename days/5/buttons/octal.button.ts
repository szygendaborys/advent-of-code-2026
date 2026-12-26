import { Button } from "./button.ts";

export class OctalButton extends Button {
  modify(counter: number): number {
    return Number(counter.toString(8));
  }

  isValid(): boolean {
    return this.input === "oct";
  }
}
