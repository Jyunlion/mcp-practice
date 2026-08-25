import { Server } from "./server.js";

export class ServerBuilder {
    private name = "default-server";

    private version = "1.0.0";

    setName(name: string): this {
        this.name = name;

        return this;
    }

    setVersion(version: string): this {
        this.version = version;

        return this;
    }

    build(): Server {
        return new Server(
            this.name,
            this.version,
        );
    }
}