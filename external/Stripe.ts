export default class Stripe {
    async makePayment(amount: number): Promise<void> {
        console.log(`Stripe payment: ${amount} EUR`);
    }
}