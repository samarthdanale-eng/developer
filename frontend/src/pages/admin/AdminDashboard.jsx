import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, Link, Routes, Route, useLocation } from 'react-router-dom';
import {
    ChartPieIcon,
    ShoppingBagIcon,
    UsersIcon,
    TagIcon,
    CakeIcon
} from '@heroicons/react/24/outline';
import api from '../../utils/api';

// Admin Subpages (stubbed for now)
const AdminOverview = () => {
    const [stats, setStats] = useState({ users: 0, orders: 0, revenue: 0 });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // In a real app we'd have a specific /api/admin/stats endpoint
        // Here we'll just mock some data for the dashboard
        setTimeout(() => {
            setStats({
                users: 124,
                orders: 856,
                revenue: 12450.50
            });
            setIsLoading(false);
        }, 1000);
    }, []);

    if (isLoading) return <div className="p-8 text-center text-gray-500">Loading stats...</div>;

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                    <div className="p-3 rounded-full bg-blue-100 text-blue-600 mr-4">
                        <UsersIcon className="h-8 w-8" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Users</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.users}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                    <div className="p-3 rounded-full bg-green-100 text-green-600 mr-4">
                        <ShoppingBagIcon className="h-8 w-8" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Orders</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.orders}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                    <div className="p-3 rounded-full bg-primary-100 text-primary-600 mr-4">
                        <ChartPieIcon className="h-8 w-8" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Revenue</p>
                        <p className="text-2xl font-bold text-gray-900">₹{stats.revenue.toFixed(2)}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await api.get('/orders');
                setOrders(data);
            } catch (error) {
                console.error("Error fetching orders", error);
            }
        };
        fetchOrders();
    }, []);

    const handleUpdateStatus = async (id, status) => {
        try {
            await api.put(`/orders/${id}/status`, { status });
            setOrders(orders.map(o => o._id === id ? { ...o, status } : o));
        } catch (error) {
            console.error("Error updating status", error);
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Manage Orders</h2>
            <div className="bg-white shadow-sm rounded-2xl border border-gray-100 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {orders.map((order) => (
                            <tr key={order._id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">...{order._id.substring(order._id.length - 6)}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.user?.name || 'Unknown'}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">₹{order.totalPrice.toFixed(2)}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                    ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <select
                                        value={order.status}
                                        onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                                        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                                    >
                                        <option value="Preparing">Preparing</option>
                                        <option value="Out for delivery">Out for delivery</option>
                                        <option value="Delivered">Delivered</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};


function AdminDashboard() {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/');
        }
    }, [user, navigate]);

    if (!user || user.role !== 'admin') {
        return null;
    }

    const navItems = [
        { name: 'Dashboard', path: '/admin', icon: ChartPieIcon },
        { name: 'Orders', path: '/admin/orders', icon: ShoppingBagIcon },
        { name: 'Food Items', path: '/admin/food', icon: CakeIcon },
        { name: 'Categories', path: '/admin/categories', icon: TagIcon },
    ];

    return (
        <div className="flex bg-gray-50 min-h-[calc(100vh-4rem)]">
            {/* Sidebar */}
            <div className="w-64 bg-white border-r border-gray-200 hidden md:block">
                <div className="h-full flex flex-col">
                    <div className="py-6 px-4">
                        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                            Admin Panel
                        </h2>
                        <nav className="space-y-1">
                            {navItems.map((item) => {
                                const isActive = location.pathname === item.path;
                                return (
                                    <Link
                                        key={item.name}
                                        to={item.path}
                                        className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors ${isActive
                                            ? 'bg-primary-50 text-primary-700'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                            }`}
                                    >
                                        <item.icon
                                            className={`mr-3 h-5 w-5 ${isActive ? 'text-primary-700' : 'text-gray-400'
                                                }`}
                                        />
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-8">
                <Routes>
                    <Route path="/" element={<AdminOverview />} />
                    <Route path="/orders" element={<AdminOrders />} />
                    <Route path="/food" element={<div className="p-8 text-center text-gray-500 bg-white rounded-2xl border border-gray-100">Food Item Management Coming Soon</div>} />
                    <Route path="/categories" element={<div className="p-8 text-center text-gray-500 bg-white rounded-2xl border border-gray-100">Category Management Coming Soon</div>} />
                </Routes>
            </div>
        </div>
    );
}

export default AdminDashboard;
