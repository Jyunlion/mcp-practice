import { PayService } from './pay-service.js';

class PayTool {
    constructor(
        private payService: PayService,
    ) {}

    execute(amount: number): void {
        this.payService.processPayment(amount);
    }
}

export { PayTool };