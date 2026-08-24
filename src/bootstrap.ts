import { App } from "./app.js";
import { LinePay } from "./line-pay.js";
import { PayService } from "./pay-service.js";


// 準備與組裝
export function bootstrap(): void {

    const paymentProvider = new LinePay();

    const payService = new PayService(paymentProvider);

    // Application 開始運作
    // start Server
    // listen HTTP
    // listen MCP
    // 處理 Shutdown
    const app = new App();

    app.start();

}