import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        md: "2rem",
        lg: "3rem",
      },
      screens: {
        "2xl": "1440px",
      },
    },
    extend: {
      colors: {
        bone: {
          DEFAULT: "#F5F1EA",
          50: "#FBF9F4",
          100: "#F5F1EA",
          200: "#EAE3D5",
          300: "#DCD2BE",
        },
        ink: {
          DEFAULT: "#0E0D0B",
          950: "#070605",
          900: "#0E0D0B",
          800: "#1A1815",
          700: "#2A2622",
          600: "#3D3833",
        },
        cognac: {
          DEFAULT: "#7A4A2B",
          50: "#F5EBE2",
          100: "#E6D0BA",
          300: "#C39271",
          500: "#7A4A2B",
          600: "#623A21",
          700: "#4A2C19",
        },
        tobacco: {
          DEFAULT: "#3D2A1B",
          500: "#3D2A1B",
          700: "#2B1D12",
          900: "#1A1109",
        },
        rust: {
          DEFAULT: "#C0532E",
          400: "#D86F46",
          500: "#C0532E",
          600: "#9F4123",
        },
        muted: {
          DEFAULT: "#8A8278",
          fg: "#5A5249",
        },
        line: "#E2D9C8",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": [
          "clamp(3.5rem, 9vw, 8rem)",
          { lineHeight: "0.95", letterSpacing: "-0.03em" },
        ],
        "display-lg": [
          "clamp(2.5rem, 6vw, 5.5rem)",
          { lineHeight: "0.98", letterSpacing: "-0.025em" },
        ],
        "display-md": [
          "clamp(2rem, 4.5vw, 3.75rem)",
          { lineHeight: "1.02", letterSpacing: "-0.02em" },
        ],
        "display-sm": [
          "clamp(1.5rem, 3vw, 2.5rem)",
          { lineHeight: "1.08", letterSpacing: "-0.015em" },
        ],
        eyebrow: ["0.75rem", { lineHeight: "1", letterSpacing: "0.18em" }],
      },
      letterSpacing: {
        "ultra-wide": "0.22em",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(14, 13, 11, 0.04), 0 8px 24px rgba(14, 13, 11, 0.06)",
        lift: "0 20px 60px -12px rgba(14, 13, 11, 0.18)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "image-reveal": {
          "0%": { clipPath: "inset(100% 0 0 0)" },
          "100%": { clipPath: "inset(0 0 0 0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        "image-reveal": "image-reveal 1s cubic-bezier(0.77, 0, 0.175, 1) both",
        shimmer: "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
