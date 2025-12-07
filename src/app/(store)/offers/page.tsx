"use client";

import { Tag } from "lucide-react";

export default function OffersPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg-page p-4 pb-24">
            <div className="rounded-full bg-green-50 p-6">
                <Tag size={48} className="text-success" />
            </div>
            <h2 className="text-xl font-bold text-text-head">No Offers Available</h2>
            <p className="text-center text-gray-500">
                Check back later for exciting deals and discounts!
            </p>
        </div>
    );
}
