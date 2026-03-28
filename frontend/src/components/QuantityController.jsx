import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, updateCartItem, removeFromCart } from '../features/cart/cartSlice';
import { toast } from 'react-toastify';
import { PlusIcon, MinusIcon } from '@heroicons/react/24/outline';

const QuantityController = ({ item }) => {
    const dispatch = useDispatch();
    const { cartItems } = useSelector((state) => state.cart);

    const cartItem = cartItems?.find(cItem => cItem.foodItem?._id === item._id || cItem.foodItemId === item._id);
    const quantity = cartItem ? cartItem.qty : 0;

    const handleAddToCart = () => {
        dispatch(addToCart({ foodItemId: item._id, qty: 1 }))
            .unwrap()
            .then(() => toast.success(`${item.name} added to cart!`))
            .catch((err) => toast.error(err || 'Failed to add to cart'));
    };

    const handleIncrement = () => {
        dispatch(updateCartItem({ foodItemId: item._id, qty: quantity + 1 }))
            .unwrap()
            .catch((err) => toast.error(err || 'Failed to update quantity'));
    };

    const handleDecrement = () => {
        if (quantity > 1) {
            dispatch(updateCartItem({ foodItemId: item._id, qty: quantity - 1 }))
                .unwrap()
                .catch((err) => toast.error(err || 'Failed to update quantity'));
        } else if (quantity === 1) {
            dispatch(removeFromCart(item._id))
                .unwrap()
                .then(() => toast.info(`${item.name} removed from cart`))
                .catch((err) => toast.error(err || 'Failed to remove from cart'));
        }
    };

    if (quantity === 0) {
        return (
            <button
                onClick={handleAddToCart}
                className="w-full bg-gray-900 dark:bg-primary-600 text-white font-medium py-3 px-4 rounded-full shadow-sm hover:bg-gray-800 dark:hover:bg-primary-500 transition-colors duration-300 flex justify-center items-center"
            >
                Add to Cart
            </button>
        );
    }

    return (
        <div className="w-fit mx-auto h-12 flex items-center justify-between bg-white dark:bg-gray-800 rounded-full shadow-md px-2 py-1 gap-4 border border-gray-100 dark:border-gray-700">
            <button
                onClick={handleDecrement}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30 text-red-500 hover:bg-red-200 dark:hover:bg-red-800/50 transition-colors shrink-0"
            >
                <MinusIcon className="w-5 h-5 font-bold" />
            </button>
            <span className="w-6 text-center font-bold text-gray-900 dark:text-white text-lg">
                {quantity}
            </span>
            <button
                onClick={handleIncrement}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 hover:bg-green-200 dark:hover:bg-green-800/50 transition-colors shrink-0"
            >
                <PlusIcon className="w-5 h-5 font-bold" />
            </button>
        </div>
    );
};

export default QuantityController;
