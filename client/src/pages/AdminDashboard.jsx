import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import {
    Loader, Trash2, LayoutDashboard, ShoppingBag, UtensilsCrossed,
    LogOut, Menu as MenuIcon, X, User, Users, Package, Plus, Edit, Eye,
    TrendingUp, CheckCircle, Clock, DollarSign
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import ImageUpload from '../components/ImageUpload';

const AdminDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [menuItems, setMenuItems] = useState([]);
    const [users, setUsers] = useState([]);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [loading, setLoading] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(true);

    // Modals
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showViewModal, setShowViewModal] = useState(false);
    const [showOrderModal, setShowOrderModal] = useState(false);
    const [showUserModal, setShowUserModal] = useState(false);
    const [showCategoryModal, setShowCategoryModal] = useState(false);

    // Item States
    const [selectedItem, setSelectedItem] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [newItem, setNewItem] = useState({
        name: '',
        description: '',
        price: '',
        category: 'Pizza',
        imageUrl: '',
        isAvailable: true,
        sizes: [],
        toppings: []
    });
    const [newUser, setNewUser] = useState({
        name: '',
        email: '',
        password: '',
        role: 'delivery',
        staffPin: ''
    });
    const [selectedUser, setSelectedUser] = useState(null);
    const [showEditUserModal, setShowEditUserModal] = useState(false);
    const [categories, setCategories] = useState([]);
    const [newCategory, setNewCategory] = useState('');

    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const config = {
        headers: {
            Authorization: `Bearer ${user?.token}`,
        },
    };

    const fetchData = async () => {
        setLoading(true);
        try {
            const ordersRes = await axios.get('http://localhost:5000/api/orders', config);
            const menuRes = await axios.get('http://localhost:5000/api/menu');
            const usersRes = await axios.get('http://localhost:5000/api/users', config);
            const categoriesRes = await axios.get('http://localhost:5000/api/categories');
            setOrders(ordersRes.data);
            setMenuItems(menuRes.data);
            setUsers(usersRes.data);
            setCategories(categoriesRes.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching data', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/login');
            return;
        }
        fetchData();
    }, [user, navigate]);

    const updateStatusHandler = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/orders/${id}/status`, { status }, config);
            fetchData();
        } catch (error) {
            console.error('Error updating status', error);
        }
    };

    const deleteMenuHandler = async (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            try {
                await axios.delete(`http://localhost:5000/api/menu/${id}`, config);
                fetchData();
                alert('Item deleted successfully');
            } catch (error) {
                console.error('Error deleting item', error);
                alert('Failed to delete item');
            }
        }
    };

    const deleteUserHandler = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await axios.delete(`http://localhost:5000/api/users/${id}`, config);
                fetchData();
                alert('User deleted successfully');
            } catch (error) {
                console.error('Error deleting user', error);
                alert('Failed to delete user');
            }
        }
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/users', newUser, config);
            setNewUser({ name: '', email: '', password: '', role: 'delivery', staffPin: '' });
            setShowUserModal(false);
            fetchData();
            alert('User created successfully!');
        } catch (error) {
            console.error('Error creating user', error);
            alert(error.response?.data?.message || 'Failed to create user');
        }
    };

    const handleUpdateUser = async (e) => {
        e.preventDefault();
        try {
            const updateData = {
                name: selectedUser.name,
                email: selectedUser.email,
                role: selectedUser.role,
                status: selectedUser.status
            };
            if (selectedUser.password) {
                updateData.password = selectedUser.password;
            }
            await axios.put(`http://localhost:5000/api/users/${selectedUser._id}`, updateData, config);
            setShowEditUserModal(false);
            setSelectedUser(null);
            fetchData();
            alert('User updated successfully!');
        } catch (error) {
            console.error('Error updating user', error);
            alert(error.response?.data?.message || 'Failed to update user');
        }
    };

    const toggleUserStatus = async (userToUpdate) => {
        const newStatus = userToUpdate.status === 'active' ? 'suspended' : 'active';
        if (window.confirm(`Are you sure you want to ${newStatus === 'active' ? 'activate' : 'suspend'} this user?`)) {
            try {
                await axios.put(`http://localhost:5000/api/users/${userToUpdate._id}`, {
                    status: newStatus
                }, config);
                fetchData();
                alert(`User ${newStatus === 'active' ? 'activated' : 'suspended'} successfully`);
            } catch (error) {
                console.error('Error toggling status', error);
                alert('Failed to update user status');
            }
        }
    };

    const openEditUserModal = (user) => {
        setSelectedUser({ ...user, password: '' });
        setShowEditUserModal(true);
    };


    const handleAddItem = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/menu', {
                ...newItem,
                price: parseFloat(newItem.price),
                sizes: newItem.sizes.map(s => ({ ...s, price: parseFloat(s.price) })),
                toppings: newItem.toppings.map(t => ({ ...t, price: parseFloat(t.price) }))
            }, config);

            setNewItem({
                name: '',
                description: '',
                price: '',
                category: 'Pizza',
                imageUrl: '',
                isAvailable: true,
                sizes: [],
                toppings: []
            });
            setShowAddModal(false);
            fetchData();
            alert('Menu item added successfully!');
        } catch (error) {
            console.error('Error adding item', error);
            alert('Failed to add menu item');
        }
    };

    const handleUpdateItem = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:5000/api/menu/${selectedItem._id}`, {
                ...selectedItem,
                price: parseFloat(selectedItem.price),
                sizes: selectedItem.sizes.map(s => ({ ...s, price: parseFloat(s.price) })),
                toppings: selectedItem.toppings.map(t => ({ ...t, price: parseFloat(t.price) }))
            }, config);

            setShowEditModal(false);
            setSelectedItem(null);
            fetchData();
            alert('Menu item updated successfully!');
        } catch (error) {
            console.error('Error updating item', error);
            alert('Failed to update menu item');
        }
    };

    const openEditModal = (item) => {
        setSelectedItem({
            ...item,
            sizes: item.sizes || [],
            toppings: item.toppings || []
        });
        setShowEditModal(true);
    };

    const openViewModal = (item) => {
        setSelectedItem(item);
        setShowViewModal(true);
    };

    const handleCreateCategory = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/categories', { name: newCategory }, config);
            setNewCategory('');
            setShowCategoryModal(false);
            fetchData();
            alert('Category created successfully!');
        } catch (error) {
            console.error('Error creating category', error);
            alert(error.response?.data?.message || 'Failed to create category');
        }
    };

    const deleteCategoryHandler = async (id) => {
        if (window.confirm('Are you sure you want to delete this category?')) {
            try {
                await axios.delete(`http://localhost:5000/api/categories/${id}`, config);
                fetchData();
                alert('Category deleted successfully');
            } catch (error) {
                console.error('Error deleting category', error);
                alert('Failed to delete category');
            }
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const openOrderModal = (order) => {
        setSelectedOrder(order);
        setShowOrderModal(true);
    };

    // Calculate stats
    const totalRevenue = orders.reduce((acc, order) => acc + order.totalPrice, 0);
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;
    const completedOrders = orders.filter(o => o.status === 'Delivered').length;

    // Group menu items by category

    if (loading || !user) return (
        <div className="flex justify-center items-center h-screen bg-gray-50">
            <div className="flex flex-col items-center gap-4">
                <Loader className="w-12 h-12 animate-spin text-primary" />
                <p className="text-gray-500 font-medium">Loading Dashboard...</p>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* --- Modals Section --- */}

            {/* Add Item Modal */}
            {showAddModal && (
                <Modal
                    title="Add New Menu Item"
                    onClose={() => setShowAddModal(false)}
                    onSubmit={handleAddItem}
                >
                    <ItemForm
                        item={newItem}
                        setItem={setNewItem}
                        buttonText="Create Item"
                        categories={categories}
                        onAddCategory={() => setShowCategoryModal(true)}
                    />
                </Modal>
            )}

            {/* Edit Item Modal */}
            {showEditModal && (
                <Modal
                    title={`Edit ${selectedItem.name}`}
                    onClose={() => setShowEditModal(false)}
                    onSubmit={handleUpdateItem}
                >
                    <ItemForm
                        item={selectedItem}
                        setItem={setSelectedItem}
                        buttonText="Update Item"
                        categories={categories}
                        onAddCategory={() => setShowCategoryModal(true)}
                    />
                </Modal>
            )}

            {/* View Item Modal */}
            {showViewModal && (
                <Modal
                    title="Menu Item Details"
                    onClose={() => setShowViewModal(false)}
                    isViewOnly
                >
                    <div className="space-y-6">
                        <img
                            src={selectedItem.imageUrl}
                            alt={selectedItem.name}
                            className="w-full h-64 object-cover rounded-xl shadow-md"
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h4 className="text-sm text-gray-500 uppercase tracking-wider font-bold">Name</h4>
                                <p className="text-lg font-semibold">{selectedItem.name}</p>
                            </div>
                            <div>
                                <h4 className="text-sm text-gray-500 uppercase tracking-wider font-bold">Price</h4>
                                <p className="text-lg font-bold text-primary">${selectedItem.price.toFixed(2)}</p>
                            </div>
                            <div>
                                <h4 className="text-sm text-gray-500 uppercase tracking-wider font-bold">Category</h4>
                                <p className="text-lg font-medium">{selectedItem.category}</p>
                            </div>
                            <div>
                                <h4 className="text-sm text-gray-500 uppercase tracking-wider font-bold">Status</h4>
                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${selectedItem.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {selectedItem.isAvailable ? 'Available' : 'Sold Out'}
                                </span>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-sm text-gray-500 uppercase tracking-wider font-bold">Description</h4>
                            <p className="text-gray-700 mt-2 leading-relaxed">{selectedItem.description}</p>
                        </div>

                        {selectedItem.sizes?.length > 0 && (
                            <div>
                                <h4 className="text-sm text-gray-500 uppercase tracking-wider font-bold mb-3">Available Sizes</h4>
                                <div className="grid grid-cols-3 gap-3">
                                    {selectedItem.sizes.map((s, idx) => (
                                        <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                            <p className="font-bold text-slate-700">{s.name}</p>
                                            <p className="text-primary font-black text-sm">${s.price.toFixed(2)}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {selectedItem.toppings?.length > 0 && (
                            <div>
                                <h4 className="text-sm text-gray-500 uppercase tracking-wider font-bold mb-3">Extras / Toppings</h4>
                                <div className="flex flex-wrap gap-2">
                                    {selectedItem.toppings.map((t, idx) => (
                                        <span key={idx} className="bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-bold border border-primary/20">
                                            {t.name} (+$ {t.price.toFixed(2)})
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </Modal>
            )}

            {/* View Order Modal */}
            {showOrderModal && selectedOrder && (
                <Modal
                    title={`Order #${selectedOrder._id.substring(18).toUpperCase()}`}
                    onClose={() => setShowOrderModal(false)}
                    isViewOnly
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
                                    className="inline-flex items-center gap-2 mt-2 text-[10px] font-black uppercase tracking-widest text-primary hover:underline"
                                >
                                    Start Route / Map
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
                                                    <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-md font-black uppercase">
                                                        Size: {item.selectedSize}
                                                    </span>
                                                )}
                                                {item.selectedToppings?.map((topping, i) => (
                                                    <span key={i} className="text-[10px] bg-yellow-500/10 text-yellow-600 px-2 py-1 rounded-md font-black uppercase">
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
                                <span className="text-sm font-bold">Payment Method</span>
                                <span className="font-bold">{selectedOrder.paymentMethod}</span>
                            </div>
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

            {/* Add User Modal */}
            {showUserModal && (
                <Modal
                    title="Add New Staff"
                    onClose={() => setShowUserModal(false)}
                    onSubmit={handleCreateUser}
                >
                    <div className="space-y-6">
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Full Name</label>
                            <input
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-primary outline-none transition-all font-bold"
                                type="text"
                                placeholder="John Doe"
                                value={newUser.name}
                                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Email Address</label>
                            <input
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-primary outline-none transition-all font-bold"
                                type="email"
                                placeholder="john@example.com"
                                value={newUser.email}
                                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Password</label>
                            <input
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-primary outline-none transition-all font-bold"
                                type="password"
                                placeholder="••••••••"
                                value={newUser.password}
                                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Staff Login PIN (6-digits)</label>
                            <input
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-primary outline-none transition-all font-bold"
                                type="text"
                                maxLength="6"
                                placeholder="123456"
                                value={newUser.staffPin}
                                onChange={(e) => setNewUser({ ...newUser, staffPin: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Role</label>
                            <div className="grid grid-cols-2 gap-3">
                                {['delivery', 'admin'].map(role => (
                                    <button
                                        key={role}
                                        type="button"
                                        onClick={() => setNewUser({ ...newUser, role })}
                                        className={`py-3 rounded-xl font-bold border-2 transition-all capitalize ${newUser.role === role
                                            ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                                            : 'bg-slate-50 border-slate-100 text-slate-400 hover:border-slate-200'
                                            }`}
                                    >
                                        {role}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </Modal>
            )}

            {/* Edit User Modal */}
            {showEditUserModal && selectedUser && (
                <Modal
                    title={`Edit ${selectedUser.name}`}
                    onClose={() => {
                        setShowEditUserModal(false);
                        setSelectedUser(null);
                    }}
                    onSubmit={handleUpdateUser}
                >
                    <div className="space-y-6">
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Full Name</label>
                            <input
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-primary outline-none transition-all font-bold"
                                type="text"
                                value={selectedUser.name}
                                onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Email Address</label>
                            <input
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-primary outline-none transition-all font-bold"
                                type="email"
                                value={selectedUser.email}
                                onChange={(e) => setSelectedUser({ ...selectedUser, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Role</label>
                            <div className="grid grid-cols-3 gap-3">
                                {['customer', 'delivery', 'admin'].map(role => (
                                    <button
                                        key={role}
                                        type="button"
                                        onClick={() => setSelectedUser({ ...selectedUser, role })}
                                        className={`py-3 rounded-xl font-bold border-2 transition-all capitalize ${selectedUser.role === role
                                            ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                                            : 'bg-slate-50 border-slate-100 text-slate-400 hover:border-slate-200'
                                            }`}
                                    >
                                        {role}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Status</label>
                            <div className="grid grid-cols-2 gap-3">
                                {['active', 'suspended'].map(status => (
                                    <button
                                        key={status}
                                        type="button"
                                        onClick={() => setSelectedUser({ ...selectedUser, status })}
                                        className={`py-3 rounded-xl font-bold border-2 transition-all capitalize ${selectedUser.status === status
                                            ? status === 'active' ? 'bg-green-500 text-white border-green-500 shadow-lg shadow-green-500/20' : 'bg-red-500 text-white border-red-500 shadow-lg shadow-red-500/20'
                                            : 'bg-slate-50 border-slate-100 text-slate-400 hover:border-slate-200'
                                            }`}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Change Password (Leave blank to keep current)</label>
                            <input
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-primary outline-none transition-all font-bold"
                                type="password"
                                placeholder="••••••••"
                                value={selectedUser.password}
                                onChange={(e) => setSelectedUser({ ...selectedUser, password: e.target.value })}
                            />
                        </div>
                    </div>
                </Modal>
            )}

            {/* Add Category Modal */}
            {showCategoryModal && (
                <Modal
                    title="Add New Category"
                    onClose={() => setShowCategoryModal(false)}
                    onSubmit={handleCreateCategory}
                >
                    <div className="space-y-6">
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Category Name</label>
                            <input
                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-primary outline-none transition-all font-bold"
                                type="text"
                                placeholder="e.g. Mexican, Breakfast, etc."
                                value={newCategory}
                                onChange={(e) => setNewCategory(e.target.value)}
                            />
                        </div>
                    </div>
                </Modal>
            )}

            {/* --- Sidebar Section (FIXED) --- */}
            <aside className={`${sidebarOpen ? 'w-72' : 'w-24'} fixed h-full bg-slate-900 text-white transition-all duration-300 flex flex-col z-[100] shadow-2xl overflow-hidden`}>
                <div className="p-8 border-b border-slate-800 flex items-center justify-between overflow-hidden">
                    <div className={`flex items-center gap-3 transition-opacity duration-300 ${!sidebarOpen && 'opacity-0'}`}>
                        <div className="bg-primary p-2 rounded-lg">
                            <UtensilsCrossed className="w-6 h-6" />
                        </div>
                        <h1 className="text-xl font-black bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">FOMS ADMIN</h1>
                    </div>
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
                        {sidebarOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
                    </button>
                </div>

                <div className="p-6 border-b border-slate-800">
                    <Link to="/profile" className="flex items-center gap-4 bg-slate-800 p-4 rounded-2xl hover:bg-slate-700 transition-colors">
                        <div className="bg-primary/20 p-2 rounded-xl text-primary">
                            <User className="w-6 h-6" />
                        </div>
                        {sidebarOpen && (
                            <div className="overflow-hidden">
                                <p className="font-bold text-sm truncate">{user.name}</p>
                                <p className="text-[10px] text-primary uppercase font-black tracking-widest">{user.role}</p>
                            </div>
                        )}
                    </Link>
                </div>

                <nav className="flex-1 p-6 space-y-3">
                    <SidebarLink
                        active={activeTab === 'dashboard'}
                        icon={<LayoutDashboard />}
                        label="Overview"
                        isOpen={sidebarOpen}
                        onClick={() => setActiveTab('dashboard')}
                    />
                    <SidebarLink
                        active={activeTab === 'orders'}
                        icon={<ShoppingBag />}
                        label="Orders"
                        isOpen={sidebarOpen}
                        badge={pendingOrders}
                        onClick={() => setActiveTab('orders')}
                    />
                    <SidebarLink
                        active={activeTab === 'menu'}
                        icon={<UtensilsCrossed />}
                        label="Menu Items"
                        isOpen={sidebarOpen}
                        onClick={() => setActiveTab('menu')}
                    />
                    <SidebarLink
                        active={activeTab === 'users'}
                        icon={<Users />}
                        label="Staff & Users"
                        isOpen={sidebarOpen}
                        onClick={() => setActiveTab('users')}
                    />
                    <SidebarLink
                        active={activeTab === 'categories'}
                        icon={<LayoutDashboard />}
                        label="Categories"
                        isOpen={sidebarOpen}
                        onClick={() => setActiveTab('categories')}
                    />
                </nav>

                <div className="p-6 border-t border-slate-800">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-red-500/10 text-red-400 font-bold transition-all hover:translate-x-1"
                    >
                        <LogOut className="w-6 h-6" />
                        {sidebarOpen && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* --- Main Content Section (OFFSET FOR FIXED SIDEBAR) --- */}
            <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-72' : 'ml-24'} p-10`}>
                <header className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-4xl font-black text-slate-800">
                            {activeTab === 'dashboard' && 'Dashboard Overview'}
                            {activeTab === 'orders' && 'Order Management'}
                            {activeTab === 'menu' && 'Menu Management'}
                            {activeTab === 'users' && 'User Management'}
                            {activeTab === 'categories' && 'Category Management'}
                        </h2>
                        <p className="text-slate-400 mt-2 font-medium">Managing your restaurant at a glance</p>
                    </div>
                    {activeTab === 'menu' && (
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="bg-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-lg shadow-primary/30 hover:bg-red-600 transition-all hover:scale-105 active:scale-95"
                        >
                            <Plus className="w-6 h-6" />
                            New Menu Item
                        </button>
                    )}
                    {activeTab === 'categories' && (
                        <button
                            onClick={() => setShowCategoryModal(true)}
                            className="bg-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-lg shadow-primary/30 hover:bg-red-600 transition-all hover:scale-105 active:scale-95"
                        >
                            <Plus className="w-6 h-6" />
                            Add Category
                        </button>
                    )}
                </header>

                {activeTab === 'dashboard' && (
                    <div className="space-y-12 animate-in fade-in duration-500">
                        {/* Stats Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <StatCard
                                label="Total Revenue"
                                value={`$${totalRevenue.toFixed(2)}`}
                                icon={<DollarSign />}
                                color="emerald"
                                trend="+12% from last month"
                            />
                            <StatCard
                                label="Total Orders"
                                value={orders.length}
                                icon={<TrendingUp />}
                                color="blue"
                                trend="+5.4% growth"
                            />
                            <StatCard
                                label="Pending"
                                value={pendingOrders}
                                icon={<Clock />}
                                color="amber"
                                trend="Needs action"
                            />
                            <StatCard
                                label="Completed"
                                value={completedOrders}
                                icon={<CheckCircle />}
                                color="purple"
                                trend="High efficiency"
                            />
                        </div>

                        {/* Recent Activity */}
                        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-2xl font-black flex items-center gap-3">
                                    <Package className="w-6 h-6 text-primary" />
                                    Latest Incoming Orders
                                </h3>
                                <button className="text-primary font-bold text-sm hover:underline" onClick={() => setActiveTab('orders')}>View all</button>
                            </div>
                            <div className="space-y-4">
                                {orders.slice(0, 5).map(order => (
                                    <div key={order._id} className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-transparent hover:border-slate-200 transition-all group">
                                        <div className="flex items-center gap-5">
                                            <div className="bg-white p-4 rounded-2xl shadow-sm group-hover:shadow-md transition-shadow">
                                                <ShoppingBag className="w-6 h-6 text-slate-400" />
                                            </div>
                                            <div>
                                                <p className="font-black text-slate-800">Order #{order._id.substring(18).toUpperCase()}</p>
                                                <p className="text-xs text-slate-400 font-bold">{new Date(order.createdAt).toLocaleTimeString()} - {order.user?.name}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xl font-black text-slate-800">${order.totalPrice.toFixed(2)}</p>
                                            <span className={`text-[10px] font-black uppercase tracking-tighter px-3 py-1 rounded-full ${order.status === 'Delivered' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'orders' && (
                    <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden animate-in fade-in duration-500">
                        <div className="overflow-x-auto p-4">
                            <table className="w-full text-left border-separate border-spacing-y-4 px-6">
                                <thead>
                                    <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                        <th className="px-6 pb-2">Order ID</th>
                                        <th className="px-6 pb-2">Customer</th>
                                        <th className="px-6 pb-2">Date</th>
                                        <th className="px-6 pb-2">Price</th>
                                        <th className="px-6 pb-2">Status</th>
                                        <th className="px-6 pb-2 text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map(order => (
                                        <tr key={order._id} className="bg-slate-50/50 hover:bg-slate-50 transition-colors group">
                                            <td className="px-6 py-5 first:rounded-l-2xl last:rounded-r-2xl font-black text-slate-700">#{order._id.substring(18).toUpperCase()}</td>
                                            <td className="px-6 py-5 font-bold text-slate-600">
                                                <div>{order.contactDetails?.name || order.user?.name || 'Guest'}</div>
                                                <div className="text-[10px] text-slate-400 uppercase tracking-wider">{order.contactDetails?.phone}</div>
                                            </td>
                                            <td className="px-6 py-5 text-sm text-slate-400">{new Date(order.createdAt).toLocaleDateString()}</td>
                                            <td className="px-6 py-5 font-black text-primary">${order.totalPrice.toFixed(2)}</td>
                                            <td className="px-6 py-5">
                                                <span className={`px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-tighter ${order.status === 'Delivered' ? 'bg-green-500/10 text-green-600' :
                                                    order.status === 'Pending' ? 'bg-amber-500/10 text-amber-600' : 'bg-blue-500/10 text-blue-600'
                                                    }`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 last:rounded-r-2xl">
                                                <div className="flex flex-col gap-2">
                                                    {order.status !== 'Delivered' && (
                                                        <div className="flex gap-2 justify-start">
                                                            <StatusBtn label="Prep" color="blue" onClick={() => updateStatusHandler(order._id, 'Preparing')} />
                                                            <StatusBtn label="Send" color="amber" onClick={() => updateStatusHandler(order._id, 'Out for Delivery')} />
                                                            <StatusBtn label="Done" color="green" onClick={() => updateStatusHandler(order._id, 'Delivered')} />
                                                        </div>
                                                    )}
                                                    <div className="flex items-center gap-4 mt-2">
                                                        <button onClick={() => openOrderModal(order)} className="text-xs font-bold text-slate-400 hover:text-primary flex items-center gap-1">
                                                            <Eye className="w-3 h-3" /> Details
                                                        </button>
                                                        <a
                                                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(order.deliveryAddress?.address || '')}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-xs font-bold text-slate-400 hover:text-blue-500 flex items-center gap-1"
                                                            title="View on Google Maps"
                                                        >
                                                            <Clock className="w-3 h-3" /> Map
                                                        </a>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'menu' && (
                    <div className="space-y-16 animate-in fade-in duration-500">
                        {categories.map(cat => {
                            const itemsInCategory = menuItems.filter(item => item.category === cat.name);
                            if (itemsInCategory.length === 0) return null;

                            return (
                                <section key={cat._id}>
                                    <div className="flex items-center gap-6 mb-8 group">
                                        <h3 className="text-3xl font-black text-slate-800">{cat.name}</h3>
                                        <div className="h-0.5 bg-slate-200 flex-1 group-hover:bg-primary transition-colors"></div>
                                        <span className="text-sm font-black text-slate-400 bg-slate-100 px-4 py-1 rounded-full">{itemsInCategory.length} Items</span>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                        {itemsInCategory.map(item => (
                                            <div key={item._id} className="bg-white rounded-[2rem] border-2 border-slate-50 overflow-hidden hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all group flex flex-col h-full">
                                                <div className="relative h-48 overflow-hidden">
                                                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-lg">
                                                        <span className="text-sm font-black text-primary">${item.price.toFixed(2)}</span>
                                                    </div>
                                                    {!item.isAvailable && (
                                                        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center">
                                                            <span className="text-white font-black uppercase tracking-widest text-xs border-2 border-white px-4 py-2">Sold Out</span>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="p-6 flex flex-col flex-1">
                                                    <h4 className="font-black text-slate-800 text-xl mb-2 flex-grow">{item.name}</h4>
                                                    <p className="text-slate-400 text-sm font-medium line-clamp-2 mb-6">{item.description}</p>
                                                    <div className="grid grid-cols-3 gap-3">
                                                        <ActionBtn icon={<Eye />} color="slate" onClick={() => openViewModal(item)} />
                                                        <ActionBtn icon={<Edit />} color="blue" onClick={() => openEditModal(item)} />
                                                        <ActionBtn icon={<Trash2 />} color="red" onClick={() => deleteMenuHandler(item._id)} />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            );
                        })}
                    </div>
                )}

                {activeTab === 'categories' && (
                    <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden animate-in fade-in duration-500">
                        <div className="overflow-x-auto p-4">
                            <table className="w-full text-left border-separate border-spacing-y-4 px-6">
                                <thead>
                                    <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                        <th className="px-6 pb-2">Category Name</th>
                                        <th className="px-6 pb-2">Created At</th>
                                        <th className="px-6 pb-2 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {categories.map(cat => (
                                        <tr key={cat._id} className="bg-slate-50/50 hover:bg-slate-50 transition-colors group">
                                            <td className="px-6 py-5 first:rounded-l-2xl last:rounded-r-2xl font-black text-slate-700">
                                                {cat.name}
                                            </td>
                                            <td className="px-6 py-5 text-sm text-slate-400">
                                                {new Date(cat.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-5 last:rounded-r-2xl text-right">
                                                <ActionBtn icon={<Trash2 />} color="red" onClick={() => deleteCategoryHandler(cat._id)} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'users' && (
                    <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden animate-in fade-in duration-500">
                        <div className="overflow-x-auto p-4">
                            <table className="w-full text-left border-separate border-spacing-y-4 px-6">
                                <thead>
                                    <tr className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                        <th className="px-6 pb-2">Name</th>
                                        <th className="px-6 pb-2">Email</th>
                                        <th className="px-6 pb-2">Role</th>
                                        <th className="px-6 pb-2">Status</th>
                                        <th className="px-6 pb-2 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(u => (
                                        <tr key={u._id} className="bg-slate-50/50 hover:bg-slate-50 transition-colors group">
                                            <td className="px-6 py-5 first:rounded-l-2xl last:rounded-r-2xl font-black text-slate-700 flex items-center gap-3">
                                                <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-500">
                                                    <User className="w-5 h-5" />
                                                </div>
                                                {u.name}
                                            </td>
                                            <td className="px-6 py-5 font-bold text-slate-600">{u.email}</td>
                                            <td className="px-6 py-5">
                                                <span className={`px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-tighter ${u.role === 'admin' ? 'bg-purple-500/10 text-purple-600' :
                                                    u.role === 'delivery' ? 'bg-blue-500/10 text-blue-600' :
                                                        'bg-slate-500/10 text-slate-600'
                                                    }`}>
                                                    {u.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className={`px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-tighter ${u.status === 'active' ? 'bg-green-500/10 text-green-600' : 'bg-red-500/10 text-red-600'
                                                    }`}>
                                                    {u.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5 last:rounded-r-2xl text-right">
                                                {u._id !== user._id && (
                                                    <div className="flex justify-end gap-2">
                                                        <ActionBtn
                                                            icon={<Clock className="w-5 h-5" />}
                                                            color={u.status === 'active' ? 'red' : 'green'}
                                                            onClick={() => toggleUserStatus(u)}
                                                            title={u.status === 'active' ? 'Suspend User' : 'Activate User'}
                                                        />
                                                        <ActionBtn icon={<Edit />} color="blue" onClick={() => openEditUserModal(u)} />
                                                        <ActionBtn icon={<Trash2 />} color="red" onClick={() => deleteUserHandler(u._id)} />
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

// --- Sub-Components ---

const SidebarLink = ({ active, icon, label, isOpen, onClick, badge }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${active
            ? 'bg-primary text-white shadow-lg shadow-primary/20'
            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
    >
        <div className="w-6 h-6 shrink-0">{icon}</div>
        {isOpen && (
            <div className="flex-1 flex justify-between items-center whitespace-nowrap overflow-hidden">
                <span className="font-bold text-sm tracking-tight">{label}</span>
                {badge > 0 && (
                    <span className="bg-red-500 text-[10px] px-2 py-0.5 rounded-full text-white font-black animate-pulse">
                        {badge}
                    </span>
                )}
            </div>
        )}
    </button>
);

const StatCard = ({ label, value, icon, color, trend }) => {
    const colors = {
        emerald: 'bg-emerald-500/10 text-emerald-600',
        blue: 'bg-blue-500/10 text-blue-600',
        amber: 'bg-amber-500/10 text-amber-600',
        purple: 'bg-purple-500/10 text-purple-600'
    };

    return (
        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 hover:translate-y-[-5px] transition-transform">
            <div className="flex items-center justify-between mb-6">
                <div className={`${colors[color]} p-4 rounded-2xl`}>
                    <div className="w-6 h-6">{icon}</div>
                </div>
                <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{label}</div>
            </div>
            <div className="text-3xl font-black text-slate-800 mb-2">{value}</div>
            <p className="text-xs font-bold text-slate-400">{trend}</p>
        </div>
    );
};

const ActionBtn = ({ icon, color, onClick }) => {
    const colors = {
        slate: 'bg-slate-100 text-slate-500 hover:bg-slate-200',
        blue: 'bg-blue-500/10 text-blue-600 hover:bg-blue-500 hover:text-white',
        red: 'bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white',
        green: 'bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white'
    };
    return (
        <button onClick={onClick} className={`p-3 rounded-2xl transition-all duration-300 flex items-center justify-center ${colors[color]}`}>
            <div className="w-5 h-5">{icon}</div>
        </button>
    );
};

const StatusBtn = ({ label, color, onClick }) => {
    const colors = {
        blue: 'text-blue-500 hover:bg-blue-500',
        amber: 'text-amber-500 hover:bg-amber-500',
        green: 'text-green-500 hover:bg-green-500'
    };
    return (
        <button onClick={onClick} className={`px-2 py-1 rounded-lg border border-current text-[10px] font-black uppercase transition-all hover:text-white ${colors[color]}`}>
            {label}
        </button>
    );
};

const Modal = ({ title, onClose, onSubmit, children, isViewOnly }) => (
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
            {!isViewOnly && (
                <div className="p-8 border-t bg-slate-50 flex gap-4">
                    <button onClick={onClose} className="flex-1 py-4 font-black transition-colors rounded-2xl hover:bg-slate-200">Cancel</button>
                    <button onClick={onSubmit} className="flex-1 py-4 bg-primary text-white font-black rounded-2xl shadow-lg shadow-primary/20 hover:bg-red-600 transition-all">Submit</button>
                </div>
            )}
        </div>
    </div>
);

const ItemForm = ({ item, setItem, categories, onAddCategory }) => {
    const addSize = () => {
        setItem({
            ...item,
            sizes: [...item.sizes, { name: '', price: '' }]
        });
    };

    const removeSize = (index) => {
        const newSizes = item.sizes.filter((_, i) => i !== index);
        setItem({ ...item, sizes: newSizes });
    };

    const updateSize = (index, field, value) => {
        const newSizes = [...item.sizes];
        newSizes[index][field] = field === 'price' ? value : value;
        setItem({ ...item, sizes: newSizes });
    };

    const addTopping = () => {
        setItem({
            ...item,
            toppings: [...item.toppings, { name: '', price: '' }]
        });
    };

    const removeTopping = (index) => {
        const newToppings = item.toppings.filter((_, i) => i !== index);
        setItem({ ...item, toppings: newToppings });
    };

    const updateTopping = (index, field, value) => {
        const newToppings = [...item.toppings];
        newToppings[index][field] = value;
        setItem({ ...item, toppings: newToppings });
    };

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
                <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Item Name</label>
                    <input
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-primary outline-none transition-all font-bold text-slate-700"
                        type="text"
                        placeholder="e.g. Rice, Butter Chicken Pizza"
                        value={item.name}
                        onChange={(e) => setItem({ ...item, name: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Base Price ($)</label>
                    <input
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-primary outline-none transition-all font-bold text-slate-700"
                        type="number"
                        placeholder="0.00"
                        value={item.price}
                        onChange={(e) => setItem({ ...item, price: e.target.value })}
                    />
                </div>
            </div>

            <div>
                <div className="flex justify-between items-center mb-4">
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400">Category</label>
                    <button
                        type="button"
                        onClick={onAddCategory}
                        className="text-[10px] font-black text-primary uppercase hover:underline"
                    >
                        + Create Category
                    </button>
                </div>
                <div className="flex flex-wrap gap-2">
                    {categories.map(c => (
                        <button
                            key={c._id}
                            type="button"
                            onClick={() => setItem({ ...item, category: c.name })}
                            className={`py-3 px-6 rounded-xl font-bold border-2 transition-all ${item.category === c.name
                                ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                                : 'bg-slate-50 border-slate-100 text-slate-400 hover:border-slate-200'
                                }`}
                        >
                            {c.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Customizations Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Sizes */}
                <div className="bg-slate-50/50 p-6 rounded-[2rem] border-2 border-slate-100">
                    <div className="flex justify-between items-center mb-6">
                        <h4 className="text-sm font-black uppercase tracking-widest text-slate-800">Portion Sizes</h4>
                        <button
                            type="button"
                            onClick={addSize}
                            className="bg-white p-2 rounded-lg border border-slate-200 text-primary hover:bg-primary hover:text-white transition-all"
                        >
                            <Plus size={16} />
                        </button>
                    </div>
                    <div className="space-y-3">
                        {item.sizes?.map((size, idx) => (
                            <div key={idx} className="flex gap-2">
                                <input
                                    placeholder="Name (e.g. Large)"
                                    className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold"
                                    value={size.name}
                                    onChange={(e) => updateSize(idx, 'name', e.target.value)}
                                />
                                <input
                                    placeholder="Price"
                                    type="number"
                                    className="w-20 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold"
                                    value={size.price}
                                    onChange={(e) => updateSize(idx, 'price', e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => removeSize(idx)}
                                    className="p-2 text-red-400 hover:text-red-600"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                        {item.sizes?.length === 0 && <p className="text-[10px] text-slate-400 text-center py-4 italic">No sizes added</p>}
                    </div>
                </div>

                {/* Toppings / Extras */}
                <div className="bg-slate-50/50 p-6 rounded-[2rem] border-2 border-slate-100">
                    <div className="flex justify-between items-center mb-6">
                        <h4 className="text-sm font-black uppercase tracking-widest text-slate-800">Extras / Sides</h4>
                        <button
                            type="button"
                            onClick={addTopping}
                            className="bg-white p-2 rounded-lg border border-slate-200 text-primary hover:bg-primary hover:text-white transition-all"
                        >
                            <Plus size={16} />
                        </button>
                    </div>
                    <div className="space-y-3">
                        {item.toppings?.map((topping, idx) => (
                            <div key={idx} className="flex gap-2">
                                <input
                                    placeholder="Name (e.g. Soup)"
                                    className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold"
                                    value={topping.name}
                                    onChange={(e) => updateTopping(idx, 'name', e.target.value)}
                                />
                                <input
                                    placeholder="Price"
                                    type="number"
                                    className="w-20 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold"
                                    value={topping.price}
                                    onChange={(e) => updateTopping(idx, 'price', e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={() => removeTopping(idx)}
                                    className="p-2 text-red-400 hover:text-red-600"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                        {item.toppings?.length === 0 && <p className="text-[10px] text-slate-400 text-center py-4 italic">No extras added</p>}
                    </div>
                </div>
            </div>

            <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Description</label>
                <textarea
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-primary outline-none transition-all font-bold h-32 resize-none text-slate-700"
                    placeholder="Describe your item..."
                    value={item.description}
                    onChange={(e) => setItem({ ...item, description: e.target.value })}
                ></textarea>
            </div>

            <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Item Image</label>
                <ImageUpload
                    onImageUploaded={(url) => setItem({ ...item, imageUrl: url })}
                    currentImageUrl={item.imageUrl}
                />
            </div>

            <div className="flex items-center gap-4 bg-slate-50 p-6 rounded-[2rem]">
                <input
                    type="checkbox"
                    id="available"
                    checked={item.isAvailable}
                    onChange={(e) => setItem({ ...item, isAvailable: e.target.checked })}
                    className="w-6 h-6 accent-primary"
                />
                <label htmlFor="available" className="font-bold text-slate-700 select-none">Mark as available for ordering</label>
            </div>
        </div>
    );
};

export default AdminDashboard;
