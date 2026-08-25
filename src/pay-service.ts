import type { PaymentProvider } from "./payment-provider.js";

// 我需要 PaymentProvider，但我不負責建立它。
class PayService {
    constructor(private paymentProvider: PaymentProvider) {}

    processPayment(amount: number): void {
        console.log(`Processing payment of ${amount}...`);
        this.paymentProvider.pay(amount);
    }
}

export { PayService };