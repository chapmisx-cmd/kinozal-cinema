import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Opora Studio Palette: Sage, Terracotta, Warm Cream, Graphite
        sage: {
          50: "#f4f6f4",
          100: "#e5eae5",
          200: "#cbd5cb",
          300: "#a6b9a6",
          400: "#7c977c",
          500: "#5a775a",
          600: "#455d45",
          700: "#374a37",
          800: "#2d3b2d",
          900: "#263226",
          950: "#131a13",
        },
        terracotta: {
          50: "#fdf6f3",
          100: "#fbebe4",
          200: "#f6d8ca",
          300: "#eebca5",
          400: "#e39775",
          500: "#d9784e",
          600: "#c85f35",
          700: "#a64b28",
          800: "#863e24",
          900: "#6e3521",
        },
        graphite: {
          50: "#f7f7f8",
          100: "#eeeef0",
          200: "#dadbe0",
          300: "#b9bac3",
          400: "#9193a0",
          500: "#737583",
          600: "#5d5e6b",
          700: "#4b4c56",
          800: "#2b2c32",
          900: "#1a1b1e",
          950: "#111214",
        },
        cream: {
          50: "#fdfcf9",
          100: "#faf7f2",
          200: "#f4ede2",
          300: "#ebdecb",
          400: "#dec7ae",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};

export default config;
