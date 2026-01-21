import { Link, useLocation } from 'react-router-dom';
import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ShoppingBag, User, LogOut, Menu as MenuIcon, X, UtensilsCrossed, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CartSidebar from './CartSidebar';

import Logo from './Logo';
import { Smartphone } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartItems, setIsCartOpen } = useContext(CartContext);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

    return (
        <nav className="fixed top-0 left-0 right-0 z-[100] bg-white border-b border-gray-100 h-20 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
                <div className="flex items-center gap-8">
                    {/* Logo */}
                    <Link to="/" className="flex items-center">
                        <Logo className="text-4xl" />
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link
                            to="/"
                            className={`flex items-center gap-2 text-sm font-bold transition-all hover:text-red-500 ${isActive('/') ? 'text-red-500' : 'text-slate-600'}`}
                        >
                            <User size={18} className="opacity-50" />
                            Home
                        </Link>

                        <button className="bg-red-600 text-white px-6 py-2 rounded-full text-xs font-bold flex items-center gap-2 hover:bg-red-700 transition-all shadow-lg shadow-red-500/20">
                            <Smartphone size={16} />
                            Install App
                        </button>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-6">
                    {!user ? (
                        <Link
                            to="/login"
                            className="text-sm font-bold text-slate-700 hover:text-red-500 transition-colors"
                        >
                            Login
                        </Link>
                    ) : (
                        <button
                            onClick={logout}
                            className="text-sm font-bold text-slate-700 hover:text-red-500 transition-colors"
                        >
                            Logout
                        </button>
                    )}

                    {/* Cart Trigger */}
                    <button
                        onClick={() => setIsCartOpen(true)}
                        className="relative p-2 text-slate-700 hover:text-red-500 transition-colors"
                    >
                        <ShoppingBag size={24} />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black rounded-full h-4 w-4 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2 text-slate-700 hover:text-red-500 transition-all"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden fixed inset-0 top-20 bg-black/95 backdrop-blur-3xl z-[90] p-8 space-y-8 flex flex-col items-center justify-center"
                    >
                        {navLinks.map((link, idx) => (
                            <motion.div
                                key={link.path}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <Link
                                    to={link.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`text-4xl font-black italic tracking-tighter transition-colors ${isActive(link.path) ? 'text-yellow-500' : 'text-white/40'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Side Cart Integration */}
            <CartSidebar />
        </nav>
    );
};

export default Navbar;
