import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Lock, ShieldCheck, ArrowRight, Loader, Utensils } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState('');

    const { register, user } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const redirect = location.search ? location.search.split('=')[1] : '/';

    useEffect(() => {
        if (user) {
            navigate(redirect);
        }
    }, [navigate, user, redirect]);

    const submitHandler = async (e) => {
        e.preventDefault();
        setMessage(null);
        setError('');

        if (password !== confirmPassword) {
            setMessage('Passwords do not match');
            return;
        }

        setIsRegistering(true);
        const res = await register(name, email, password, 'customer');
        if (res.success) {
            setMessage(res.message);
            setIsRegistering(false);
            // Redirect to login after 2 seconds
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } else {
            setError(res.message);
            setIsRegistering(false);
        }
    };

    return (
        <div className="min-h-[85vh] flex items-center justify-center px-4 animate-in fade-in duration-700">
            <div className="w-full max-w-6xl flex flex-col md:flex-row bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">

                {/* Visual Side (Matches Login) */}
                <div className="hidden md:flex w-1/2 bg-slate-900 relative p-16 flex-col justify-between overflow-hidden">
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 blur-[120px] rounded-full"></div>
                    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/10 blur-[100px] rounded-full"></div>

                    <div className="relative z-10">
                        <div className="bg-primary p-3 rounded-2xl w-fit mb-8 shadow-lg shadow-primary/20">
                            <ShieldCheck className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-6xl font-black text-white leading-tight italic">
                            Join the <br />
                            <span className="text-primary tracking-tighter not-italic underline decoration-white/20 underline-offset-8">Squad.</span>
                        </h2>
                    </div>

                    <div className="relative z-10">
                        <p className="text-slate-400 font-bold mb-6 max-w-xs">Create an account to start your culinary journey and explore delicious flavors.</p>
                        <div className="flex items-center gap-4 text-white/40 font-black text-[10px] tracking-widest uppercase">
                            <span className="flex items-center gap-2 text-primary"><ShieldCheck className="w-4 h-4" /> Secure Auth</span>
                            <span>•</span>
                            <span className="flex items-center gap-2"><Utensils className="w-4 h-4" /> Gourmet Food</span>
                        </div>
                    </div>
                </div>

                {/* Form Side */}
                <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
                    <div className="mb-8 text-center md:text-left">
                        <h3 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Create <span className="text-primary italic">Account.</span></h3>
                        <p className="text-slate-400 font-medium">Fill in your details to create an account.</p>
                    </div>

                    {error && (
                        <div className="p-4 mb-6 text-red-700 bg-red-50 border-l-4 border-red-500 rounded-xl font-bold animate-in zoom-in-95">
                            {error}
                        </div>
                    )}

                    {message && (
                        <div className={`p-4 mb-6 rounded-xl font-bold animate-in zoom-in-95 border-l-4 ${message.includes('successful')
                            ? 'text-green-700 bg-green-50 border-green-500'
                            : 'text-red-700 bg-red-50 border-red-500'
                            }`}>
                            {message}
                        </div>
                    )}

                    <form onSubmit={submitHandler} className="space-y-5">
                        <div className="space-y-4">
                            <InputField
                                label="Full Name"
                                icon={<User className="w-5 h-5" />}
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                            <InputField
                                label="Email"
                                icon={<Mail className="w-5 h-5" />}
                                type="email"
                                placeholder="name@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <InputField
                                    label="Password"
                                    icon={<Lock className="w-5 h-5" />}
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <InputField
                                    label="Confirm"
                                    icon={<ShieldCheck className="w-5 h-5" />}
                                    type="password"
                                    placeholder="••••••••"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isRegistering}
                            className="w-full py-5 bg-slate-900 text-white rounded-[1.5rem] font-black text-lg shadow-xl shadow-slate-900/10 hover:bg-primary transition-all flex items-center justify-center gap-3 mt-4"
                        >
                            {isRegistering ? <Loader className="w-6 h-6 animate-spin" /> : <>START EXPLORING <ArrowRight className="w-6 h-6" /></>}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-slate-400 font-bold">
                        Already part of the squad?{' '}
                        <Link to="/login" className="text-primary italic hover:underline underline-offset-4 decoration-primary/30">
                            Log In Here →
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};



const InputField = ({ label, icon, type, placeholder, value, onChange }) => (
    <div className="space-y-2">
        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">{label}</label>
        <div className="relative group">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors">
                {icon}
            </div>
            <input
                type={type}
                required
                className="w-full pl-16 pr-6 py-4 bg-slate-50 border-2 border-transparent rounded-[1.5rem] focus:border-primary/20 focus:bg-white outline-none transition-all font-bold text-slate-700 placeholder:text-slate-200"
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            />
        </div>
    </div>
);

export default Register;
