// type 原因是 PaymentProvider 只是 TypeScript 型別，Runtime 不需要它。
import type { PaymentProvider } from "./payment-provider.js";

export class LinePay implements PaymentProvider {
    pay(amount: number): void {
        console.log(`Paying ${amount} using Line Pay.`);
    }
}