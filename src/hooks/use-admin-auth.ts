import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface AdminAuthState {
    isAuthenticated: boolean;
    login: (pin: string) => boolean;
    logout: () => void;
}

const PIN = "1234"; // Simple mock PIN

export const useAdminAuth = create<AdminAuthState>()(
    persist(
        (set) => ({
            isAuthenticated: false,
            login: (pin) => {
                if (pin === PIN) {
                    set({ isAuthenticated: true });
                    return true;
                }
                return false;
            },
            logout: () => set({ isAuthenticated: false }),
        }),
        {
            name: "admin-auth",
            storage: createJSONStorage(() => sessionStorage), // Session storage is safer for auth
        }
    )
);
