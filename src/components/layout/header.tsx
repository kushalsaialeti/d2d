"use client";

import { Menu, MapPin, ShoppingCart, Search } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export function Header() {
    const { items } = useCart();
    const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                    <button className="p-1">
                        <Menu className="h-6 w-6 text-text-head" />
                    </button>
                    <div className="flex flex-col">
                        <span className="text-xs font-bold text-brand flex items-center gap-1">
                            <MapPin size={12} /> Home
                        </span>
                        <span className="text-sm font-semibold text-text-head truncate max-w-[150px]">
                            VillageMart, Main St...
                        </span>
                    </div>
                </div>

                <Link href="/cart" className="relative p-2">
                    <ShoppingCart className="h-6 w-6 text-text-head" />
                    {itemCount > 0 && (
                        <Badge
                            className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center rounded-full p-0 text-[10px]"
                            variant="destructive"
                        >
                            {itemCount}
                        </Badge>
                    )}
                </Link>
            </div>

            <div className="px-4 pb-3">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search for milk, vegetables..."
                        className="w-full rounded-lg bg-gray-100 py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-brand/20"
                    />
                </div>
            </div>
        </header>
    );
}
