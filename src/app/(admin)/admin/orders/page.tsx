"use client";

import { ShoppingBag } from "lucide-react";

export default function AdminOrdersPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg-page p-4 pb-24">
            <div className="rounded-full bg-blue-50 p-6">
                <ShoppingBag size={48} className="text-brand" />
            </div>
            <h2 className="text-xl font-bold text-text-head">Manage Orders</h2>
            <p className="text-center text-gray-500">
                You have no pending orders at the moment.
            </p>
        </div>
    );
}
