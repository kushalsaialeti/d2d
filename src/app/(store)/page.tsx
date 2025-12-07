"use client";

import { Header } from "@/components/layout/header";
import { SectionHeader } from "@/components/layout/section-header";
import { ProductCard } from "@/components/product/product-card";
import { CATEGORIES } from "@/lib/constants";
import { Milk, Home, Coffee, ChevronRight, Sparkles, User, Apple, Wheat, Cookie, Package } from "lucide-react";
import Link from "next/link";
import { useProductStore } from "@/hooks/use-products";

const iconMap: any = {
    Milk, Home, Coffee, Sparkles, User, Apple, Wheat, Cookie, Package
};

export default function HomePage() {
    const { products } = useProductStore();

    // Get popular products (first 6 for now)
    const popularProducts = products.slice(0, 6);

    return (
        <>
            <Header />

            <main className="flex-1 space-y-6 pb-4">
                {/* Hero Banner */}
                <div className="px-4 pt-4">
                    <div className="relative h-40 w-full overflow-hidden rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 shadow-lg">
                        <div className="absolute inset-0 flex items-center justify-between px-6 text-white">
                            <div className="space-y-1">
                                <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium">Limited Offer</span>
                                <h2 className="text-2xl font-bold">Fresh Milk</h2>
                                <p className="text-sm opacity-90">Get 10% off on subscription</p>
                                <button className="mt-2 rounded-full bg-white px-4 py-1 text-xs font-bold text-blue-600">
                                    Order Now
                                </button>
                            </div>
                            {/* Image would go here */}
                        </div>
                    </div>
                </div>

                {/* Categories */}
                <div>
                    <SectionHeader title="Categories" />
                    <div className="flex gap-4 overflow-x-auto px-4 pb-2 scrollbar-hide">
                        {CATEGORIES.map((cat) => {
                            const Icon = iconMap[cat.icon] || Package;
                            return (
                                <Link
                                    key={cat.id}
                                    href={`/category/${cat.id}`}
                                    className="flex flex-col items-center gap-2 min-w-[70px]"
                                >
                                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-brand shadow-sm">
                                        <Icon size={24} />
                                    </div>
                                    <span className="text-xs font-medium text-text-head">{cat.name}</span>
                                </Link>
                            );
                        })}
                        <Link
                            href="/categories"
                            className="flex flex-col items-center gap-2 min-w-[70px]"
                        >
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-50 text-gray-400">
                                <ChevronRight size={24} />
                            </div>
                            <span className="text-xs font-medium text-gray-500">See All</span>
                        </Link>
                    </div>
                </div>

                {/* Nearby Popular */}
                <div>
                    <SectionHeader
                        title="Nearby Popular"
                        action={{ label: "See All", href: "/products" }}
                    />
                    <div className="flex gap-4 overflow-x-auto px-4 pb-4 snap-x scrollbar-hide">
                        {popularProducts.map((product) => (
                            <div key={product.id} className="min-w-[160px] max-w-[160px] snap-start">
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </>
    );
}
