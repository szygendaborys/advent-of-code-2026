import { Button } from "./button.ts";

export class OctalButton extends Button {
  isValid(): boolean {
    return this.input === "oct";
  }
}
