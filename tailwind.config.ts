import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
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
        gold: "hsl(var(--gold))",
        "gold-dim": "hsl(var(--gold-dim))",
        rose: "hsl(var(--rose))",
        emerald: "hsl(var(--emerald))",
        "slate-blue": "hsl(var(--slate-blue))",
        // Homepage (VIP manager page) palette: warm violet-black, ivory text, gold + Telegram blue actions.
        vip: {
          ink: "hsl(var(--vip-ink))",
          surface: "hsl(var(--vip-surface))",
          ivory: "hsl(var(--vip-ivory))",
          mist: "hsl(var(--vip-mist))",
          haze: "hsl(var(--vip-haze))",
          dusk: "hsl(var(--vip-dusk))",
          gold: {
            DEFAULT: "hsl(var(--vip-gold))",
            hover: "hsl(var(--vip-gold-hover))",
            foreground: "hsl(var(--vip-gold-foreground))",
          },
          telegram: {
            DEFAULT: "hsl(var(--vip-telegram))",
            hover: "hsl(var(--vip-telegram-hover))",
          },
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      fontFamily: {
        // Scoped to the homepage only (font-inter / font-fraunces); loaded from Google Fonts in index.html.
        inter: ["Inter", "system-ui", "sans-serif"],
        fraunces: ["Fraunces", "Georgia", "serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      transitionTimingFunction: {
        "out-strong": "cubic-bezier(0.23, 1, 0.32, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "float-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "bounce-subtle": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "float-up": "float-up 0.6s ease-out forwards",
        "fade-in": "fade-in 0.4s ease-out forwards",
        "bounce-subtle": "bounce-subtle 2s ease-in-out infinite",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    // `pointer-hover:` = hover styles only on devices that really hover (no sticky hover after a tap).
    plugin(({ addVariant }) => {
      addVariant("pointer-hover", "@media (hover: hover) and (pointer: fine) { &:hover }");
      addVariant("group-pointer-hover", "@media (hover: hover) and (pointer: fine) { :merge(.group):hover & }");
    }),
  ],
} satisfies Config;
