import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Menu from './pages/Menu';
import PizzaMenu from './pages/PizzaMenu';
import BurgerMenu from './pages/BurgerMenu';
import SushiMenu from './pages/SushiMenu';
import SandwichMenu from './pages/SandwichMenu';
import SnacksMenu from './pages/SnacksMenu';
import DrinksMenu from './pages/DrinksMenu';
import BreakfastMenu from './pages/BreakfastMenu';
import Restaurants from './pages/Restaurants';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import Orders from './pages/Orders';
import AdminDashboard from './pages/admin/AdminDashboard';
import AboutUs from './pages/AboutUs';

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/pizza" element={<PizzaMenu />} />
            <Route path="/burger" element={<BurgerMenu />} />
            <Route path="/sushi" element={<SushiMenu />} />
            <Route path="/sandwich" element={<SandwichMenu />} />
            <Route path="/snacks" element={<SnacksMenu />} />
            <Route path="/drinks" element={<DrinksMenu />} />
            <Route path="/breakfast" element={<BreakfastMenu />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order/success" element={<OrderSuccess />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/admin/*" element={<AdminDashboard />} />
          </Routes>
        </main>

        <footer className="bg-gray-900 text-white mt-auto py-8">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h3 className="text-xl font-bold mb-2 tracking-tight">Shreya Food Corner</h3>
            <p className="text-gray-400 mb-4">
              Kalpataru Plaza, Malad West, Mumbai – 400 064 | +91 9372201961
            </p>
            <p className="text-gray-500 text-sm">
              © 2026 · Prototype built by students of Dept. of Computer Science
            </p>
          </div>
        </footer>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </BrowserRouter>
  );
}

export default App;
