import { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Plus, Minus, Trash2 } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartSidebar = () => {
    const {
        cartItems,
        removeFromCart,
        updateQty,
        isCartOpen,
        setIsCartOpen,
        cartTotal
    } = useContext(CartContext);

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[110]"
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[120] shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <ShoppingBag className="text-red-600" />
                                <h2 className="text-xl font-black text-slate-800 tracking-tight">Your Cart</h2>
                                <span className="bg-red-50 text-red-600 px-2 py-0.5 rounded-full text-xs font-bold">
                                    {cartItems.length}
                                </span>
                            </div>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Items List */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
                            {cartItems.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                                    <ShoppingBag size={64} className="text-slate-200" />
                                    <p className="text-lg font-bold text-slate-300">Your cart is empty</p>
                                    <button
                                        onClick={() => setIsCartOpen(false)}
                                        className="text-red-600 font-black text-sm uppercase tracking-widest hover:underline"
                                    >
                                        Start shopping
                                    </button>
                                </div>
                            ) : (
                                cartItems.map((item) => (
                                    <div key={item.itemKey} className="flex gap-4">
                                        <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-slate-50 border border-gray-100 p-2">
                                            <img
                                                src={item.imageUrl}
                                                alt={item.name}
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <div className="flex justify-between items-start">
                                                    <h3 className="font-bold text-slate-800">{item.name}</h3>
                                                    <button
                                                        onClick={() => removeFromCart(item.itemKey)}
                                                        className="text-slate-300 hover:text-red-600 transition-colors"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                                <div className="flex flex-wrap gap-2 mt-1">
                                                    {item.selectedSize && (
                                                        <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-bold uppercase">
                                                            {item.selectedSize.name}
                                                        </span>
                                                    )}
                                                    {item.selectedToppings?.map((t, i) => (
                                                        <span key={i} className="text-[10px] bg-red-50 text-red-400 px-2 py-0.5 rounded-full font-bold uppercase">
                                                            +{t.name}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="flex justify-between items-center mt-3">
                                                <div className="flex items-center gap-3 bg-slate-50 rounded-lg px-2 py-1 border border-gray-100">
                                                    <button
                                                        onClick={() => updateQty(item.itemKey, item.qty - 1)}
                                                        className="p-1 hover:text-red-600 text-slate-400"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="w-6 text-center font-black text-slate-700 text-sm">{item.qty}</span>
                                                    <button
                                                        onClick={() => updateQty(item.itemKey, item.qty + 1)}
                                                        className="p-1 hover:text-red-600 text-slate-400"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                                <span className="font-black text-slate-900 border-b-2 border-red-100">
                                                    ${(item.price * item.qty).toFixed(2)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cartItems.length > 0 && (
                            <div className="p-6 border-t border-gray-100 bg-slate-50/50 space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">Total Amount</span>
                                    <span className="font-black text-3xl text-slate-900 italic">${cartTotal.toFixed(2)}</span>
                                </div>
                                <Link
                                    to="/checkout"
                                    onClick={() => setIsCartOpen(false)}
                                    className="w-full bg-red-600 text-white h-16 rounded-2xl flex items-center justify-center gap-3 font-black uppercase tracking-widest shadow-xl shadow-red-500/20 hover:bg-red-700 transition-all active:scale-[0.98]"
                                >
                                    Proceed to Checkout
                                </Link>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartSidebar;
