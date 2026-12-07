export class LocationFinder {
    constructor(private readonly instructions: string[]) {}

    find() {
        console.log(this.instructions);
    }
}