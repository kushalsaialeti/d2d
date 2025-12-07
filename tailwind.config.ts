import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: "#1A73E8",
                success: "#34C759",
                warning: "#F59E0B",
                "bg-page": "#F8FAFF",
                "text-head": "#0A1A2F",

                // Shadcn / Standard UI colors
                border: "#e2e8f0",
                input: "#e2e8f0",
                ring: "#1A73E8",
                background: "#ffffff",
                foreground: "#0A1A2F",
                primary: {
                    DEFAULT: "#1A73E8",
                    foreground: "#ffffff",
                },
                secondary: {
                    DEFAULT: "#f1f5f9",
                    foreground: "#0f172a",
                },
                destructive: {
                    DEFAULT: "#ef4444",
                    foreground: "#ffffff",
                },
                muted: {
                    DEFAULT: "#f1f5f9",
                    foreground: "#64748b",
                },
                accent: {
                    DEFAULT: "#f1f5f9",
                    foreground: "#0f172a",
                },
                popover: {
                    DEFAULT: "#ffffff",
                    foreground: "#0A1A2F",
                },
                card: {
                    DEFAULT: "#ffffff",
                    foreground: "#0A1A2F",
                },
            },
        },
    },
    plugins: [],
};
export default config;
