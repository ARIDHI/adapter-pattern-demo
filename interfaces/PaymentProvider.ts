export default interface PaymentProvider {
    pay(amount: number): Promise<void>;
}