import { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        const storedCart = localStorage.getItem('cartItems');
        if (storedCart) {
            setCartItems(JSON.parse(storedCart));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product, selectedSize, selectedToppings, qty = 1) => {
        // Create a unique key for the item based on its ID and customizations
        const itemKey = `${product._id}-${selectedSize?.name || 'default'}-${selectedToppings.map(t => t.name).sort().join(',')}`;

        const existItem = cartItems.find((x) => x.itemKey === itemKey);

        if (existItem) {
            setCartItems(
                cartItems.map((x) =>
                    x.itemKey === itemKey ? { ...x, qty: x.qty + qty } : x
                )
            );
        } else {
            setCartItems([
                ...cartItems,
                {
                    ...product,
                    itemKey,
                    selectedSize,
                    selectedToppings,
                    qty,
                    price: (selectedSize?.price || product.price) + selectedToppings.reduce((acc, t) => acc + t.price, 0)
                }
            ]);
        }
    };

    const removeFromCart = (itemKey) => {
        setCartItems(cartItems.filter((x) => x.itemKey !== itemKey));
    };

    const updateQty = (itemKey, validQty) => {
        if (validQty <= 0) {
            removeFromCart(itemKey);
            return;
        }
        setCartItems(
            cartItems.map((x) =>
                x.itemKey === itemKey ? { ...x, qty: validQty } : x
            )
        );
    }

    const clearCart = () => {
        setCartItems([]);
    };

    const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQty,
            clearCart,
            isCartOpen,
            setIsCartOpen,
            cartTotal
        }}>
            {children}
        </CartContext.Provider>
    );
};
