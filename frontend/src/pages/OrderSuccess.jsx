import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { clearLocalCart } from '../features/cart/cartSlice';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { CheckCircleIcon } from '@heroicons/react/24/solid';
import StarRating from '../components/StarRating';


function OrderSuccess() {
    const [searchParams] = useSearchParams();
    const sessionId = searchParams.get('session_id');
    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        const completeOrder = async () => {
            try {
                if (sessionId) {
                    // In a real app, you'd verify the session payload via webhook or API
                    // Since we are mocking, we simply clear the cart and proceed.
                    await api.delete('/cart/clear');
                    dispatch(clearLocalCart());
                    toast.success('Payment successful!');
                }
            } catch (error) {
                console.error('Error completing order', error);
            }
        };

        completeOrder();
    }, [sessionId, dispatch]);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-12 px-4 shadow sm:rounded-2xl sm:px-10 border border-gray-100 text-center">
                    <CheckCircleIcon className="mx-auto h-24 w-24 text-green-500 mb-6" />
                    <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Order Confirmed!</h2>
                    <p className="text-gray-500 mb-6 max-w-sm mx-auto">
                        Your payment was successful and your delicious food is being prepared right now.
                    </p>
                    
                    <div className="mb-8">
                        <StarRating />
                    </div>

                    <div className="space-y-4">
                        <button
                            onClick={() => navigate('/orders')}
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm rounded-md text-sm font-bold text-white bg-gray-900 hover:bg-black transition-colors"
                        >
                            Track Order
                        </button>
                        <button
                            onClick={() => navigate('/')}
                            className="w-full flex justify-center py-3 px-4 border border-gray-300 rounded-xl shadow-sm text-sm font-bold text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                        >
                            Back to Home
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default OrderSuccess;
