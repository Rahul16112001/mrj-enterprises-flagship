import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#05070D",
        foreground: "#F8FAFC",
        surface: {
          50: "#131B2E",
          100: "#0F172A",
          200: "#0A0E18",
          300: "#070A12",
          400: "#05070D",
        },
        brand: {
          cyan: "#00F0FF",
          blue: "#3B82F6",
          purple: "#8B5CF6",
          emerald: "#10B981",
          amber: "#F59E0B",
        },
        border: {
          subtle: "rgba(255, 255, 255, 0.08)",
          medium: "rgba(255, 255, 255, 0.15)",
          active: "rgba(0, 240, 255, 0.4)",
        }
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "cyber-grid": "linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
      },
      backgroundSize: {
        "cyber-grid": "32px 32px",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      animation: {
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
        "scan-line": "scanLine 8s linear infinite",
        "flow-data": "flowData 3s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.03)" },
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(1000%)" },
        },
        flowData: {
          "0%": { strokeDashoffset: "100" },
          "100%": { strokeDashoffset: "0" },
        }
      },
      boxShadow: {
        "glow-cyan": "0 0 30px -5px rgba(0, 240, 255, 0.3)",
        "glow-purple": "0 0 30px -5px rgba(139, 92, 246, 0.3)",
        "glow-blue": "0 0 30px -5px rgba(59, 130, 246, 0.3)",
        "glass": "0 8px 32px 0 rgba(0, 0, 0, 0.4)",
      }
    },
  },
  plugins: [],
};

export default config;
