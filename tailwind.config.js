/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm paper ramp (sandstone & marble). Text: graphite > slate > muted.
        paper: "#fdfbf7",
        mist: "#f7f4ee",
        fog: "#f1ece3",
        graphite: "#1f1b16",
        slate: "#5e554a",
        muted: "#7b7266",
        // Dark tokens kept for image heroes / overlays
        ink: {
          DEFAULT: "#0d0b08",
          soft: "#17130d",
          muted: "#2a2419",
        },
        cream: {
          DEFAULT: "#f7f1e6",
          soft: "#efe6d5",
        },
        // "gold" tokens now carry Indian saffron tones (kept the name to avoid churn)
        gold: {
          DEFAULT: "#ff9933",
          light: "#ffc069",
          deep: "#b4520f",
        },
        saffron: {
          DEFAULT: "#ff9933",
          light: "#ffc069",
          deep: "#b4520f",
        },
        // Vibrant secondary accents for maximalist pops
        rose: {
          DEFAULT: "#e23e6b",
          deep: "#b5179e",
        },
        peacock: {
          DEFAULT: "#0e8f8f",
          deep: "#0a6b6b",
        },
        royal: {
          DEFAULT: "#7c2d12",
          deep: "#5a1f0c",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        // Neutral, small shadows only. "gold" kept as a name so old uses stop glowing.
        glass: "0 8px 24px rgba(31,27,22,0.06)",
        card: "0 8px 24px rgba(31,27,22,0.08)",
        soft: "0 1px 2px rgba(31,27,22,0.05)",
        gold: "0 1px 2px rgba(31,27,22,0.08)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blink: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      animation: {
        shimmer: "shimmer 6s linear infinite",
        floaty: "floaty 5s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};
