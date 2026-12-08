import { input } from "./input.ts";

type Input = {
  seed: string;
  password: {
    start: number;
    length: number;
  };
};

class PasswordFinder {
  constructor(private readonly config: Input["password"]) {}

  get minTextLength() {
    return this.config.start + this.config.length;
  }

  getPassword(str: string): string {
    if (str.length < this.minTextLength) {
      throw new Error("Invalid input");
    }

    return str.substring(this.config.start - 1, this.minTextLength - 1);
  }
}

function main(input: Input) {
  const { seed, password } = input;
  const finder = new PasswordFinder(password);

  let str = seed;
  let step = 1;

  while (str.length < finder.minTextLength) {
    const nextCharacters = getNextCharactersFor(str, step);

    str = str.concat(nextCharacters);
    step++;
  }

  const pwd = finder.getPassword(str);

  console.log(`The password is: ${pwd}`);
}

function getNextCharactersFor(str: string, charactersNum: number): string {
  let currentIndex = charactersNum - 1;
  let left = charactersNum;
  const generated = [];

  while (left > 0) {
    const nextCharPos =
      currentIndex > str.length ? str.length % currentIndex : currentIndex;

    generated.push(str.charAt(nextCharPos));
    currentIndex++;
    left--;
  }

  return generated.reverse().join("");
}

main(input);
