import { useState, useContext, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Trash2, Info, ChevronDown, CheckCircle2, Loader } from 'lucide-react';

const Checkout = () => {
    const { cartItems, cartTotal, clearCart, removeFromCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);

    // Form States
    const [formData, setFormData] = useState({
        name: user?.name || '',
        phone: '252',
        paymentMethod: 'EVC Plus'
    });

    const transactionCost = 0.59;
    const finalTotal = cartTotal + transactionCost;

    const handlePlaceOrder = async () => {
        if (!formData.phone || formData.phone.length < 9) {
            alert('Please enter a valid phone number');
            return;
        }

        setLoading(true);
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            await axios.post('http://localhost:5000/api/orders', {
                orderItems: cartItems.map(item => ({
                    product: item._id,
                    name: item.name,
                    qty: item.qty,
                    image: item.imageUrl,
                    price: item.price,
                    selectedSize: item.selectedSize?.name,
                    selectedToppings: item.selectedToppings?.map(t => t.name)
                })),
                deliveryAddress: {
                    address: "Default Delivery Address", // Placeholders as per visual design focus
                    city: "Mogadishu"
                },
                contactDetails: {
                    name: formData.name,
                    phone: formData.phone
                },
                paymentMethod: formData.paymentMethod,
                itemsPrice: cartTotal,
                taxPrice: 0,
                shippingPrice: transactionCost,
                totalPrice: finalTotal
            }, config);

            clearCart();
            setOrderSuccess(true);
        } catch (error) {
            console.error('Order error:', error);
            alert('Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    if (orderSuccess) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center p-6 pt-32 font-sans">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="max-w-md w-full text-center space-y-8"
                >
                    <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-red-500/20">
                        <CheckCircle2 size={48} className="text-white" />
                    </div>
                    <div className="space-y-4">
                        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Order Placed!</h1>
                        <p className="text-slate-400 leading-relaxed font-medium">
                            Your payment via EVC Plus was successful. We are now preparing your delicious meal!
                        </p>
                    </div>
                    <button
                        onClick={() => navigate('/orders')}
                        className="w-full bg-red-600 text-white h-16 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-red-500/20 hover:bg-red-700 transition-all"
                    >
                        Track My Order
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white pt-32 pb-20 font-sans">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <h1 className="text-5xl font-serif italic text-red-600 font-black text-center mb-16">
                    Cart
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                    {/* Left: Cart Items */}
                    <div className="lg:col-span-7 space-y-12">
                        <div className="space-y-8">
                            {cartItems.map((item) => (
                                <div key={item.itemKey} className="flex items-center gap-6 group">
                                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-50 border border-gray-100 flex-shrink-0">
                                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain p-2" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-lg font-black text-slate-800">{item.name}</h3>
                                        <p className="text-sm text-slate-400 font-bold">Size: {item.selectedSize?.name || 'Base'}</p>
                                        <div className="flex flex-wrap gap-2 mt-1">
                                            {item.selectedToppings?.map((t, idx) => (
                                                <span key={idx} className="text-xs text-slate-400 flex items-center gap-1">
                                                    🍍 +${t.price.toFixed(2)}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-xl font-black text-slate-900">${(item.price * item.qty).toFixed(2)}</span>
                                        <button
                                            onClick={() => removeFromCart(item.itemKey)}
                                            className="p-3 text-slate-300 hover:text-red-600 bg-slate-50 hover:bg-red-50 rounded-full transition-all border border-gray-100"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                            ))}

                            {cartItems.length === 0 && (
                                <div className="text-center py-20 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200">
                                    <p className="text-slate-400 font-black italic">Your cart is feeling light...</p>
                                    <button onClick={() => navigate('/menu')} className="mt-4 text-red-600 font-bold hover:underline">Go back to Menu</button>
                                </div>
                            )}
                        </div>

                        {/* Pricing Summary */}
                        <div className="flex flex-col items-end gap-2 border-t border-gray-100 pt-8">
                            <div className="flex items-center gap-2 text-slate-400 font-bold">
                                <span>Transaction Cost:</span>
                                <Info size={14} className="text-red-500" />
                                <span className="text-slate-900 font-black">${transactionCost.toFixed(2)}</span>
                            </div>
                            <div className="flex items-center gap-12 text-slate-400 font-bold">
                                <span>Total:</span>
                                <span className="text-3xl font-black text-slate-900">${finalTotal.toFixed(2)}</span>
                            </div>
                        </div>

                        {/* Clear All */}
                        <button
                            onClick={clearCart}
                            className="w-full py-4 rounded-xl border-2 border-slate-200 text-slate-400 font-black uppercase tracking-widest hover:border-red-200 hover:text-red-500 transition-all mt-8"
                        >
                            Clear All
                        </button>
                    </div>

                    {/* Right: Checkout Card */}
                    <div className="lg:col-span-5">
                        <div className="bg-slate-50/50 rounded-[2.5rem] p-10 border border-gray-100 space-y-8">
                            <h2 className="text-2xl font-black text-slate-800 tracking-tight">Checkout</h2>

                            {/* Payment Method */}
                            <div className="space-y-4">
                                <label className="text-sm font-bold text-slate-500">Payment Method</label>
                                <div className="relative group cursor-pointer">
                                    <div className="w-full h-20 bg-white border border-gray-200 rounded-2xl flex items-center justify-center gap-1 px-6 shadow-sm group-hover:border-red-200 transition-all">
                                        {/* EVC PLUS LOGO REPLICA */}
                                        <div className="flex items-center font-black italic text-2xl">
                                            <span className="text-blue-600">EVC</span>
                                            <span className="text-green-600 ml-2">PLUS</span>
                                            <div className="flex flex-col ml-2 leading-[0.6] text-[10px] text-green-700">
                                                <span>SERVICE</span>
                                                <div className="w-full h-0.5 bg-green-500 mt-0.5" />
                                            </div>
                                        </div>
                                        <ChevronDown className="absolute right-6 text-slate-300 group-hover:text-red-400 transition-all" size={20} />
                                    </div>
                                </div>
                            </div>

                            {/* Phone Number */}
                            <div className="space-y-4">
                                <label className="text-sm font-bold text-slate-500">Phone Number</label>
                                <input
                                    type="text"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className="w-full h-16 bg-white border border-gray-200 rounded-2xl px-8 text-lg font-black text-slate-700 focus:border-red-500 focus:ring-4 focus:ring-red-500/5 outline-none tracking-widest transition-all shadow-sm"
                                    placeholder="252..."
                                />
                            </div>

                            {/* Name Input */}
                            <div className="space-y-4">
                                <label className="text-sm font-bold text-slate-500">Enter Your Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    disabled={!!user?.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className={`w-full h-16 bg-white border border-gray-200 rounded-2xl px-8 text-lg font-bold text-slate-700 focus:border-red-500 focus:ring-4 focus:ring-red-500/5 outline-none transition-all shadow-sm ${!!user?.name ? 'opacity-50 cursor-not-allowed bg-slate-100' : ''}`}
                                    placeholder="Enter your name"
                                />
                            </div>

                            {/* Pay Button */}
                            <button
                                onClick={handlePlaceOrder}
                                disabled={loading || cartItems.length === 0}
                                className="w-full h-20 bg-red-600 text-white rounded-[1.5rem] font-black text-xl shadow-2xl shadow-red-500/30 hover:bg-red-700 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 disabled:bg-slate-300 flex items-center justify-center gap-3"
                            >
                                {loading ? <Loader className="animate-spin" /> : `Pay $${finalTotal.toFixed(2)}`}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
