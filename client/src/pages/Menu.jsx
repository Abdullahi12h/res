import { useState, useEffect } from 'react';
import axios from 'axios';
import MenuItem from '../components/MenuItem';
import Logo from '../components/Logo';
import { Loader, Pizza, Package, Coffee, Utensils, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Menu = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState(null);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [menuRes, catRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/menu'),
                    axios.get('http://localhost:5000/api/categories')
                ]);
                setMenuItems(menuRes.data);
                setCategories(catRes.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching data', error);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const getCategoryIcon = (name) => {
        const n = name.toLowerCase();
        if (n.includes('pizza')) return <Pizza size={48} className="text-red-500" />;
        if (n.includes('pasta')) return <Utensils size={48} className="text-red-500" />;
        if (n.includes('drink') || n.includes('coffee')) return <Coffee size={48} className="text-red-500" />;
        return <Package size={48} className="text-red-500" />;
    };

    if (loading) return (
        <div className="flex flex-col justify-center items-center h-[80vh] gap-6 bg-white">
            <div className="w-20 h-20 border-4 border-red-100 border-t-red-600 rounded-full animate-spin" />
            <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-xs">Preparing the Kitchen...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-white pt-32 pb-20">
            <AnimatePresence mode="wait">
                {!activeCategory ? (
                    /* Stage 1: Category Selection (Image 1) */
                    <motion.div
                        key="categories"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="max-w-7xl mx-auto px-6 flex flex-col items-center"
                    >
                        <Logo className="text-[12rem] md:text-[15rem] mb-20" />

                        <div className="flex flex-wrap justify-center gap-12 mt-10">
                            {categories.map((cat) => (
                                <motion.button
                                    key={cat._id}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setActiveCategory(cat.name)}
                                    className="flex flex-col items-center gap-6 group"
                                >
                                    <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-50 flex items-center justify-center transition-all group-hover:shadow-[0_30px_80px_-20px_rgba(239,68,68,0.2)]">
                                        {getCategoryIcon(cat.name)}
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-800 tracking-tight group-hover:text-red-600 transition-colors uppercase">
                                        {cat.name}
                                    </h3>
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                ) : (
                    /* Stage 2: Menu Grid (Image 2) */
                    <motion.div
                        key="menu"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="max-w-7xl mx-auto px-6"
                    >
                        <div className="flex flex-col items-center mb-16 relative">
                            <button
                                onClick={() => setActiveCategory(null)}
                                className="absolute left-0 top-1/2 -translate-y-1/2 p-4 bg-slate-50 border border-gray-100 rounded-2xl hover:bg-slate-100 transition-all flex items-center gap-2 font-bold text-slate-600"
                            >
                                <ArrowLeft size={18} />
                                Back
                            </button>

                            <h1 className="text-6xl font-serif italic text-red-600 font-black mb-12 capitalize tracking-tight">
                                {activeCategory}
                            </h1>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {menuItems
                                .filter(item => item.category === activeCategory)
                                .map((item, idx) => (
                                    <motion.div
                                        key={item._id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                    >
                                        <MenuItem item={item} />
                                    </motion.div>
                                ))}
                        </div>

                        {menuItems.filter(item => item.category === activeCategory).length === 0 && (
                            <div className="text-center py-40 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                                <h3 className="text-2xl font-black text-slate-400 italic">No delicious {activeCategory} here yet...</h3>
                                <button
                                    onClick={() => setActiveCategory(null)}
                                    className="mt-6 text-red-600 font-bold hover:underline"
                                >
                                    Back to Categories
                                </button>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Menu;
