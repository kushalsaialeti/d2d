"use client";

import { motion } from "framer-motion";
import { User, Settings, LogOut, LayoutDashboard, Sparkles, Trophy, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const MenuCard = ({
    icon: Icon,
    title,
    subtitle,
    colorClass = "bg-blue-50 text-brand",
    href
}: {
    icon: any,
    title: string,
    subtitle?: string,
    colorClass?: string,
    href?: string
}) => {
    const CardContent = (
        <div className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm transition-all hover:shadow-md">
            <div className={`rounded-full p-3 ${colorClass}`}>
                <Icon size={24} />
            </div>
            <div className="flex-1">
                <p className="font-bold text-text-head">{title}</p>
                {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
            </div>
        </div>
    );

    return href ? (
        <Link href={href}>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                {CardContent}
            </motion.div>
        </Link>
    ) : (
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            {CardContent}
        </motion.div>
    );
};

export default function AccountPage() {
    return (
        <div className="flex min-h-screen flex-col bg-bg-page pb-24">
            {/* Gamified Profile Header */}
            <div className="relative overflow-hidden bg-white pb-8 pt-8 shadow-sm">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-yellow-100 opacity-50 blur-2xl"></div>
                <div className="absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-brand/10 opacity-50 blur-2xl"></div>

                <div className="relative z-10 flex flex-col items-center gap-4 px-6">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="relative"
                    >
                        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-tr from-brand to-blue-400 p-1 shadow-lg">
                            <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
                                <User size={40} className="text-gray-400" />
                            </div>
                        </div>
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.3 }}
                            className="absolute bottom-0 right-0 rounded-full bg-yellow-400 p-1.5 shadow-md border-2 border-white"
                        >
                            <Sparkles size={16} className="text-white" />
                        </motion.div>
                    </motion.div>

                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-text-head">Guest Shopper</h2>
                        <p className="text-sm text-gray-500">+91 98765 43210</p>
                    </div>

                    {/* Level Progress */}
                    <div className="w-full max-w-xs space-y-2 rounded-xl bg-gray-50 p-3">
                        <div className="flex items-center justify-between text-xs font-bold text-gray-600">
                            <span className="flex items-center gap-1 text-yellow-600">
                                <Trophy size={14} /> Level 1
                            </span>
                            <span>50 / 100 XP</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "50%" }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="h-full bg-yellow-400"
                            />
                        </div>
                        <p className="text-[10px] text-center text-gray-400">Shop more to unlock deals!</p>
                    </div>
                </div>
            </div>

            <div className="mt-6 flex-1 space-y-4 px-4">
                <h3 className="px-1 text-sm font-bold text-gray-500 uppercase tracking-wider">Menu</h3>

                {/* Admin Link for Demo */}
                <MenuCard
                    href="/admin/dashboard"
                    icon={LayoutDashboard}
                    title="Admin Dashboard"
                    subtitle="Manage products and orders"
                    colorClass="bg-indigo-100 text-indigo-600"
                />

                <MenuCard
                    icon={Settings}
                    title="Settings"
                    subtitle="Notifications, Privacy"
                    colorClass="bg-gray-100 text-gray-600"
                />

                <MenuCard
                    icon={LogOut}
                    title="Logout"
                    subtitle="See you soon!"
                    colorClass="bg-red-50 text-red-500"
                />
            </div>
        </div>
    );
}
