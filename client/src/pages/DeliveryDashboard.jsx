import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import {
    Loader, Package, MapPin, CheckCircle2, Navigation,
    Phone, Clock, LogOut, LayoutDashboard, Bike, X, User, Menu,
    Eye
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const DeliveryDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showOrderModal, setShowOrderModal] = useState(false);
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const openOrderModal = (order) => {
        setSelectedOrder(order);
        setShowOrderModal(true);
    };

    const config = {
        headers: {
            Authorization: `Bearer ${user?.token}`,
        },
    };

    const fetchOrders = async () => {
        setLoading(true);
        try {
            // Delivery staff sees all orders but focuses on those ready for delivery
            const { data } = await axios.get('http://localhost:5000/api/orders', config);
            setOrders(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching delivery orders', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!user || user.role !== 'delivery') {
            navigate('/login');
            return;
        }
        fetchOrders();
    }, [user, navigate]);

    const updateStatusHandler = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/orders/${id}/status`, { status }, config);
            fetchOrders();
            alert(`Order status updated to: ${status}`);
        } catch (error) {
            console.error('Error updating status', error);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    // Filter orders relevant for delivery crew
    const activeDeliveries = orders.filter(o => o.status === 'Out for Delivery');
    const pickupReady = orders.filter(o => o.status === 'Preparing' || o.status === 'Pending');
    const completedDeliveries = orders.filter(o => o.status === 'Delivered');

    if (loading || !user) return (
        <div className="flex flex-col justify-center items-center h-screen bg-slate-950">
            <Loader className="w-12 h-12 text-primary animate-spin" />
            <p className="text-slate-500 font-black mt-4 uppercase tracking-[0.2em] text-xs">Syncing Logistics...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar (Fixed like Admin) */}
            <aside className={`${sidebarOpen ? 'w-72' : 'w-24'} fixed h-full bg-slate-900 text-white transition-all duration-300 flex flex-col z-[100] shadow-2xl`}>
                <div className="p-8 border-b border-white/5 flex items-center justify-between">
                    <div className={`flex items-center gap-3 ${!sidebarOpen && 'hidden'}`}>
                        <div className="bg-primary p-2 rounded-lg">
                            <Bike className="w-6 h-6" />
                        </div>
                        <h1 className="text-xl font-black italic tracking-widest text-primary">RIDER FLOW</h1>
                    </div>
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-slate-800 rounded-lg">
                        {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                <div className="p-6 border-b border-white/5">
                    <Link to="/profile" className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl hover:bg-white/10 transition-colors">
                        <div className="bg-primary/20 p-2 rounded-xl text-primary">
                            <User className="w-6 h-6" />
                        </div>
                        {sidebarOpen && (
                            <div className="overflow-hidden">
                                <p className="font-bold text-sm truncate">{user.name}</p>
                                <p className="text-[10px] text-primary uppercase font-black tracking-widest leading-none">Logistics Crew</p>
                            </div>
                        )}
                    </Link>
                </div>

                <nav className="flex-1 p-6 space-y-3">
                    <button className="w-full flex items-center gap-4 p-4 rounded-2xl bg-primary text-white shadow-lg shadow-primary/20">
                        <LayoutDashboard className="w-6 h-6" />
                        {sidebarOpen && <span className="font-bold">Dispatch Board</span>}
                    </button>
                </nav>

                <div className="p-6 border-t border-white/5">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-red-500/10 text-red-500 font-bold transition-all"
                    >
                        <LogOut className="w-6 h-6" />
                        {sidebarOpen && <span>Exit Duty</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-72' : 'ml-24'} p-10`}>
                <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight italic">Dispatch <span className="text-primary italic">Live</span></h2>
                        <p className="text-slate-400 mt-2 font-medium">Coordinate, pick up, and deliver with speed.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-100 flex">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-3 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                <LayoutDashboard className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-3 rounded-lg transition-all ${viewMode === 'list' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        </div>
                        <StatusCount label="On Route" count={activeDeliveries.length} color="bg-primary" />
                        <StatusCount label="Pickup Ready" count={pickupReady.length} color="bg-blue-500" />
                    </div>
                </header>

                {viewMode === 'grid' ? (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                        {/* Active Deliveries */}
                        <div className="space-y-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-2 h-8 bg-primary rounded-full"></div>
                                <h3 className="text-2xl font-black text-slate-800">Current Assignments</h3>
                            </div>

                            {activeDeliveries.length === 0 ? (
                                <div className="p-16 bg-white border-2 border-dashed border-slate-200 rounded-[3rem] text-center">
                                    <Bike className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No active deliveries</p>
                                </div>
                            ) : (
                                activeDeliveries.map(order => (
                                    <DeliveryCard
                                        key={order._id}
                                        order={order}
                                        updateStatus={(status) => updateStatusHandler(order._id, status)}
                                        status="OUT FOR DELIVERY"
                                        accent="primary"
                                        onView={() => openOrderModal(order)}
                                    />
                                ))
                            )}
                        </div>

                        {/* Waiting for Pickup */}
                        <div className="space-y-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-2 h-8 bg-blue-500 rounded-full"></div>
                                <h3 className="text-2xl font-black text-slate-800">Ready for Pickup</h3>
                            </div>

                            {pickupReady.length === 0 ? (
                                <div className="p-16 bg-white border-2 border-dashed border-slate-200 rounded-[3rem] text-center">
                                    <Clock className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No orders for pickup</p>
                                </div>
                            ) : (
                                pickupReady.map(order => (
                                    <DeliveryCard
                                        key={order._id}
                                        order={order}
                                        updateStatus={(status) => updateStatusHandler(order._id, status)}
                                        status={order.status === 'Pending' ? 'NEW ORDER' : 'PREPARING'}
                                        accent="blue"
                                        onView={() => openOrderModal(order)}
                                    />
                                ))
                            )}
                        </div>

                        {/* Completed Deliveries (New Section) */}
                        <div className="space-y-8 xl:col-span-2">
                            <div className="flex items-center gap-4 mb-6 border-t border-slate-200 pt-10">
                                <div className="w-2 h-8 bg-green-500/20 rounded-full"></div>
                                <h3 className="text-2xl font-black text-slate-400">Completed Missions</h3>
                            </div>

                            {completedDeliveries.length > 0 && (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {completedDeliveries.map(order => (
                                        <div key={order._id} className="bg-slate-50 rounded-[2rem] p-6 border border-slate-100 opacity-75 hover:opacity-100 transition-opacity">
                                            <div className="flex justify-between items-start mb-4">
                                                <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase">#{order._id.substring(18).toUpperCase()}</span>
                                                <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-[10px] font-black uppercase">Delivered</span>
                                            </div>
                                            <p className="font-bold text-slate-700 truncate mb-1">{order.deliveryAddress?.address}</p>
                                            <p className="text-xs text-slate-400 font-medium mb-4">{new Date(order.updatedAt).toLocaleTimeString()}</p>
                                            <div className="flex gap-2">
                                                <button onClick={() => openOrderModal(order)} className="flex-1 py-3 bg-white text-slate-500 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors shadow-sm">
                                                    View Details
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    // List View (Table - Admin Style)
                    <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden animate-in fade-in duration-500">
                        <div className="overflow-x-auto p-4">
                            <table className="w-full text-left border-separate border-spacing-y-4 px-6">
                                <thead>
                                    <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                        <th className="px-6 pb-2">Ticket</th>
                                        <th className="px-6 pb-2">Address</th>
                                        <th className="px-6 pb-2">Customer</th>
                                        <th className="px-6 pb-2">Status</th>
                                        <th className="px-6 pb-2 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[...activeDeliveries, ...pickupReady, ...completedDeliveries].map(order => (
                                        <tr key={order._id} className={`transition-colors group ${order.status === 'Delivered' ? 'bg-slate-50/30' : 'bg-slate-50/50 hover:bg-slate-50'}`}>
                                            <td className="px-6 py-5 first:rounded-l-2xl last:rounded-r-2xl font-black text-slate-700">
                                                #{order._id.substring(18).toUpperCase()}
                                            </td>
                                            <td className={`px-6 py-5 font-bold max-w-xs truncate ${order.status === 'Delivered' ? 'text-slate-400' : 'text-slate-600'}`}>
                                                {order.deliveryAddress?.address}
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className={`font-bold ${order.status === 'Delivered' ? 'text-slate-400' : 'text-slate-800'}`}>{order.contactDetails?.name || order.user?.name || 'Guest'}</div>
                                                <div className="text-xs text-slate-400 font-medium">{order.contactDetails?.phone}</div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className={`px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-tighter ${order.status === 'Out for Delivery' ? 'bg-primary/10 text-primary' :
                                                    order.status === 'Delivered' ? 'bg-green-100 text-green-500' :
                                                        'bg-blue-500/10 text-blue-600'
                                                    }`}>
                                                    {order.status === 'Pending' ? 'NEW ORDER' : order.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 last:rounded-r-2xl">
                                                <div className="flex items-center justify-end gap-3">
                                                    {order.status !== 'Delivered' && (
                                                        <a
                                                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(order.deliveryAddress?.address || '')}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="px-4 py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 shadow-lg shadow-slate-900/20 active:scale-95 transition-all flex items-center gap-2"
                                                        >
                                                            <Navigation className="w-3 h-3" /> Start Route
                                                        </a>
                                                    )}
                                                    {order.status === 'Delivered' && (
                                                        <div className="px-4 py-3 text-xs font-black text-slate-300 uppercase tracking-widest cursor-default">
                                                            Completed
                                                        </div>
                                                    )}
                                                    {order.status !== 'Out for Delivery' && (
                                                        <button
                                                            onClick={() => updateStatusHandler(order._id, 'Out for Delivery')}
                                                            className="px-4 py-3 bg-blue-500 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-600 shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
                                                        >
                                                            Pick Up
                                                        </button>
                                                    )}
                                                    {order.status === 'Out for Delivery' && (
                                                        <button
                                                            onClick={() => updateStatusHandler(order._id, 'Delivered')}
                                                            className="px-4 py-3 bg-primary text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-red-600 shadow-lg shadow-primary/20 active:scale-95 transition-all"
                                                        >
                                                            Deliver
                                                        </button>
                                                    )}
                                                    <button onClick={() => openOrderModal(order)} className="p-3 text-slate-400 hover:text-primary transition-colors">
                                                        <Eye className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {completedDeliveries.length === 0 && activeDeliveries.length === 0 && pickupReady.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-12 text-center text-slate-400 font-bold">
                                                No orders found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </main>

            {/* View Order Modal */}
            {showOrderModal && selectedOrder && (
                <Modal
                    title={`Order #${selectedOrder._id.substring(18).toUpperCase()}`}
                    onClose={() => setShowOrderModal(false)}
                >
                    <div className="space-y-8">
                        {/* Customer & Address */}
                        <div className="grid grid-cols-2 gap-6 bg-slate-50 p-6 rounded-3xl border border-slate-100">
                            <div>
                                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Customer</h4>
                                <p className="font-bold text-slate-800 text-lg">{selectedOrder.contactDetails?.name || selectedOrder.user?.name || 'Guest'}</p>
                                <p className="text-sm text-slate-500 font-medium">{selectedOrder.contactDetails?.email || selectedOrder.user?.email}</p>
                                <p className="text-sm text-slate-500 font-medium">{selectedOrder.contactDetails?.phone}</p>
                            </div>
                            <div>
                                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Delivery To</h4>
                                <p className="font-bold text-slate-800 text-lg">{selectedOrder.deliveryAddress?.city || 'Local'}</p>
                                <p className="text-sm text-slate-500 font-medium leading-relaxed">
                                    {selectedOrder.deliveryAddress?.address}
                                </p>
                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedOrder.deliveryAddress?.address || '')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 mt-4 text-xs font-black uppercase tracking-widest text-primary hover:underline"
                                >
                                    <Navigation className="w-3 h-3" /> Start Route / Map
                                </a>
                            </div>
                        </div>

                        {/* Order Items */}
                        <div>
                            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Ordered Items</h4>
                            <div className="space-y-3">
                                {selectedOrder.orderItems.map((item, idx) => (
                                    <div key={idx} className="flex flex-col p-4 bg-white border border-slate-100 rounded-2xl shadow-sm gap-2">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center font-black text-primary text-sm">
                                                    {item.qty}x
                                                </div>
                                                <span className="font-bold text-slate-700">{item.name}</span>
                                            </div>
                                            <span className="font-bold text-slate-900">${(item.price * item.qty).toFixed(2)}</span>
                                        </div>
                                        {(item.selectedSize || item.selectedToppings?.length > 0) && (
                                            <div className="flex flex-wrap gap-2 pl-14">
                                                {item.selectedSize && (
                                                    <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded-md font-bold uppercase">
                                                        {item.selectedSize}
                                                    </span>
                                                )}
                                                {item.selectedToppings?.map((topping, i) => (
                                                    <span key={i} className="text-[10px] bg-primary/5 text-primary px-2 py-1 rounded-md font-bold uppercase">
                                                        +{topping}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Summary */}
                        <div className="border-t border-slate-200 pt-6 flex flex-col gap-2">
                            <div className="flex justify-between items-center text-slate-500">
                                <span className="text-sm font-bold">Special Instructions</span>
                                <span className="font-bold italic">{selectedOrder.specialInstructions || 'None'}</span>
                            </div>
                            <div className="flex justify-between items-center mt-4 text-2xl font-black text-slate-900">
                                <span>Total</span>
                                <span>${selectedOrder.totalPrice.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
};

const StatusCount = ({ label, count, color }) => (
    <div className="bg-white px-6 py-4 rounded-[1.5rem] shadow-xl shadow-slate-200/50 flex flex-col items-end">
        <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase">{label}</span>
        <span className={`text-2xl font-black text-slate-900 flex items-center gap-2`}>
            {count} <div className={`w-2 h-2 rounded-full ${color}`}></div>
        </span>
    </div>
);

const StatusBtn = ({ label, color, onClick }) => {
    const colors = {
        blue: 'bg-blue-500/10 text-blue-600 hover:bg-blue-500 hover:text-white',
        amber: 'bg-amber-500/10 text-amber-600 hover:bg-amber-500 hover:text-white',
        green: 'bg-green-500/10 text-green-600 hover:bg-green-500 hover:text-white'
    };
    return (
        <button onClick={onClick} className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm hover:shadow-lg ${colors[color]}`}>
            {label}
        </button>
    );
};

const DeliveryCard = ({ order, updateStatus, status, accent, onView }) => (
    <div className={`bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/40 border-2 border-transparent transition-all group overflow-hidden`}>
        <div className="p-8 space-y-6">
            <div className="flex justify-between items-start">
                <div className="space-y-1">
                    <p className="text-[10px] font-black tracking-widest text-slate-400 uppercase italic">Ticket #{order._id.substring(18).toUpperCase()}</p>
                    <h4 className="text-xl font-black text-slate-800 truncate">{order.deliveryAddress?.address || 'No Address'}</h4>
                </div>
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black text-white ${accent === 'primary' ? 'bg-primary' : 'bg-blue-500'}`}>
                    {status}
                </span>
            </div>

            <div className="flex items-center gap-8 py-4 border-y border-slate-50">
                <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-slate-400" />
                    <span className="text-sm font-bold text-slate-600">{new Date(order.createdAt).toLocaleTimeString()}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Package className="w-5 h-5 text-slate-400" />
                    <span className="text-sm font-bold text-slate-600">{order.orderItems.length} packs</span>
                </div>
                <button onClick={onView} className="ml-auto flex items-center gap-2 text-xs font-black text-primary hover:underline">
                    <Eye className="w-4 h-4" /> View Details
                </button>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl space-y-3">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="bg-white p-2 rounded-xl shadow-sm">
                            <User className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <p className="font-black text-slate-800">{order.contactDetails?.name || order.user?.name || 'Customer'}</p>
                            <p className="text-[10px] font-bold text-slate-400">{order.contactDetails?.phone}</p>
                        </div>
                    </div>
                    {order.contactDetails?.phone && (
                        <a href={`tel:${order.contactDetails.phone}`} className="p-3 bg-white rounded-full text-blue-500 hover:bg-blue-500 hover:text-white transition-colors input-cursor-pointer">
                            <Phone className="w-4 h-4" />
                        </a>
                    )}
                </div>
                <div className="flex items-center gap-3 text-slate-500">
                    <MapPin className="w-5 h-5" />
                    <p className="text-xs font-bold font-mono truncate">{order.deliveryAddress?.address || order.user?.address || 'View details on map...'}</p>
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex gap-2">
                    <StatusBtn label="Pick Up" color="amber" onClick={() => updateStatus('Out for Delivery')} />
                    <StatusBtn label="Deliver" color="green" onClick={() => updateStatus('Delivered')} />
                </div>
                <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(order.deliveryAddress?.address || '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 bg-slate-900 text-white rounded-[1.5rem] font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10"
                >
                    <Navigation className="w-4 h-4" /> Start Route
                </a>
            </div>
        </div>
    </div>
);

const Modal = ({ title, onClose, children }) => (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[200] p-6">
        <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b flex items-center justify-between">
                <h3 className="text-2xl font-black text-slate-800">{title}</h3>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                    <X className="w-6 h-6" />
                </button>
            </div>
            <div className="p-8 overflow-y-auto flex-1">
                {children}
            </div>
            <div className="p-8 border-t bg-slate-50 flex gap-4">
                <button onClick={onClose} className="w-full py-4 font-black transition-colors rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-700">Close</button>
            </div>
        </div>
    </div>
);

export default DeliveryDashboard;
