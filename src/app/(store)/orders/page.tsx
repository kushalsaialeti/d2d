"use client";

import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function OrdersPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg-page p-4 pb-24">
            <div className="rounded-full bg-blue-50 p-6">
                <ShoppingBag size={48} className="text-brand" />
            </div>
            <h2 className="text-xl font-bold text-text-head">No Orders Yet</h2>
            <p className="text-center text-gray-500">
                You haven't placed any orders yet. Start shopping!
            </p>
            <Link href="/">
                <Button>Browse Products</Button>
            </Link>
        </div>
    );
}
