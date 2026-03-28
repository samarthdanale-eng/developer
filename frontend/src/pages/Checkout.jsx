import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { loadStripe } from '@stripe/stripe-js';

// Replace with your Stripe publishable key
const stripePromise = loadStripe('pk_test_TYooMQauvdEDq54NiTphI7jx');

function Checkout() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { cartItems } = useSelector((state) => state.cart);
    const { user } = useSelector((state) => state.auth);

    const [shippingAddress, setShippingAddress] = useState({
        address: user?.address || '',
        city: '',
        postalCode: '',
        country: '',
    });

    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        if (!user) {
            navigate('/login?redirect=checkout');
        }
        if (cartItems.length === 0) {
            navigate('/cart');
        }
    }, [user, navigate, cartItems]);

    const calculateSubtotal = () => {
        return cartItems.reduce((acc, item) => {
            const price = item.foodItem?.price || 0;
            return acc + price * item.qty;
        }, 0);
    };

    const subtotal = calculateSubtotal();
    const tax = subtotal * 0.1;
    const deliveryFee = 5.0;
    const total = subtotal + tax + deliveryFee;

    const handleChange = (e) => {
        setShippingAddress({
            ...shippingAddress,
            [e.target.name]: e.target.value,
        });
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        // Basic validation
        if (!shippingAddress.address || !shippingAddress.city || !shippingAddress.postalCode) {
            toast.error('Please fill in all shipping details');
            return;
        }

        setIsProcessing(true);

        try {
            // 1. Create order in Database
            const orderItems = cartItems.map((item) => ({
                name: item.foodItem.name,
                qty: item.qty,
                image: item.foodItem.image,
                price: item.foodItem.price,
                foodItem: item.foodItem._id,
            }));

            const orderData = {
                orderItems,
                shippingAddress,
                paymentMethod: 'Stripe',
                totalPrice: total,
            };

            const { data: order } = await api.post('/orders', orderData);

            // 2. Create Stripe checkout session
            const { data: sessionData } = await api.post('/payments/create-checkout-session', {
                orderItems,
                orderId: order._id
            });

            // 3. Redirect to Checkout
            if (sessionData.url) {
                window.location.href = sessionData.url;
            } else {
                const stripe = await stripePromise;
                const { error } = await stripe.redirectToCheckout({
                    sessionId: sessionData.id,
                });

                if (error) {
                    toast.error(error.message);
                    setIsProcessing(false);
                }
            }
        } catch (error) {
            toast.error('Error placing order. Please try again.');
            setIsProcessing(false);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">

                    <div className="lg:col-span-7">
                        <h2 className="text-2xl font-extrabold text-gray-900 mb-8 border-b pb-4">Checkout details</h2>
                        <form onSubmit={handlePlaceOrder} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
                            <h3 className="text-lg font-bold text-gray-900 mb-6">Shipping Address</h3>

                            <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                                <div className="sm:col-span-2">
                                    <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            name="address"
                                            id="address"
                                            value={shippingAddress.address}
                                            onChange={handleChange}
                                            className="block w-full border-gray-300 rounded-lg shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm px-4 py-3 border"
                                            placeholder="123 Main St"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            name="city"
                                            id="city"
                                            value={shippingAddress.city}
                                            onChange={handleChange}
                                            className="block w-full border-gray-300 rounded-lg shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm px-4 py-3 border"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700">Postal code</label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            name="postalCode"
                                            id="postalCode"
                                            value={shippingAddress.postalCode}
                                            onChange={handleChange}
                                            className="block w-full border-gray-300 rounded-lg shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm px-4 py-3 border"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2">
                                    <label htmlFor="country" className="block text-sm font-medium text-gray-700">Country</label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            name="country"
                                            id="country"
                                            value={shippingAddress.country}
                                            onChange={handleChange}
                                            className="block w-full border-gray-300 rounded-lg shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm px-4 py-3 border"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>

                    <div className="lg:col-span-5">
                        <section className="bg-white rounded-2xl shadow-sm px-4 py-6 sm:p-6 lg:p-8 border border-gray-100 sticky top-24">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

                            <ul className="divide-y divide-gray-200 border-b border-gray-200 mb-6">
                                {cartItems.map((item) => (
                                    <li key={item.foodItem._id} className="flex py-4">
                                        <div className="flex-1 flex justify-between">
                                            <div className="text-sm">
                                                <p className="font-medium text-gray-900">{item.foodItem.name}</p>
                                                <p className="text-gray-500 mt-1">Qty: {item.qty}</p>
                                            </div>
                                            <p className="text-sm font-medium text-gray-900">
                                                ₹{(item.foodItem.price * item.qty).toFixed(2)}
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            <dl className="mt-6 space-y-4">
                                <div className="flex items-center justify-between text-sm">
                                    <dt className="text-gray-600">Subtotal</dt>
                                    <dd className="font-medium text-gray-900">₹{subtotal.toFixed(2)}</dd>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <dt className="text-gray-600">Tax</dt>
                                    <dd className="font-medium text-gray-900">₹{tax.toFixed(2)}</dd>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <dt className="text-gray-600">Delivery</dt>
                                    <dd className="font-medium text-gray-900">₹{deliveryFee.toFixed(2)}</dd>
                                </div>
                                <div className="flex items-center justify-between text-xl font-bold border-t border-gray-200 pt-6 mt-6">
                                    <dt className="text-gray-900">Total</dt>
                                    <dd className="text-gray-900">₹{total.toFixed(2)}</dd>
                                </div>
                            </dl>

                            <div className="mt-8">
                                <button
                                    type="button"
                                    onClick={handlePlaceOrder}
                                    disabled={isProcessing}
                                    className="w-full bg-primary-600 border border-transparent rounded-xl shadow-md py-4 px-4 text-base font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all hover:shadow-lg disabled:opacity-50"
                                >
                                    {isProcessing ? 'Processing...' : 'Pay with Stripe'}
                                </button>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Checkout;
