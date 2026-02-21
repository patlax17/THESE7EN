import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                black: "#0B0B0B",
                charcoal: "#1A1A1A",
                amber: {
                    DEFAULT: "#C8922E",
                    dark: "#8C6B3C",
                },
                offwhite: "#F5F2ED",
                "se7en-black": "#0B0B0B",
                "se7en-charcoal": "#1A1A1A",
                "se7en-amber": "#C8922E",
                "se7en-bronze": "#8C6B3C",
                "se7en-offwhite": "#F5F2ED",
            },
            fontFamily: {
                serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
                sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
            },
            fontSize: {
                "display-xl": ["clamp(3.5rem,8vw,7rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
                "display-lg": ["clamp(2.5rem,5vw,4.5rem)", { lineHeight: "1", letterSpacing: "-0.02em" }],
                "display-md": ["clamp(1.75rem,3vw,2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
                "label-sm": ["0.7rem", { lineHeight: "1", letterSpacing: "0.2em" }],
                "label-md": ["0.8rem", { lineHeight: "1", letterSpacing: "0.18em" }],
            },
            spacing: {
                "18": "4.5rem",
                "22": "5.5rem",
                "88": "22rem",
                "128": "32rem",
            },
            maxWidth: {
                "8xl": "90rem",
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
                "hero-overlay": "linear-gradient(to bottom, rgba(11,11,11,0.3) 0%, rgba(11,11,11,0.7) 60%, rgba(11,11,11,0.95) 100%)",
            },
            animation: {
                "fade-in": "fadeIn 0.8s ease-out forwards",
                "fade-up": "fadeUp 0.8s ease-out forwards",
                "marquee": "marquee 30s linear infinite",
                "pulse-slow": "pulse 4s cubic-bezier(0.4,0,0.6,1) infinite",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                fadeUp: {
                    "0%": { opacity: "0", transform: "translateY(24px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                marquee: {
                    "0%": { transform: "translateX(0)" },
                    "100%": { transform: "translateX(-50%)" },
                },
            },
            transitionTimingFunction: {
                "out-expo": "cubic-bezier(0.16,1,0.3,1)",
            },
        },
    },
    plugins: [],
};

export default config;
