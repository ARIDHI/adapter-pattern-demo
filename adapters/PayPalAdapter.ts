import PaymentProvider from '../interfaces/PaymentProvider.ts';
import PayPal from '../external/PayPal.ts';

export default class PayPalAdapter implements PaymentProvider {
    constructor(private paypal: PayPal) {}

    async pay(amount: number): Promise<void> {
        await this.paypal.sendMoney(amount);
    }
}