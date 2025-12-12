import type { Config } from "tailwindcss";

const config: Config = {
    content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                card: "hsl(var(--card))",
                border: "hsl(var(--border))"
            },
            boxShadow: {
                glow: "0 0 0 1px rgba(255,255,255,.12), 0 12px 60px rgba(124,58,237,.22)"
            }
        }
    },
    plugins: []
};

export default config;


