"use client";

import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { SLOTS } from "@/lib/constants";

interface SlotPickerProps {
    selectedSlot: string;
    onSelect: (slotId: string) => void;
}

export function SlotPicker({ selectedSlot, onSelect }: SlotPickerProps) {
    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {SLOTS.map((slot) => {
                const Icon = slot.icon === 'Sun' ? Sun : Moon;
                const isSelected = selectedSlot === slot.id;

                return (
                    <button
                        key={slot.id}
                        onClick={() => onSelect(slot.id)}
                        className={cn(
                            "flex items-center gap-3 rounded-lg border p-4 transition-all hover:bg-gray-50",
                            isSelected
                                ? "border-success bg-success/5 ring-1 ring-success"
                                : "border-gray-200"
                        )}
                    >
                        <div
                            className={cn(
                                "flex h-10 w-10 items-center justify-center rounded-full",
                                isSelected ? "bg-success text-white" : "bg-gray-100 text-gray-500"
                            )}
                        >
                            <Icon size={20} />
                        </div>
                        <div className="text-left">
                            <p className="font-semibold text-text-head">{slot.label}</p>
                            <p className="text-xs text-gray-500">{slot.time}</p>
                        </div>
                    </button>
                );
            })}
        </div>
    );
}
