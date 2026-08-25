export class Server {

    constructor(
        public readonly name: string,
        public readonly version: string,
    ) {}

    start(): void {
        console.log(
            `${this.name} v${this.version} started`,
        );
    }

}