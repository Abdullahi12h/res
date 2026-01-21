import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Logo from '../components/Logo';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-white min-h-screen flex items-center justify-center overflow-hidden relative">
            {/* Main Content */}
            <div className="relative z-10 flex flex-col items-center gap-12 text-center px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <Logo className="text-[12rem] md:text-[18rem]" />
                </motion.div>

                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    onClick={() => navigate('/menu')}
                    className="bg-red-600 text-white px-12 py-5 rounded-full text-xl font-bold shadow-2xl shadow-red-500/30 hover:bg-red-700 hover:scale-105 active:scale-95 transition-all"
                >
                    Order Now
                </motion.button>
            </div>

            {/* Left Pizza */}
            <motion.div
                initial={{ x: -200, opacity: 0, rotate: -30 }}
                animate={{ x: 0, opacity: 1, rotate: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="absolute left-[-15%] top-1/2 -translate-y-1/2 w-[40%] max-w-[500px] z-0"
            >
                <img
                    src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1000"
                    alt="Pizza"
                    className="w-full h-auto drop-shadow-[20px_20px_50px_rgba(0,0,0,0.1)]"
                />
            </motion.div>

            {/* Right Pizza */}
            <motion.div
                initial={{ x: 200, opacity: 0, rotate: 30 }}
                animate={{ x: 0, opacity: 1, rotate: 0 }}
                transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                className="absolute right-[-15%] top-1/2 -translate-y-1/2 w-[40%] max-w-[500px] z-0"
            >
                <img
                    src="https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&q=80&w=1000"
                    alt="Pizza"
                    className="w-full h-auto drop-shadow-[-20px_20px_50px_rgba(0,0,0,0.1)]"
                />
            </motion.div>
        </div>
    );
};

export default Home;
