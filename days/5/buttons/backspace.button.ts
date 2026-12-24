import { count } from "console";
import { Button } from "./button.ts";

export class BackspaceButton extends Button {
  isValid(): boolean {
    return this.input === "bksp";
  }

  modify(counter: number): number {
    const chars = String(counter).split("");
    chars.pop();

    return Number(chars.join(""));
  }
}
