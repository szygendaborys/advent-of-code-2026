import { Button } from "./button.ts";

export class ReplacementButton extends Button {
  isValid(): boolean {
    return this.input.includes("->");
  }

  modify(counter: number): number {
    const chars = this.input.split("");
    const toReplace = chars.shift();
    const replaceWith = chars.pop();

    const replaced = String(counter).replaceAll(
      String(toReplace),
      String(replaceWith),
    );

    return Number(replaced);
  }
}
