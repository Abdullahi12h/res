import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Loader, Package, MapPin, Calendar, CreditCard, ChevronRight, CheckCircle2, Clock, Truck, Utensils } from 'lucide-react';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user?.token}`,
                    },
                };
                const { data } = await axios.get('http://localhost:5000/api/orders/myorders', config);
                setOrders(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching orders', error);
                setLoading(false);
            }
        };

        if (user) {
            fetchOrders();
        }
    }, [user]);

    if (loading || !user) return (
        <div className="flex flex-col justify-center items-center h-[60vh] gap-4">
            <Loader className="w-12 h-12 text-primary animate-spin" />
            <p className="text-slate-400 font-black animate-pulse uppercase tracking-[0.2em] text-xs">Tracking your deliveries...</p>
        </div>
    );

    return (
        <div className="max-w-5xl mx-auto space-y-12 pb-20 animate-in fade-in duration-700">
            <header className="text-center md:text-left space-y-2">
                <h1 className="text-5xl font-black text-slate-800 tracking-tight">Order <span className="text-primary italic">Journey</span></h1>
                <p className="text-slate-400 font-medium">Revisit your culinary adventures with us.</p>
            </header>

            {orders.length === 0 ? (
                <div className="text-center py-32 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                    <div className="bg-slate-200 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Package className="w-10 h-10 text-slate-400" />
                    </div>
                    <h3 className="text-3xl font-black text-slate-800 mb-2 italic">Hungry yet?</h3>
                    <p className="text-slate-400 font-medium">Your order history is empty. Time to place your first one!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-10">
                    {orders.map((order) => (
                        <div key={order._id} className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden group hover:border-primary/20 transition-all">
                            {/* Order Header */}
                            <div className="p-8 md:p-12 border-b border-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-slate-50/50">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Order ID:</span>
                                        <span className="font-black text-slate-800 font-mono text-sm">#{order._id.substring(18).toUpperCase()}</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-slate-500">
                                        <div className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-full shadow-sm">
                                            <Calendar className="w-4 h-4 text-primary" />
                                            <span className="text-xs font-bold">{new Date(order.createdAt).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-full shadow-sm">
                                            <CreditCard className="w-4 h-4 text-emerald-500" />
                                            <span className="text-xs font-bold">{order.paymentMethod || 'Card'}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="text-right">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Total Paid</p>
                                        <p className="text-3xl font-black text-slate-900 italic">${order.totalPrice.toFixed(2)}</p>
                                    </div>
                                    <div className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest flex items-center gap-2 ${order.status === 'Delivered' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' :
                                        order.status === 'Pending' ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20 animate-pulse' :
                                            order.status === 'Preparing' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' :
                                                'bg-slate-900 text-white'
                                        }`}>
                                        {order.status === 'Delivered' ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                                        {order.status}
                                    </div>
                                </div>
                            </div>

                            {/* Order Timeline Visual */}
                            <div className="px-8 md:px-12 py-10 bg-white">
                                <div className="flex items-center justify-between max-w-2xl overflow-hidden">
                                    <TimelineStep status="Pending" active={['Pending', 'Preparing', 'Out for Delivery', 'Delivered'].includes(order.status)} icon={<Package />} />
                                    <div className={`h-1 flex-1 mx-2 rounded-full transition-all duration-1000 ${['Preparing', 'Out for Delivery', 'Delivered'].includes(order.status) ? 'bg-primary' : 'bg-slate-100'}`}></div>
                                    <TimelineStep status="Cooking" active={['Preparing', 'Out for Delivery', 'Delivered'].includes(order.status)} icon={<Utensils />} />
                                    <div className={`h-1 flex-1 mx-2 rounded-full transition-all duration-1000 ${['Out for Delivery', 'Delivered'].includes(order.status) ? 'bg-primary' : 'bg-slate-100'}`}></div>
                                    <TimelineStep status="Shipping" active={['Out for Delivery', 'Delivered'].includes(order.status)} icon={<Truck />} />
                                    <div className={`h-1 flex-1 mx-2 rounded-full transition-all duration-1000 ${['Delivered'].includes(order.status) ? 'bg-primary' : 'bg-slate-100'}`}></div>
                                    <TimelineStep status="Delivered" active={['Delivered'].includes(order.status)} icon={<CheckCircle2 />} />
                                </div>
                            </div>

                            {/* Order Content */}
                            <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
                                <div className="space-y-4">
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
                                        <Utensils className="w-4 h-4" /> Items Ordered
                                    </p>
                                    <div className="space-y-3">
                                        {order.orderItems.map((item, index) => (
                                            <div key={index} className="flex flex-col p-4 bg-slate-50 rounded-2xl group/item hover:bg-slate-100 transition-colors gap-1">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center font-black text-primary">
                                                            {item.qty}x
                                                        </div>
                                                        <p className="font-bold text-slate-800">{item.name}</p>
                                                    </div>
                                                    <p className="font-semibold text-slate-500">${(item.price * item.qty).toFixed(2)}</p>
                                                </div>
                                                {(item.selectedSize || item.selectedToppings?.length > 0) && (
                                                    <div className="flex flex-wrap gap-2 pl-16">
                                                        {item.selectedSize && (
                                                            <span className="text-[10px] bg-slate-200 text-slate-500 px-2 py-0.5 rounded-full font-bold">
                                                                Size: {item.selectedSize}
                                                            </span>
                                                        )}
                                                        {item.selectedToppings?.map((topping, i) => (
                                                            <span key={i} className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">
                                                                +{topping}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-4 bg-slate-900 text-white p-10 rounded-[2.5rem] relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                    <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                        <MapPin className="w-4 h-4" /> Delivery Address
                                    </p>
                                    <div className="relative z-10">
                                        <p className="text-xl font-black mb-2">{user?.name || 'Customer'}</p>
                                        <p className="text-white/70 font-medium leading-relaxed italic truncate">
                                            {order.deliveryAddress?.address || user.address || 'Standard Delivery Location'}
                                        </p>
                                        <div className="mt-10 flex flex-col gap-3">
                                            {order.status !== 'Delivered' && (
                                                <button className="w-full py-4 bg-white text-slate-900 rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-all">
                                                    <Truck className="w-5 h-5" /> CONTACT DRIVER
                                                </button>
                                            )}
                                            <button className="w-full py-4 bg-white/10 text-white rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:bg-white/20 transition-all">
                                                VIEW FULL RECEIPT <ChevronRight className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// --- Helper Components ---
const TimelineStep = ({ status, active, icon }) => (
    <div className="flex flex-col items-center gap-2 shrink-0">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${active ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-110' : 'bg-slate-100 text-slate-300'
            }`}>
            {icon}
        </div>
        <span className={`text-[10px] font-black uppercase tracking-tighter ${active ? 'text-primary' : 'text-slate-300'}`}>
            {status}
        </span>
    </div>
);

export default Orders;
