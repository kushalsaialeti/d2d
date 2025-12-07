import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CartItem, Product } from '@/types';
import { COOLING_FEE, DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from '@/lib/constants';

interface CartState {
    items: CartItem[];
    needsCooling: boolean;
    addItem: (product: Product) => void;
    removeItem: (productId: string) => void;
    decreaseItem: (productId: string) => void;
    getItemQuantity: (productId: string) => number;
    toggleCooling: () => void;
    clearCart: () => void;
    getCartTotal: () => { subtotal: number; deliveryFee: number; coolingFee: number; total: number };
}

export const useCart = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            needsCooling: false,
            addItem: (product) => {
                set((state) => {
                    const existingItem = state.items.find((item) => item.id === product.id);
                    if (existingItem) {
                        return {
                            items: state.items.map((item) =>
                                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                            ),
                        };
                    }
                    return { items: [...state.items, { ...product, quantity: 1 }] };
                });
            },
            removeItem: (productId) => {
                set((state) => ({
                    items: state.items.filter((item) => item.id !== productId),
                }));
            },
            decreaseItem: (productId) => {
                set((state) => {
                    const existingItem = state.items.find((item) => item.id === productId);
                    if (existingItem && existingItem.quantity > 1) {
                        return {
                            items: state.items.map((item) =>
                                item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
                            ),
                        };
                    }
                    return {
                        items: state.items.filter((item) => item.id !== productId),
                    };
                });
            },
            toggleCooling: () => {
                set((state) => ({ needsCooling: !state.needsCooling }));
            },
            clearCart: () => {
                set({ items: [], needsCooling: false });
            },
            getItemQuantity: (productId) => {
                return get().items.find((item) => item.id === productId)?.quantity || 0;
            },
            getCartTotal: () => {
                const state = get();
                const subtotal = state.items.reduce(
                    (total, item) => total + item.price * item.quantity,
                    0
                );
                const deliveryFee = subtotal < FREE_DELIVERY_THRESHOLD ? DELIVERY_FEE : 0;
                const coolingFee = state.needsCooling ? COOLING_FEE : 0;

                // If cart is empty, fees should be 0
                if (state.items.length === 0) {
                    return { subtotal: 0, deliveryFee: 0, coolingFee: 0, total: 0 };
                }

                return {
                    subtotal,
                    deliveryFee,
                    coolingFee,
                    total: subtotal + deliveryFee + coolingFee,
                };
            },
        }),
        {
            name: 'cart-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);
