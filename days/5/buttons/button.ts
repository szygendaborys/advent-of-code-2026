export abstract class Button {
  abstract isValid(): boolean;

  abstract modify(counter: number): number;

  protected readonly input: string;

  readonly isStarting: boolean = false;

  constructor(str: string) {
    const input = str.split("");

    input.shift();
    input.pop();

    this.input = input.join("");
  }

  get value(): number {
    return Number(this.input);
  }
}
