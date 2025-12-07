"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { create } from "zustand";

interface FeedbackStore {
    message: string | null;
    type: "success" | "error";
    show: (message: string, type?: "success" | "error") => void;
    hide: () => void;
}

export const useFeedback = create<FeedbackStore>((set) => ({
    message: null,
    type: "success",
    show: (message, type = "success") => {
        set({ message, type });
        setTimeout(() => {
            set({ message: null });
        }, 2000);
    },
    hide: () => set({ message: null }),
}));

export function FeedbackToast() {
    const { message, type, hide } = useFeedback();

    return (
        <AnimatePresence>
            {message && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.8 }}
                    className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 transform rounded-full bg-white px-6 py-3 shadow-lg ring-1 ring-black/5"
                    onClick={hide}
                >
                    <div className="flex items-center gap-3">
                        {type === "success" ? (
                            <CheckCircle className="text-success" size={24} />
                        ) : (
                            <XCircle className="text-red-500" size={24} />
                        )}
                        <span className="font-medium text-text-head">{message}</span>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
