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
        // Apple-style light surfaces
        paper: "#ffffff",
        mist: "#f5f5f7",
        fog: "#fbfbfd",
        graphite: "#1d1d1f",
        slate: "#6e6e73",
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
          deep: "#e0701a",
        },
        saffron: {
          DEFAULT: "#ff9933",
          light: "#ffc069",
          deep: "#e0701a",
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
        glass: "0 8px 30px rgba(0,0,0,0.08)",
        card: "0 18px 50px -24px rgba(0,0,0,0.22)",
        soft: "0 2px 14px rgba(0,0,0,0.06)",
        gold: "0 10px 30px -10px rgba(201,161,90,0.5)",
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
