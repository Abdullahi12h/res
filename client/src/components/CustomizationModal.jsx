import { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingCart } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const CustomizationModal = ({ item, isOpen, onClose }) => {
    const { addToCart, setIsCartOpen } = useContext(CartContext);

    const [selectedSize, setSelectedSize] = useState(item.sizes?.[0] || null);
    const [selectedToppings, setSelectedToppings] = useState([]);
    const [quantity, setQuantity] = useState(1);

    if (!item) return null;

    const toggleTopping = (topping) => {
        if (selectedToppings.find(t => t.name === topping.name)) {
            setSelectedToppings(selectedToppings.filter(t => t.name !== topping.name));
        } else {
            setSelectedToppings([...selectedToppings, topping]);
        }
    };

    const totalPrice = ((selectedSize?.price || item.price) + selectedToppings.reduce((acc, t) => acc + t.price, 0)) * quantity;

    const handleAddToCart = () => {
        addToCart(item, selectedSize, selectedToppings, quantity);
        onClose();
        setIsCartOpen(true);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[110]"
                    />
                    <div className="fixed inset-0 z-[120] overflow-y-auto pointer-events-none flex items-center justify-center p-4">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            className="bg-white w-full max-w-xl rounded-[2.5rem] overflow-hidden pointer-events-auto shadow-[0_30px_100px_-20px_rgba(0,0,0,0.3)] border border-gray-100"
                        >
                            <div className="relative h-72">
                                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                                <button
                                    onClick={onClose}
                                    className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-2xl text-white transition-all border border-white/20"
                                >
                                    <X size={20} />
                                </button>
                                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-8">
                                    <h2 className="text-4xl font-black text-slate-800 tracking-tight">{item.name}</h2>
                                    <p className="text-slate-400 text-sm mt-2 font-medium">{item.description}</p>
                                </div>
                            </div>

                            <div className="p-8 space-y-10">
                                {/* Size Selection */}
                                {item.sizes?.length > 0 && (
                                    <div className="space-y-6">
                                        <h3 className="text-xs font-black uppercase tracking-widest flex items-center gap-3 text-slate-500">
                                            Select Size
                                            <span className="text-red-600 text-[10px] bg-red-50 px-2 py-0.5 rounded-md">REQUIRED</span>
                                        </h3>
                                        <div className="grid grid-cols-3 gap-4">
                                            {item.sizes.map((size) => (
                                                <button
                                                    key={size.name}
                                                    onClick={() => setSelectedSize(size)}
                                                    className={`group relative p-6 rounded-[1.5rem] border-2 transition-all text-center flex flex-col items-center justify-center gap-1 ${selectedSize?.name === size.name
                                                            ? 'border-red-600 bg-red-50 shadow-[0_10px_25px_-5px_rgba(220,38,38,0.2)]'
                                                            : 'border-slate-50 bg-slate-50 hover:border-slate-100'
                                                        }`}
                                                >
                                                    <div className={`font-black uppercase tracking-tight transition-colors ${selectedSize?.name === size.name ? 'text-red-600' : 'text-slate-400'}`}>{size.name}</div>
                                                    <div className="text-xs font-bold text-slate-300 group-hover:text-slate-400 transition-colors">${size.price.toFixed(2)}</div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Toppings Selection */}
                                {item.toppings?.length > 0 && (
                                    <div className="space-y-6">
                                        <h3 className="text-xs font-black uppercase tracking-widest flex items-center gap-3 text-slate-500">
                                            Add Extras
                                            <span className="text-slate-300 text-[10px] bg-slate-50 px-2 py-0.5 rounded-md">OPTIONAL</span>
                                        </h3>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {item.toppings.map((topping) => {
                                                const isSelected = selectedToppings.find(t => t.name === topping.name);
                                                return (
                                                    <button
                                                        key={topping.name}
                                                        onClick={() => toggleTopping(topping)}
                                                        className={`p-5 rounded-2xl flex justify-between items-center border-2 transition-all ${isSelected
                                                                ? 'border-red-600/30 bg-red-50 text-red-600'
                                                                : 'border-slate-50 bg-slate-50 hover:border-slate-100 text-slate-400'
                                                            }`}
                                                    >
                                                        <span className="font-bold text-sm">{topping.name}</span>
                                                        <span className="font-black text-xs">+{topping.price.toFixed(2)}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}

                                {/* Footer: Quantity and Add to Cart */}
                                <div className="pt-6 flex items-center gap-6">
                                    <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-2xl p-2 shrink-0">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="w-12 h-12 flex items-center justify-center hover:bg-white rounded-xl transition-all text-slate-400 hover:text-slate-900 shadow-sm hover:shadow-md"
                                        >
                                            <Minus size={20} />
                                        </button>
                                        <span className="text-xl font-black w-10 text-center text-slate-800">{quantity}</span>
                                        <button
                                            onClick={() => setQuantity(quantity + 1)}
                                            className="w-12 h-12 flex items-center justify-center hover:bg-white rounded-xl transition-all text-slate-400 hover:text-slate-900 shadow-sm hover:shadow-md"
                                        >
                                            <Plus size={20} />
                                        </button>
                                    </div>

                                    <button
                                        onClick={handleAddToCart}
                                        className="flex-1 bg-red-600 h-16 rounded-2xl shadow-xl shadow-red-600/30 flex items-center justify-center gap-3 text-white font-black uppercase tracking-widest text-sm hover:bg-red-700 hover:scale-[1.02] active:scale-[0.98] transition-all"
                                    >
                                        <ShoppingCart size={20} />
                                        <span>Add — ${totalPrice.toFixed(2)}</span>
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CustomizationModal;
