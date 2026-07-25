import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./config/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#F7F4EE",
          50: "#FBFAF6",
          100: "#F7F4EE",
          200: "#EDE8DE",
        },
        ink: {
          DEFAULT: "#0B0F1A",
          soft: "#1B2233",
          muted: "#4A5468",
        },
        navy: {
          DEFAULT: "#0A1A3A",
          deep: "#050D24",
        },
        cobalt: {
          DEFAULT: "#1F3DFF",
          50: "#EEF1FF",
          100: "#D7DEFF",
          400: "#5A73FF",
          500: "#1F3DFF",
          600: "#1830C7",
          700: "#132599",
        },
        stone: {
          150: "#EEECE6",
          250: "#DDD9CE",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "hero-xl": ["clamp(3.25rem, 8vw, 7.5rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        "hero-lg": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
        "display": ["clamp(2rem, 4vw, 3.25rem)", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "eyebrow": ["0.75rem", { lineHeight: "1", letterSpacing: "0.18em" }],
      },
      spacing: {
        gutter: "clamp(1.25rem, 4vw, 3rem)",
        section: "clamp(5rem, 10vw, 9rem)",
      },
      maxWidth: {
        shell: "1440px",
        prose: "68ch",
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,15,26,0.04), 0 8px 24px rgba(11,15,26,0.06)",
        raise: "0 2px 4px rgba(11,15,26,0.04), 0 24px 64px -12px rgba(11,15,26,0.14)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
