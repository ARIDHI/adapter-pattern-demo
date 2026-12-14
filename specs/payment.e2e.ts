import DependencyContainer from '../services/DependencyContainer.js';

describe('Adapter Pattern - Payments', () => {

    it('should process payment with Stripe', async () => {
        await DependencyContainer.stripeService.processPayment(100);
    });

    it('should process payment with PayPal', async () => {
        await DependencyContainer.paypalService.processPayment(200);
    });

});
