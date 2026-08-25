import { Server } from './server.js';

export class App {

    constructor(
        private server: Server,
    ) {}

    start(): void {

        this.server.start();

    }

}