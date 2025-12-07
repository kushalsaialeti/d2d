"use client";

import Image from "next/image";
import { Plus, Minus, Trash2 } from "lucide-react";
import { CartItem } from "@/types";
import { useCart } from "@/hooks/use-cart";

interface HorizontalCardProps {
    item: CartItem;
}

export function HorizontalCard({ item }: HorizontalCardProps) {
    const { addItem, decreaseItem, removeItem } = useCart();

    return (
        <div className="flex w-full items-center gap-3 rounded-lg border bg-white p-3 shadow-sm">
            <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-gray-100">
                <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                />
            </div>
            <div className="flex flex-1 flex-col">
                <div className="flex justify-between">
                    <div>
                        <h4 className="font-semibold text-text-head line-clamp-1">{item.name}</h4>
                        <p className="text-sm text-gray-500">{item.variant}</p>
                    </div>
                    <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
                <div className="mt-2 flex items-center justify-between">
                    <p className="font-bold text-brand">₹{item.price * item.quantity}</p>
                    <div className="flex items-center gap-3 rounded-md bg-gray-100 px-2 py-1">
                        <button
                            onClick={() => decreaseItem(item.id)}
                            className="rounded bg-white p-1 shadow-sm hover:bg-gray-50"
                        >
                            <Minus size={14} className="text-gray-600" />
                        </button>
                        <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                        <button
                            onClick={() => addItem(item)}
                            className="rounded bg-white p-1 shadow-sm hover:bg-gray-50"
                        >
                            <Plus size={14} className="text-gray-600" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
