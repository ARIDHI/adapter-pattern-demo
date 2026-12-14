export default class PayPal {
    async sendMoney(amount: number): Promise<void> {
        console.log(`PayPal payment: ${amount} EUR`);
    }
}