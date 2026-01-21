import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import CustomizationModal from './CustomizationModal';
import { motion } from 'framer-motion';

const MenuItem = ({ item }) => {
    const [isByOrderOpen, setIsByOrderOpen] = useState(false);

    return (
        <>
            <motion.div
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 flex flex-col items-center text-center shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)] border border-gray-50 h-full group"
            >
                {/* Image Section */}
                <div className="w-full aspect-square mb-6 relative px-4">
                    <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                    />
                    {!item.isAvailable && (
                        <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center rounded-xl">
                            <span className="text-red-600 font-bold uppercase tracking-widest text-xs border border-red-600 px-4 py-1.5 rounded-full">
                                Sold Out
                            </span>
                        </div>
                    )}
                </div>

                {/* Content Section */}
                <div className="flex flex-col flex-1 w-full">
                    <h3 className="text-2xl font-black text-slate-900 mb-3">
                        {item.name}
                    </h3>

                    <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                        {item.description}
                    </p>

                    <div className="mt-auto pt-4">
                        <button
                            onClick={() => setIsByOrderOpen(true)}
                            disabled={!item.isAvailable}
                            className={`w-full py-4 rounded-full font-black text-sm flex items-center justify-center gap-2 transition-all shadow-xl ${item.isAvailable
                                    ? 'bg-red-600 text-white hover:bg-red-700 shadow-red-500/20'
                                    : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                                }`}
                        >
                            Add to cart (from ${item.price.toFixed(2)})
                        </button>
                    </div>
                </div>
            </motion.div>

            <CustomizationModal
                item={item}
                isOpen={isByOrderOpen}
                onClose={() => setIsByOrderOpen(false)}
            />
        </>
    );
};

export default MenuItem;
