// PayService 不在乎你是 Line Pay、Apple Pay 還是 Google Pay，只要求你提供 pay()。
export interface PaymentProvider {
    pay(amount: number): void;
}