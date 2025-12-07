"use client";

import { CATEGORIES } from "@/lib/constants";
import { SectionHeader } from "@/components/layout/section-header";
import Link from "next/link";
import { Milk, Home, Coffee, Sparkles, User, Apple, Wheat, Cookie, Package } from "lucide-react";
import { motion } from "framer-motion";

const iconMap: any = {
    Milk, Home, Coffee, Sparkles, User, Apple, Wheat, Cookie, Package
};

export default function CategoriesPage() {
    return (
        <div className="flex flex-col bg-bg-page pb-safe min-h-screen">
            <div className="bg-white p-4 shadow-sm">
                <h1 className="text-lg font-bold text-text-head">All Categories</h1>
            </div>

            <div className="flex-1 p-4">
                <div className="grid grid-cols-3 gap-4">
                    {CATEGORIES.map((cat, index) => {
                        const Icon = iconMap[cat.icon] || Package;
                        return (
                            <Link href={`/category/${cat.id}`} key={cat.id}>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="flex flex-col items-center gap-3 rounded-xl bg-white p-4 shadow-sm transition-all active:scale-95"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-brand">
                                        <Icon size={28} />
                                    </div>
                                    <span className="text-center text-xs font-semibold text-text-head leading-tight">
                                        {cat.name}
                                    </span>
                                </motion.div>
                            </Link>
                        )
                    })}
                </div>
            </div>
        </div>
    );
}
