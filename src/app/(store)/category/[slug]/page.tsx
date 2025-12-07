"use client";

import { useParams, useRouter } from "next/navigation";
import { useProductStore } from "@/hooks/use-products";
import { CATEGORIES } from "@/lib/constants";
import { ProductCard } from "@/components/product/product-card";
import { ChevronLeft, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CategoryPage() {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug as string;

    const category = CATEGORIES.find(c => c.id === slug);
    const { products } = useProductStore();

    // Filter products by category (case-insensitive)
    const categoryProducts = products.filter(
        p => p.category?.toLowerCase() === slug.toLowerCase()
    );

    if (!category) {
        return <div className="p-8 text-center">Category not found</div>;
    }

    return (
        <div className="flex min-h-screen flex-col bg-bg-page pb-safe">
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between bg-white px-4 py-3 shadow-sm">
                <div className="flex items-center gap-3">
                    <button onClick={() => router.back()} className="p-1">
                        <ChevronLeft size={24} />
                    </button>
                    <h1 className="text-lg font-bold text-text-head capitalize">{category.name}</h1>
                </div>
                <Button variant="ghost" size="icon">
                    <Filter size={20} />
                </Button>
            </div>

            <div className="p-4 grid grid-cols-2 gap-4">
                {categoryProducts.length > 0 ? (
                    categoryProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <div className="col-span-2 py-10 text-center text-gray-500">
                        <p>No products found in this category.</p>
                        <p className="text-xs mt-2">Check back later!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
