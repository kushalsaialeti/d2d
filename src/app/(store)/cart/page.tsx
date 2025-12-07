"use client";

import { useCart } from "@/hooks/use-cart";
import { HorizontalCard } from "@/components/product/horizontal-card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ChevronLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CartPage() {
    const { items, needsCooling, toggleCooling, getCartTotal } = useCart();
    const router = useRouter();
    const { subtotal, deliveryFee, coolingFee, total } = getCartTotal();

    if (items.length === 0) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg-page p-4">
                <div className="rounded-full bg-gray-100 p-6">
                    <ShoppingBag size={48} className="text-gray-400" />
                </div>
                <h2 className="text-xl font-bold text-text-head">Your cart is empty</h2>
                <p className="text-center text-gray-500">
                    Looks like you haven't added anything to your cart yet.
                </p>
                <Button onClick={() => router.push("/")}>Start Shopping</Button>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col bg-bg-page pb-32">
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center gap-3 bg-white px-4 py-3 shadow-sm">
                <button onClick={() => router.back()} className="p-1">
                    <ChevronLeft size={24} />
                </button>
                <h1 className="text-lg font-bold text-text-head">My Cart</h1>
            </div>

            <div className="flex-1 space-y-6 p-4">
                {/* Cart Items */}
                <div className="space-y-3">
                    {items.map((item) => (
                        <HorizontalCard key={item.id} item={item} />
                    ))}
                </div>

                {/* Upsell / Cooling Toggle */}
                <div className="flex items-center justify-between rounded-lg bg-blue-50 p-4 border border-blue-100">
                    <div className="space-y-1">
                        <p className="font-semibold text-brand">Needs Refrigeration?</p>
                        <p className="text-xs text-blue-600">Add insulated bag (+₹15.00)</p>
                    </div>
                    <Switch checked={needsCooling} onCheckedChange={toggleCooling} />
                </div>

                {/* Bill Details */}
                <div className="rounded-lg bg-white p-4 shadow-sm space-y-3">
                    <h3 className="font-bold text-text-head">Bill Details</h3>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span>₹{subtotal}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Delivery Fee</span>
                            <span className={deliveryFee === 0 ? "text-success" : ""}>
                                {deliveryFee === 0 ? "Free" : `₹${deliveryFee}`}
                            </span>
                        </div>
                        {needsCooling && (
                            <div className="flex justify-between text-gray-600">
                                <span>Cooling Charge</span>
                                <span>₹{coolingFee}</span>
                            </div>
                        )}
                        <div className="border-t pt-2 flex justify-between font-bold text-lg text-text-head">
                            <span>Grand Total</span>
                            <span>₹{total}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sticky Footer */}
            <div className="fixed bottom-0 left-0 right-0 bg-white p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
                <Button className="w-full text-lg py-6" onClick={() => router.push("/checkout")}>
                    <div className="flex w-full items-center justify-between">
                        <span>Proceed to Checkout</span>
                        <span className="font-bold bg-white/20 px-2 py-1 rounded">₹{total}</span>
                    </div>
                </Button>
            </div>
        </div>
    );
}
