"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAdminAuth } from "@/hooks/use-admin-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
    const [pin, setPin] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();
    const { login } = useAdminAuth();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (login(pin)) {
            router.push("/admin/dashboard");
        } else {
            setError("Invalid PIN");
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-sm space-y-6 rounded-2xl bg-white p-8 shadow-lg">
                <div className="flex flex-col items-center gap-2 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-brand">
                        <Lock size={24} />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">Admin Login</h1>
                    <p className="text-sm text-gray-500">Enter your secure PIN to continue.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                        <Input
                            type="password"
                            placeholder="Enter PIN"
                            value={pin}
                            onChange={(e) => {
                                setPin(e.target.value);
                                setError("");
                            }}
                            className="text-center text-lg tracking-widest h-12"
                            maxLength={4}
                        />
                        {error && <p className="text-center text-sm font-medium text-red-500">{error}</p>}
                    </div>

                    <Button type="submit" className="w-full h-12 text-base">
                        Access Dashboard
                    </Button>
                </form>

                <p className="text-center text-xs text-gray-400">
                    For demo purposes, the PIN is <strong>1234</strong>
                </p>
            </div>
        </div>
    );
}
