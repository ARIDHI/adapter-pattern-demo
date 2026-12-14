import Stripe from '../external/Stripe.js';
import PayPal from '../external/PayPal.js';

import StripeAdapter from '../adapters/StripeAdapter.js';
import PayPalAdapter from '../adapters/PayPalAdapter.js';

import PaymentService from './PaymentService.js';

const stripeService = new PaymentService(
    new StripeAdapter(new Stripe())
);

const paypalService = new PaymentService(
    new PayPalAdapter(new PayPal())
);

export default {
    stripeService,
    paypalService
};