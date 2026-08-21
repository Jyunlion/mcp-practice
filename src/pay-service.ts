import type { PaymentProvider } from "./payment-provider.js";

class PayService {
    constructor(private paymentProvider: PaymentProvider) {}

    processPayment(amount: number): void {
        console.log(`Processing payment of ${amount}...`);
        this.paymentProvider.pay(amount);
    }
}

export { PayService };