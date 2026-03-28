import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../utils/api';

function Orders() {
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const { user } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchOrders = async () => {
            try {
                const { data } = await api.get('/orders/myorders');
                setOrders(data);
                setIsLoading(false);
            } catch (error) {
                toast.error('Could not fetch orders');
                setIsLoading(false);
            }
        };

        fetchOrders();
    }, [user, navigate]);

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
                <h1 className="text-3xl font-extrabold text-gray-900 mb-8 border-b pb-4">My Orders</h1>

                {orders.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-medium text-gray-700 mb-4">You have no orders yet</h2>
                        <p className="text-gray-500 mb-8">Start exploring our menu to place your first order!</p>
                        <Link
                            to="/menu"
                            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700"
                        >
                            Browse Menu
                        </Link>
                    </div>
                ) : (
                    <div className="bg-white shadow-sm overflow-hidden sm:rounded-2xl border border-gray-100">
                        <ul className="divide-y divide-gray-200">
                            {orders.map((order) => (
                                <li key={order._id} className="p-6 hover:bg-gray-50 transition-colors">
                                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                                        <div className="mb-4 sm:mb-0">
                                            <p className="text-sm text-gray-500 mb-1">
                                                Order <span className="font-mono text-gray-900">#{order._id.substring(order._id.length - 8)}</span>
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                Placed on {new Date(order.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div className="flex flex-col sm:items-end">
                                            <p className="text-lg font-bold text-gray-900 mb-2">₹{order.totalPrice.toFixed(2)}</p>
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border
                        ${order.status === 'Delivered' ? 'bg-green-100 text-green-800 border-green-200' :
                                                    order.status === 'Out for delivery' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                                                        'bg-yellow-100 text-yellow-800 border-yellow-200'
                                                }`}
                                            >
                                                {order.status}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-6 border-t border-gray-100 pt-4">
                                        <h4 className="text-sm font-medium text-gray-900 mb-3">Items</h4>
                                        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {order.orderItems.map((item, index) => (
                                                <li key={index} className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg border border-gray-100">
                                                    <img
                                                        src={item.image !== 'no-photo.jpg' ? item.image : 'https://via.placeholder.com/150'}
                                                        alt={item.name}
                                                        className="h-12 w-12 rounded-md object-cover border border-gray-200 shadow-sm"
                                                    />
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.name}</p>
                                                        <p className="text-xs text-gray-500">Qty: {item.qty} &times; ₹{item.price.toFixed(2)}</p>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Orders;
