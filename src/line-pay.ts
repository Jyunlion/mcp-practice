import type { PaymentProvider } from "./payment-provider.js";

export class LinePay implements PaymentProvider {
    pay(amount: number): void {
        console.log(`Paying ${amount} using Line Pay.`);
    }
}