import { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    Trash2, Plus, Minus, ShoppingBag, Tag, Clock,
    MapPin, AlertCircle, ChevronRight, CreditCard,
    Truck, ShieldCheck, ArrowLeft, Loader, ShoppingCart
} from 'lucide-react';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [promoCode, setPromoCode] = useState('');
    const [discount, setDiscount] = useState(0);
    const [deliveryTime, setDeliveryTime] = useState('asap');
    const [specialInstructions, setSpecialInstructions] = useState('');
    const [deliveryAddress, setDeliveryAddress] = useState('');
    // New Contact States
    const [contactName, setContactName] = useState(user?.name || '');
    const [contactEmail, setContactEmail] = useState(user?.email || '');
    const [contactPhone, setContactPhone] = useState('');

    const [isProcessing, setIsProcessing] = useState(false);

    // Calculate prices
    const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const taxPrice = itemsPrice * 0.1; // 10% tax
    const shippingPrice = itemsPrice > 50 ? 0 : 5; // Free shipping over $50
    const discountAmount = (itemsPrice * discount) / 100;
    const totalPrice = itemsPrice + taxPrice + shippingPrice - discountAmount;

    const applyPromoCode = () => {
        const validCodes = {
            'SAVE10': 10,
            'SAVE20': 20,
            'FIRST': 15,
            'WELCOME': 5
        };

        if (validCodes[promoCode.toUpperCase()]) {
            setDiscount(validCodes[promoCode.toUpperCase()]);
        } else {
            alert('Invalid promo code');
            setDiscount(0);
        }
    };

    const checkoutHandler = async () => {
        if (!user) {
            navigate('/login?redirect=cart');
            return;
        }

        if (!deliveryAddress.trim() || !contactPhone.trim() || !contactName.trim()) {
            alert('Please fill in all delivery and contact details');
            return;
        }

        setIsProcessing(true);
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };

            await axios.post(
                'http://localhost:5000/api/orders',
                {
                    orderItems: cartItems.map(item => ({
                        product: item._id,
                        name: item.name,
                        qty: item.qty,
                        image: item.imageUrl,
                        price: item.price,
                    })),
                    deliveryAddress: {
                        address: deliveryAddress,
                        city: 'Default City',
                        postalCode: '00000',
                        country: 'USA',
                    },
                    contactDetails: {
                        name: contactName,
                        email: contactEmail,
                        phone: contactPhone
                    },
                    paymentMethod: 'Cash',
                    itemsPrice,
                    taxPrice,
                    shippingPrice,
                    totalPrice,
                    specialInstructions,
                    deliveryTime,
                },
                config
            );

            clearCart();
            navigate('/orders');
        } catch (error) {
            console.error('Error creating order', error);
            alert('Failed to create order');
            setIsProcessing(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="max-w-4xl mx-auto text-center py-32 animate-in fade-in zoom-in-95">
                <div className="bg-slate-100 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-10 shadow-inner">
                    <ShoppingBag className="w-16 h-16 text-slate-300" />
                </div>
                <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight italic">Cart is <span className="text-primary italic">Empty.</span></h2>
                <p className="text-slate-400 font-medium text-lg mb-12">Looks like you haven't added any delicacies yet.</p>
                <button
                    onClick={() => navigate('/menu')}
                    className="bg-slate-900 text-white px-12 py-5 rounded-[2rem] font-black text-xl hover:bg-primary transition-all shadow-2xl shadow-slate-900/10 hover:scale-105 active:scale-95 flex items-center gap-3 mx-auto"
                >
                    BROWSE MENU <ChevronRight className="w-6 h-6" />
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto pb-20 animate-in fade-in duration-700">
            <header className="mb-16">
                <button onClick={() => navigate('/menu')} className="flex items-center gap-2 text-slate-400 font-bold mb-4 hover:text-primary transition-colors">
                    <ArrowLeft className="w-5 h-5" /> Back to Menu
                </button>
                <h1 className="text-5xl font-black text-slate-900 tracking-tight italic flex items-center gap-4">
                    Review <span className="text-primary italic">Order.</span>
                    <span className="text-xl bg-slate-900 text-white px-4 py-1 rounded-full not-italic tracking-normal ml-4">{cartItems.length} ITEMS</span>
                </h1>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                {/* Left Side: Items & Details */}
                <div className="lg:col-span-7 space-y-12">
                    {/* Cart Items List */}
                    <div className="space-y-6">
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 flex items-center gap-2">
                            Selected Delicacies
                        </p>
                        {cartItems.map((item) => (
                            <div key={item._id} className="bg-white rounded-[2.5rem] p-6 shadow-2xl shadow-slate-200/50 border border-slate-50 flex flex-col sm:flex-row gap-8 group transition-all hover:border-primary/20">
                                <div className="h-32 w-32 sm:h-40 sm:w-40 shrink-0 rounded-[2rem] overflow-hidden">
                                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                </div>
                                <div className="flex-1 py-2 flex flex-col justify-between">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-2xl font-black text-slate-800 mb-1 group-hover:text-primary transition-colors">{item.name}</h3>
                                            <p className="inline-block px-3 py-1 bg-slate-50 text-[10px] font-black text-slate-400 rounded-full border border-slate-100 uppercase tracking-widest">{item.category}</p>
                                        </div>
                                        <button onClick={() => removeFromCart(item._id)} className="p-3 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-sm">
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                    <div className="flex items-center justify-between mt-auto">
                                        <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-2xl border border-slate-100">
                                            <button onClick={() => updateQuantity(item._id, item.qty - 1)} disabled={item.qty === 1} className="p-3 bg-white rounded-xl shadow-sm hover:text-primary transition-colors disabled:opacity-30"><Minus className="w-4 h-4" /></button>
                                            <span className="font-black text-lg w-10 text-center">{item.qty}</span>
                                            <button onClick={() => updateQuantity(item._id, item.qty + 1)} className="p-3 bg-white rounded-xl shadow-sm hover:text-primary transition-colors"><Plus className="w-4 h-4" /></button>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-3xl font-black text-slate-900 italic">${(item.price * item.qty).toFixed(2)}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Delivery Details */}
                    <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                        <div className="relative z-10 space-y-10">
                            <div className="flex items-center gap-4">
                                <div className="p-4 bg-primary rounded-[1.5rem] shadow-lg shadow-primary/20">
                                    <MapPin className="w-8 h-8" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black">Where to?</h3>
                                    <p className="text-slate-400 font-bold text-sm tracking-widest uppercase">Delivery Information</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                {/* Contact Info */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Contact Information</label>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <input
                                            type="text"
                                            placeholder="Full Name"
                                            value={contactName}
                                            onChange={(e) => setContactName(e.target.value)}
                                            className="w-full px-8 py-5 bg-white/5 border-2 border-white/10 rounded-[1.5rem] focus:border-primary outline-none transition-all font-bold placeholder:text-slate-500 text-white"
                                        />
                                        <input
                                            type="email"
                                            placeholder="Email Address"
                                            value={contactEmail}
                                            onChange={(e) => setContactEmail(e.target.value)}
                                            className="w-full px-8 py-5 bg-white/5 border-2 border-white/10 rounded-[1.5rem] focus:border-primary outline-none transition-all font-bold placeholder:text-slate-500 text-white"
                                        />
                                        <input
                                            type="tel"
                                            placeholder="Phone Number"
                                            value={contactPhone}
                                            onChange={(e) => setContactPhone(e.target.value)}
                                            className="w-full px-8 py-5 bg-white/5 border-2 border-white/10 rounded-[1.5rem] focus:border-primary outline-none transition-all font-bold placeholder:text-slate-500 text-white col-span-1 md:col-span-2"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Detailed Address</label>
                                    <textarea
                                        value={deliveryAddress}
                                        onChange={(e) => setDeliveryAddress(e.target.value)}
                                        placeholder="Street name, Building number, Apartment..."
                                        className="w-full px-8 py-5 bg-white/5 border-2 border-white/10 rounded-[1.5rem] focus:border-primary outline-none transition-all font-bold placeholder:text-slate-500 text-white"
                                        rows="2"
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Expected Delivery</label>
                                        <div className="relative">
                                            <Clock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                            <select
                                                value={deliveryTime}
                                                onChange={(e) => setDeliveryTime(e.target.value)}
                                                className="w-full pl-16 pr-8 py-5 bg-white/5 border-2 border-white/10 rounded-[1.5rem] focus:border-primary outline-none transition-all font-black appearance-none text-white"
                                            >
                                                <option className="bg-slate-900" value="asap">ASAP (30-45 min)</option>
                                                <option className="bg-slate-900" value="1hour">In 1 hour</option>
                                                <option className="bg-slate-900" value="2hours">In 2 hours</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Special Requests</label>
                                        <input
                                            value={specialInstructions}
                                            onChange={(e) => setSpecialInstructions(e.target.value)}
                                            placeholder="No spicy, extra salt..."
                                            className="w-full px-8 py-5 bg-white/5 border-2 border-white/10 rounded-[1.5rem] focus:border-primary outline-none transition-all font-bold placeholder:text-slate-500 text-white"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Billing */}
                <div className="lg:col-span-5">
                    <div className="bg-white rounded-[3rem] p-12 shadow-2xl shadow-slate-200/50 sticky top-28 border border-slate-50 group overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mb-16 -mr-16 transition-transform group-hover:scale-150 duration-700"></div>

                        <h2 className="text-3xl font-black text-slate-900 mb-10 flex items-center justify-between">
                            Billing <span className="text-[10px] font-black bg-slate-100 px-4 py-2 rounded-full tracking-widest text-slate-400">#EVC-552</span>
                        </h2>

                        {/* Promo Section */}
                        <div className="mb-10 p-2 bg-slate-50 rounded-[1.5rem] flex gap-2">
                            <input
                                type="text"
                                value={promoCode}
                                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                                placeholder="GIFT2024"
                                className="flex-1 px-6 py-4 bg-white border-2 border-transparent rounded-xl focus:border-primary/20 outline-none font-black text-sm uppercase tracking-widest placeholder:text-slate-200"
                            />
                            <button onClick={applyPromoCode} className="px-6 py-4 bg-slate-900 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-primary transition-all shadow-lg active:scale-95">Apply</button>
                        </div>

                        {/* Detail Stats */}
                        <div className="space-y-5 mb-10 border-b border-slate-50 pb-10">
                            <BillingRow label="Menu Subtotal" value={`$${itemsPrice.toFixed(2)}`} />
                            <BillingRow label="Service Tax (10%)" value={`$${taxPrice.toFixed(2)}`} />
                            <BillingRow
                                label="Delivery Protection"
                                value={shippingPrice === 0 ? 'FREE' : `$${shippingPrice.toFixed(2)}`}
                                isFree={shippingPrice === 0}
                            />
                            {discount > 0 && (
                                <BillingRow label={`Promo Discount (${discount}%)`} value={`-$${discountAmount.toFixed(2)}`} isDiscount />
                            )}
                        </div>

                        {/* Total */}
                        <div className="bg-slate-50 p-8 rounded-[2rem] mb-10 flex flex-col items-center">
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-2">Total Amount Due</span>
                            <span className="text-6xl font-black text-slate-900 italic tracking-tighter">${totalPrice.toFixed(2)}</span>
                            {itemsPrice < 50 && (
                                <p className="mt-4 text-[10px] font-black text-primary uppercase animate-pulse">
                                    Add ${(50 - itemsPrice).toFixed(2)} more for FREE Delivery!
                                </p>
                            )}
                        </div>

                        <div className="space-y-4">
                            <button
                                onClick={checkoutHandler}
                                disabled={!deliveryAddress.trim() || isProcessing}
                                className="w-full py-6 bg-primary text-white rounded-[2rem] font-black text-xl shadow-2xl shadow-primary/30 hover:bg-red-600 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale"
                            >
                                {isProcessing ? <Loader className="w-8 h-8 animate-spin" /> : <>PLACE ORDER <ShoppingCart className="w-7 h-7" /></>}
                            </button>

                            <div className="flex items-center justify-center gap-3 py-4 text-slate-300">
                                <ShieldCheck className="w-5 h-5" />
                                <span className="text-[10px] font-black uppercase tracking-widest">Secured by EVC Plus Protocol</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const BillingRow = ({ label, value, isFree, isDiscount }) => (
    <div className="flex justify-between items-center">
        <span className="text-sm font-bold text-slate-400">{label}</span>
        <span className={`font-black text-lg ${isFree ? 'text-emerald-500' : isDiscount ? 'text-primary' : 'text-slate-800'}`}>
            {value}
        </span>
    </div>
);

export default Cart;
