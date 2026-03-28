import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { fetchCart, updateCartItem, removeFromCart } from '../features/cart/cartSlice';
import { TrashIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/outline';

function Cart() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { cartItems, isLoading, isError, message } = useSelector(
        (state) => state.cart
    );

    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
        if (user) {
            dispatch(fetchCart());
        }
    }, [dispatch, user]);

    useEffect(() => {
        if (isError) {
            toast.error(message);
        }
    }, [isError, message]);

    const handleUpdateQty = (id, newQty) => {
        if (newQty < 1) return;
        dispatch(updateCartItem({ foodItemId: id, qty: newQty }));
    };

    const handleRemoveItem = (id) => {
        dispatch(removeFromCart(id));
        toast.info('Item removed from cart');
    };

    const calculateSubtotal = () => {
        return cartItems.reduce((acc, item) => {
            const price = item.foodItem?.price || 0;
            return acc + price * item.qty;
        }, 0);
    };

    const subtotal = calculateSubtotal();
    const tax = subtotal * 0.1; // 10% tax
    const deliveryFee = subtotal > 0 ? 5.0 : 0;
    const total = subtotal + tax + deliveryFee;

    const handleCheckout = () => {
        if (!user) {
            navigate('/login?redirect=checkout');
        } else {
            navigate('/checkout');
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen bg-gray-50">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-8 border-b pb-4">Shopping Cart</h1>

                {cartItems.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-medium text-gray-700 mb-4">Your cart is empty</h2>
                        <p className="text-gray-500 mb-8">Looks like you haven't added any delicious food yet.</p>
                        <Link
                            to="/menu"
                            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700"
                        >
                            Browse Menu
                        </Link>
                    </div>
                ) : (
                    <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
                        <div className="lg:col-span-8">
                            <ul className="divide-y divide-gray-200 border-t border-b border-gray-200 bg-white rounded-2xl shadow-sm overflow-hidden mb-8 lg:mb-0">
                                {cartItems.map((item) => {
                                    const foodItem = item.foodItem || {};
                                    return (
                                        <li key={foodItem._id} className="flex py-6 px-4 sm:px-6 hover:bg-gray-50 transition-colors">
                                            <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                                                <img
                                                    src={foodItem.image !== 'no-photo.jpg' ? foodItem.image : 'https://via.placeholder.com/150'}
                                                    alt={foodItem.name}
                                                    className="w-full h-full object-center object-cover"
                                                />
                                            </div>

                                            <div className="ml-4 flex-1 flex flex-col justify-between">
                                                <div>
                                                    <div className="flex justify-between text-base font-medium text-gray-900">
                                                        <h3 className="line-clamp-2 pr-4">{foodItem.name}</h3>
                                                        <p className="ml-4 whitespace-nowrap">₹{(foodItem.price || 0).toFixed(2)}</p>
                                                    </div>
                                                </div>
                                                <div className="flex flex-1 items-end justify-between text-sm mt-4">
                                                    <div className="flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden shadow-sm">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleUpdateQty(foodItem._id, item.qty - 1)}
                                                            className="px-3 py-1 bg-gray-50 text-gray-600 hover:bg-gray-200 transition-colors"
                                                        >
                                                            <MinusIcon className="h-4 w-4" />
                                                        </button>
                                                        <span className="px-4 py-1 text-gray-900 font-medium border-x border-gray-300">
                                                            {item.qty}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleUpdateQty(foodItem._id, item.qty + 1)}
                                                            className="px-3 py-1 bg-gray-50 text-gray-600 hover:bg-gray-200 transition-colors"
                                                        >
                                                            <PlusIcon className="h-4 w-4" />
                                                        </button>
                                                    </div>

                                                    <div className="flex">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleRemoveItem(foodItem._id)}
                                                            className="font-medium text-primary-600 hover:text-primary-500 flex items-center p-2 rounded-lg hover:bg-primary-50 transition-colors"
                                                        >
                                                            <TrashIcon className="h-5 w-5 mr-1" />
                                                            <span className="hidden sm:inline">Remove</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>

                        {/* Order summary */}
                        <section className="bg-white rounded-2xl shadow-sm px-4 py-6 sm:p-6 lg:p-8 lg:col-span-4 border border-gray-100">
                            <h2 className="text-lg font-bold text-gray-900 mb-6">Order summary</h2>

                            <dl className="mt-6 space-y-4">
                                <div className="flex items-center justify-between text-sm">
                                    <dt className="text-gray-600">Subtotal</dt>
                                    <dd className="font-medium text-gray-900">₹{subtotal.toFixed(2)}</dd>
                                </div>
                                <div className="flex items-center justify-between text-sm border-t border-gray-200 pt-4">
                                    <dt className="text-gray-600 border-b border-dashed border-gray-300 pb-1">Tax (10%)</dt>
                                    <dd className="font-medium text-gray-900">₹{tax.toFixed(2)}</dd>
                                </div>
                                <div className="flex items-center justify-between text-sm border-t border-gray-200 pt-4">
                                    <dt className="text-gray-600">Delivery fee</dt>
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
                                    onClick={handleCheckout}
                                    className="w-full bg-primary-600 border border-transparent rounded-xl shadow-md py-4 px-4 text-base font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all hover:shadow-lg"
                                >
                                    Proceed to Checkout
                                </button>
                            </div>
                        </section>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Cart;
