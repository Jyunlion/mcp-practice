import { PayService } from "./pay-service.js";
import { LinePay } from "./line-pay.js";

const paymentProvider = new LinePay();
const payService = new PayService(paymentProvider);
payService.processPayment(100);