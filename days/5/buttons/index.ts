import { BackspaceButton } from "./backspace.button.ts";
import { DivisionButton } from "./division.button.ts";
import { MultiplicationButton } from "./multiplication.button.ts";
import { NumericButton } from "./numeric.button.ts";
import { OctalButton } from "./octal.button.ts";
import { ReplacementButton } from "./replacement.button.ts";

export const ButtonsRegistry = new Set([
  NumericButton,
  MultiplicationButton,
  DivisionButton,
  ReplacementButton,
  OctalButton,
  BackspaceButton,
]);
