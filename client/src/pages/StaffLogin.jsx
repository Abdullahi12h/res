import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { ShieldCheck, ChevronRight, Lock } from 'lucide-react';
import axios from 'axios';

const StaffLogin = () => {
    const [pin, setPin] = useState(['', '', '', '', '', '']);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (index, value) => {
        if (isNaN(value)) return;
        const newPin = [...pin];
        newPin[index] = value.substring(value.length - 1);
        setPin(newPin);

        // Auto focus next
        if (value && index < 5) {
            const nextInput = document.getElementById(`pin-${index + 1}`);
            nextInput?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !pin[index] && index > 0) {
            const prevInput = document.getElementById(`pin-${index - 1}`);
            prevInput?.focus();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const fullPin = pin.join('');
        if (fullPin.length !== 6) {
            setError('Please enter all 6 digits');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const { data } = await axios.post('/api/auth/staff-login', { pin: fullPin });
            login(data);
            navigate(data.role === 'admin' ? '/admin' : '/delivery');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid Staff PIN');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#09090b] flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-500/10 via-transparent to-transparent">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md space-y-8"
            >
                <div className="text-center space-y-4">
                    <div className="mx-auto w-20 h-20 bg-yellow-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-yellow-500/20 mb-8">
                        <ShieldCheck size={40} className="text-black" />
                    </div>
                    <h1 className="text-4xl font-black tracking-tight text-white">Staff Portal</h1>
                    <p className="text-white/40">Enter your 6-digit secure access PIN</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8 mt-12">
                    <div className="flex justify-between gap-2 max-w-xs mx-auto">
                        {pin.map((digit, idx) => (
                            <input
                                key={idx}
                                id={`pin-${idx}`}
                                type="password"
                                inputMode="numeric"
                                value={digit}
                                onChange={(e) => handleChange(idx, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(idx, e)}
                                className="w-12 h-16 bg-white/5 border-2 border-white/10 rounded-2xl text-center text-2xl font-bold focus:border-yellow-500 focus:outline-none transition-all text-white"
                                maxLength={1}
                            />
                        ))}
                    </div>

                    {error && (
                        <motion.p
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-red-500 text-center font-bold text-sm bg-red-500/10 py-3 rounded-xl border border-red-500/20"
                        >
                            {error}
                        </motion.p>
                    ) || (
                            <div className="text-center">
                                <span className="text-white/20 text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2">
                                    <Lock size={12} />
                                    Secure Connection
                                </span>
                            </div>
                        )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary flex items-center justify-center gap-2 h-16 text-lg"
                    >
                        {loading ? (
                            <div className="w-6 h-6 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        ) : (
                            <>
                                <span>Unlock Dashboard</span>
                                <ChevronRight size={20} />
                            </>
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate('/login')}
                        className="w-full text-white/30 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest"
                    >
                        Regular Customer Login
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default StaffLogin;
