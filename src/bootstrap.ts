import { App } from "./app.js";
import { LinePay } from "./line-pay.js";
import { PayService } from "./pay-service.js";
import { ServerBuilder } from "./server-builder.js";


export function bootstrap(): void {

    // Dependency
    const paymentProvider = new LinePay();

    // Service
    const payService = new PayService(
        paymentProvider,
    );


    // Server
    const server = new ServerBuilder()
        .setName("mcp-practice")
        .setVersion("1.0.0")
        .build();

    // Application
    const app = new App(server);

    app.start();

}