const Stripe = require('stripe');

// @desc    Create a payment intent or checkout session
// @route   POST /api/payments/create-checkout-session
// @access  Private
const createCheckoutSession = async (req, res) => {
    try {
        const { orderItems } = req.body;
        const frontendUrl = req.headers.referer ? new URL(req.headers.referer).origin : 'http://localhost:3000';

        // Mock checkout for local development if real key is not provided
        if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY === 'sk_test_placeholder_key') {
            return res.json({
                id: 'mock_session_' + Date.now(),
                url: `${frontendUrl}/order/success?session_id=mock_session_${Date.now()}`
            });
        }

        const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

        // Transform order items for Stripe format
        const lineItems = orderItems.map((item) => {
            const isLocalImage = item.image && !item.image.startsWith('http');
            return {
                price_data: {
                    currency: 'usd',
                    product_data: {
                        name: item.name,
                        images: isLocalImage ? ['https://via.placeholder.com/150'] : [item.image || 'https://via.placeholder.com/150'],
                    },
                    unit_amount: Math.round(item.price * 100), // Stripe expects amount in cents
                },
                quantity: item.qty,
            }
        });

        // Create Checkout Session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: lineItems,
            mode: 'payment',
            success_url: `${frontendUrl}/order/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${frontendUrl}/cart`,
        });

        res.json({ id: session.id, url: session.url });
    } catch (error) {
        console.error('Stripe session creation error:', error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createCheckoutSession,
};
