import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Product } from "@/types";

interface ProductStore {
    products: Product[];
    addProduct: (product: Product) => void;
    setProducts: (products: Product[]) => void;
    getProduct: (id: string) => Product | undefined;
}

// Initial Mock Data (Seeding)
const INITIAL_PRODUCTS: Product[] = [
    {
        id: "1",
        name: "Amul Gold Milk",
        price: 32,
        images: ["https://placehold.co/400x400/e2e8f0/1e293b?text=Milk"],
        variant: "500ml",
        stock: 50,
        category: "dairy",
        description: "Fresh pasteurized milk rich in cream.",
    },
    {
        id: "2",
        name: "Farm Fresh Eggs",
        price: 45,
        images: ["https://placehold.co/400x400/e2e8f0/1e293b?text=Eggs"],
        variant: "6 pcs",
        stock: 12,
        category: "dairy",
        description: "Organic farm fresh eggs.",
    },
    {
        id: "3",
        name: "Britannia Bread",
        price: 25,
        images: ["https://placehold.co/400x400/e2e8f0/1e293b?text=Bread"],
        variant: "400g",
        stock: 5,
        category: "bakery",
        description: "Soft white wholesome bread.",
    },
    {
        id: "4",
        name: "Tata Salt",
        price: 28,
        images: ["https://placehold.co/400x400/e2e8f0/1e293b?text=Salt"],
        variant: "1kg",
        stock: 100,
        category: "staples",
        description: "Vacuum evaporated iodized salt.",
    },
];

export const useProductStore = create<ProductStore>()(
    persist(
        (set, get) => ({
            products: INITIAL_PRODUCTS,
            addProduct: (product) =>
                set((state) => ({ products: [product, ...state.products] })),
            setProducts: (products) => set({ products }),
            getProduct: (id) => get().products.find((p) => p.id === id),
        }),
        {
            name: "villagemart-products",
            storage: createJSONStorage(() => localStorage),
        }
    )
);
