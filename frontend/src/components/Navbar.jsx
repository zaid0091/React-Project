import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { clearTokens, getAccessToken } from '../utils/auth.js';

function Navbar() {
    const { cartItems } = useCart();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    const isLoggedIn = !!getAccessToken();

    const handleLogout = () => {
        clearTokens();
        navigate('/login');
    };

    return (
        <nav className="fixed top-0 z-50 w-full bg-white shadow-md font-mono">
            <div className="flex items-center justify-between px-6 py-4">

                {/* LEFT: Logo */}
                <Link to="/" className="text-2xl font-bold text-black font-integral">
                    SHOP.CO
                </Link>

                {/* CENTER: Links + Search (Desktop) */}
                <div className="hidden md:flex items-center gap-6">
                    <Link className="text-sm font-medium text-gray-700 hover:text-black">Shop</Link>
                    <Link className="text-sm font-medium text-gray-700 hover:text-black">On Sale</Link>
                    <Link className="text-sm font-medium text-gray-700 hover:text-black">New Arrivals</Link>
                    <Link className="text-sm font-medium text-gray-700 hover:text-black">Brands</Link>

                    <input
                        type="text"
                        placeholder="Search for products..."
                        className="ml-4 w-64 rounded-full border bg-gray-100 px-4 py-2 text-sm focus:outline-none"
                    />
                </div>

                {/* RIGHT: Auth + Cart (Desktop) */}
                <div className="hidden md:flex items-center gap-6">
                    {!isLoggedIn ? (
                        <>
                            <Link to="/login" className="font-medium text-gray-800 hover:text-gray-600">
                                Login
                            </Link>
                            <Link to="/signup" className="font-medium text-gray-800 hover:text-gray-600">
                                Sign Up
                            </Link>
                        </>
                    ) : (
                        <button onClick={handleLogout} className="font-medium text-gray-800 hover:text-gray-600">
                            Logout
                        </button>
                    )}

                    <Link to="/cart" className="relative">
                        🛒
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-3 rounded-full bg-red-500 px-2 text-xs font-bold text-white">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                </div>

                {/* MOBILE: Hamburger + Cart */}
                <div className="flex items-center gap-4 md:hidden">
                    <Link to="/cart" className="relative">
                        🛒
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-3 rounded-full bg-red-500 px-2 text-xs font-bold text-white">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    <button onClick={() => setMenuOpen(!menuOpen)} className="text-2xl">
                        ☰
                    </button>
                </div>
            </div>

            {/* MOBILE MENU */}
            {menuOpen && (
                <div className="md:hidden border-t bg-white px-6 py-4 space-y-4">
                    <Link className="block font-medium text-gray-700">Shop</Link>
                    <Link className="block font-medium text-gray-700">On Sale</Link>
                    <Link className="block font-medium text-gray-700">New Arrivals</Link>
                    <Link className="block font-medium text-gray-700">Brands</Link>

                    <input
                        type="text"
                        placeholder="Search for products..."
                        className="w-full rounded-full border bg-gray-100 px-4 py-2 text-sm focus:outline-none"
                    />

                    {!isLoggedIn ? (
                        <>
                            <Link to="/login" className="block font-medium text-gray-800">
                                Login
                            </Link>
                            <Link to="/signup" className="block font-medium text-gray-800">
                                Sign Up
                            </Link>
                        </>
                    ) : (
                        <button onClick={handleLogout} className="block font-medium text-gray-800">
                            Logout
                        </button>
                    )}
                </div>
            )}
        </nav>
    );
}

export default Navbar;
