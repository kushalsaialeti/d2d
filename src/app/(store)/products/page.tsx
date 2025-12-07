"use client";

import { useProductStore } from "@/hooks/use-products";
import { ProductCard } from "@/components/product/product-card";
import { SectionHeader } from "@/components/layout/section-header";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function ProductsPage() {
    const { products } = useProductStore();
    const [search, setSearch] = useState("");

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="flex min-h-screen flex-col bg-bg-page pb-safe">
            <div className="sticky top-0 z-10 bg-white p-4 shadow-sm space-y-3">
                <h1 className="text-lg font-bold text-text-head">All Products</h1>
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search products..."
                        className="pl-9 bg-gray-50 border-none"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="p-4 grid grid-cols-2 gap-4">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <div className="col-span-2 py-10 text-center text-gray-500">
                        <p>No products found matching "{search}"</p>
                    </div>
                )}
            </div>
        </div>
    );
}
