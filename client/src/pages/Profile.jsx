import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Lock, Trash2, LogOut, Loader, Shield, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const { user, logout, updateUserInfo } = useContext(AuthContext);
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [delLoading, setDelLoading] = useState(false);
    const [updateData, setUpdateData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        password: '',
        confirmPassword: ''
    });

    useEffect(() => {
        if (!user) navigate('/login');
    }, [user, navigate]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        if (updateData.password !== updateData.confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            const { data } = await axios.put('http://localhost:5000/api/users/profile', updateData, config);
            updateUserInfo(data);
            setUpdateData({ ...updateData, password: '', confirmPassword: '' });
            alert('Profile updated successfully!');
        } catch (error) {
            alert(error.response?.data?.message || 'Update failed');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            setDelLoading(true);
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };
                await axios.delete('http://localhost:5000/api/users/profile', config);
                logout();
                navigate('/');
            } catch (error) {
                alert('Failed to delete account');
            } finally {
                setDelLoading(false);
            }
        }
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 animate-in fade-in duration-700">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
                    <div className="relative h-48 bg-slate-900 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent"></div>
                        <div className="absolute -bottom-16 left-12">
                            <div className="relative group">
                                <div className="w-32 h-32 rounded-[2rem] bg-white p-2 shadow-2xl relative">
                                    <div className="w-full h-full rounded-[1.5rem] bg-slate-100 flex items-center justify-center text-slate-400">
                                        <User className="w-16 h-16" />
                                    </div>
                                    <button className="absolute bottom-2 right-2 p-2 bg-primary text-white rounded-xl shadow-lg hover:scale-110 active:scale-95 transition-all">
                                        <Camera className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-20 px-12 pb-12">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                            <div>
                                <h1 className="text-4xl font-black text-slate-900 mb-2">{user.name}</h1>
                                <div className="flex items-center gap-4 text-slate-500 font-bold">
                                    <span className="flex items-center gap-2">
                                        <Mail className="w-4 h-4" />
                                        {user.email}
                                    </span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                                    <span className="flex items-center gap-2 uppercase tracking-widest text-xs font-black text-primary italic">
                                        <Shield className="w-4 h-4" />
                                        {user.role}
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <button
                                    onClick={logout}
                                    className="px-6 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black flex items-center gap-2 hover:bg-slate-200 transition-all active:scale-95"
                                >
                                    <LogOut className="w-5 h-5" />
                                    Logout
                                </button>
                                <button
                                    onClick={handleDelete}
                                    disabled={delLoading}
                                    className="px-6 py-4 bg-red-50 text-red-500 rounded-2xl font-black flex items-center gap-2 hover:bg-red-500 hover:text-white transition-all active:scale-95 disabled:opacity-50"
                                >
                                    {delLoading ? <Loader className="w-5 h-5 animate-spin" /> : <Trash2 className="w-5 h-5" />}
                                    Delete Account
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 border-t pt-12">
                            <div className="lg:col-span-1">
                                <h3 className="text-xl font-black text-slate-800 mb-2">Edit Information</h3>
                                <p className="text-slate-500 font-medium">Update your personal details and change your password to keep your account secure.</p>
                            </div>

                            <div className="lg:col-span-2">
                                <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="md:col-span-2">
                                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Full Name</label>
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                                            <input
                                                type="text"
                                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 pl-12 pr-4 focus:border-primary/20 focus:bg-white outline-none transition-all font-bold"
                                                value={updateData.name}
                                                onChange={(e) => setUpdateData({ ...updateData, name: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Email Address</label>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                                            <input
                                                type="email"
                                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 pl-12 pr-4 focus:border-primary/20 focus:bg-white outline-none transition-all font-bold text-slate-400"
                                                value={updateData.email}
                                                disabled
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">New Password</label>
                                        <div className="relative">
                                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                                            <input
                                                type="password"
                                                placeholder="••••••••"
                                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 pl-12 pr-4 focus:border-primary/20 focus:bg-white outline-none transition-all font-bold"
                                                value={updateData.password}
                                                onChange={(e) => setUpdateData({ ...updateData, password: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Confirm Password</label>
                                        <div className="relative">
                                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                                            <input
                                                type="password"
                                                placeholder="••••••••"
                                                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 pl-12 pr-4 focus:border-primary/20 focus:bg-white outline-none transition-all font-bold"
                                                value={updateData.confirmPassword}
                                                onChange={(e) => setUpdateData({ ...updateData, confirmPassword: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="md:col-span-2 pt-4">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full py-5 bg-primary text-white rounded-[2rem] font-black text-xl shadow-xl shadow-primary/20 hover:bg-red-600 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                                        >
                                            {loading ? <Loader className="w-6 h-6 animate-spin mx-auto" /> : 'Save Changes'}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
