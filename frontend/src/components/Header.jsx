import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout, reset } from '../features/auth/authSlice';
import { clearLocalCart } from '../features/cart/cartSlice';
import { ShoppingCartIcon, UserCircleIcon, ArrowRightStartOnRectangleIcon, SunIcon, MoonIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import logo from '../assets/logo.png';

function Header() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { cartItems } = useSelector((state) => state.cart);
    const { theme, toggleTheme } = useContext(ThemeContext);

    const onLogout = () => {
        dispatch(logout());
        dispatch(reset());
        dispatch(clearLocalCart());
        navigate('/');
    };

    const cartItemCount = cartItems?.reduce((acc, item) => acc + item.qty, 0) || 0;

    return (
        <header className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary-600 tracking-tight">
                            <img src={logo} alt="Shreya Food Corner Logo" className="h-10 w-auto object-contain" />
                            Shreya Food Corner
                        </Link>
                    </div>

                    <nav className="hidden md:flex space-x-8">
                        <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                            Home
                        </Link>
                        <div className="relative group">
                            <Link to="/menu" className="flex items-center text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                                Menu
                                <ChevronDownIcon className="ml-1 h-4 w-4 text-gray-500 dark:text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-500" />
                            </Link>

                            {/* Dropdown Menu */}
                            <div className="absolute left-0 mt-0 w-48 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[60]">
                                <div className="py-2" role="menu" aria-orientation="vertical">
                                    <Link to="/pizza" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-primary-600 dark:hover:text-primary-500 transition-colors" role="menuitem">Pizza</Link>
                                    <Link to="/burger" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-primary-600 dark:hover:text-primary-500 transition-colors" role="menuitem">Burgers</Link>
                                    <Link to="/sushi" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-primary-600 dark:hover:text-primary-500 transition-colors" role="menuitem">Sushi</Link>
                                    <Link to="/sandwich" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-primary-600 dark:hover:text-primary-500 transition-colors" role="menuitem">Sandwiches</Link>
                                    <Link to="/snacks" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-primary-600 dark:hover:text-primary-500 transition-colors" role="menuitem">Snacks</Link>
                                    <Link to="/drinks" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-primary-600 dark:hover:text-primary-500 transition-colors" role="menuitem">Drinks</Link>
                                    <Link to="/breakfast" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-primary-600 dark:hover:text-primary-500 transition-colors" role="menuitem">Breakfast</Link>
                                </div>
                            </div>
                        </div>
                        <Link to="/about" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-500 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                            About Us
                        </Link>
                    </nav>

                    <div className="flex items-center space-x-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-500 transition-colors rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500"
                        >
                            {theme === 'dark' ? <SunIcon className="h-6 w-6" /> : <MoonIcon className="h-6 w-6" />}
                        </button>
                        <Link to="/cart" className="text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-500 relative p-2">
                            <ShoppingCartIcon className="h-6 w-6" />
                            {cartItemCount > 0 && (
                                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-primary-600 rounded-full">
                                    {cartItemCount}
                                </span>
                            )}
                        </Link>

                        {user ? (
                            <div className="flex items-center space-x-4">
                                <Link to="/profile" className="flex items-center text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-500 transition">
                                    <UserCircleIcon className="h-6 w-6 mr-1" />
                                    <span className="text-sm font-medium hidden sm:block">{user.name}</span>
                                </Link>
                                {user.role === 'admin' && (
                                    <Link to="/admin" className="text-xs font-semibold bg-gray-800 text-white px-3 py-1 rounded-full hover:bg-black transition">
                                        Admin
                                    </Link>
                                )}
                                <button
                                    onClick={onLogout}
                                    className="text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-500 transition"
                                >
                                    <ArrowRightStartOnRectangleIcon className="h-6 w-6" />
                                </button>
                            </div>
                        ) : (
                            <div className="space-x-2">
                                <Link to="/login" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-500">
                                    Login
                                </Link>
                                <Link to="/register" className="text-sm font-medium bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 shadow-sm transition">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
