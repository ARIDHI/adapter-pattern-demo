import PaymentProvider from '../interfaces/PaymentProvider.ts';
import Stripe from '../external/Stripe.ts';

export default class StripeAdapter implements PaymentProvider {
    constructor(private stripe: Stripe) {}

    async pay(amount: number): Promise<void> {
        await this.stripe.makePayment(amount);
    }
}