import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { KeyRound, Mail, ArrowRight, Loader, Utensils } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const [error, setError] = useState('');
    const { login, user } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const redirect = location.search ? location.search.split('=')[1] : '/';

    useEffect(() => {
        if (user) {
            if (user.role === 'admin') {
                navigate('/admin');
            } else if (user.role === 'delivery') {
                navigate('/delivery');
            } else {
                navigate(redirect);
            }
        }
    }, [navigate, user, redirect]);

    const submitHandler = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoggingIn(true);
        const res = await login(email, password);
        if (!res.success) {
            setError(res.message);
            setIsLoggingIn(false);
        }
    };

    return (
        <div className="min-h-[85vh] flex items-center justify-center px-4 animate-in fade-in duration-700">
            <div className="w-full max-w-6xl flex flex-col md:flex-row bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
                {/* Visual Side */}
                <div className="hidden md:flex w-1/2 bg-slate-900 relative p-16 flex-col justify-between overflow-hidden">
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 blur-[120px] rounded-full"></div>
                    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/10 blur-[100px] rounded-full"></div>

                    <div className="relative z-10">
                        <div className="bg-primary p-3 rounded-2xl w-fit mb-8 shadow-lg shadow-primary/20">
                            <Utensils className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-6xl font-black text-white leading-tight italic">
                            Back for <br />
                            <span className="text-primary tracking-tighter not-italic underline decoration-white/20 underline-offset-8">more?</span>
                        </h2>
                    </div>

                    <div className="relative z-10">
                        <p className="text-slate-400 font-bold mb-6 max-w-xs">Log in to track your orders and enjoy personalized deliciousness.</p>
                        <div className="flex -space-x-4">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-12 h-12 rounded-full border-4 border-slate-900 bg-slate-800"></div>
                            ))}
                            <div className="w-12 h-12 rounded-full border-4 border-slate-900 bg-primary flex items-center justify-center text-[10px] font-black italic">
                                10k+
                            </div>
                        </div>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-4">JOINING THE FLAVOR REVOLUTION Daily</p>
                    </div>
                </div>

                {/* Form Side */}
                <div className="w-full md:w-1/2 p-8 md:p-20 flex flex-col justify-center">
                    <div className="mb-10 text-center md:text-left">
                        <h3 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Sign <span className="text-primary italic">In.</span></h3>
                        <p className="text-slate-400 font-medium">Welcome back, login to your account.</p>
                    </div>

                    {error && (
                        <div className="p-4 mb-8 text-red-700 bg-red-50 border-l-4 border-red-500 rounded-xl font-bold animate-in zoom-in-95">
                            {error}
                        </div>
                    )}

                    <form onSubmit={submitHandler} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-primary transition-colors" />
                                <input
                                    type="email"
                                    required
                                    className="w-full pl-16 pr-6 py-5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] focus:border-primary/20 focus:bg-white outline-none transition-all font-bold text-slate-700 placeholder:text-slate-300"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Secure Password</label>
                            <div className="relative group">
                                <KeyRound className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-primary transition-colors" />
                                <input
                                    type="password"
                                    required
                                    className="w-full pl-16 pr-6 py-5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] focus:border-primary/20 focus:bg-white outline-none transition-all font-bold text-slate-700 placeholder:text-slate-300"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoggingIn}
                            className="w-full py-5 bg-primary text-white rounded-[1.5rem] font-black text-lg shadow-xl shadow-primary/20 hover:bg-red-600 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 mt-4"
                        >
                            {isLoggingIn ? (
                                <Loader className="w-6 h-6 animate-spin" />
                            ) : (
                                <>
                                    ENTER DASHBOARD
                                    <ArrowRight className="w-6 h-6" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-12 text-center border-t border-slate-50 pt-8">
                        <p className="text-slate-400 font-bold mb-4">New to our platform?</p>
                        <Link
                            to={redirect ? `/register?redirect=${redirect}` : '/register'}
                            className="text-primary font-black italic tracking-tight hover:underline underline-offset-4 decoration-primary/30"
                        >
                            Create an Account →
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
