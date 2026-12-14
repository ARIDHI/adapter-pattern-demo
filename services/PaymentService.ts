import PaymentProvider from '../interfaces/PaymentProvider.js';

export default class PaymentService {

    constructor(private provider: PaymentProvider) {}

    async processPayment(amount: number): Promise<void> {
        await this.provider.pay(amount);
    }
}