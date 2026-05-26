/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        display: ["Space Grotesk", "Inter", "ui-sans-serif"]
      },
      colors: {
        ink: "#050816",
        panel: "rgba(13, 18, 38, 0.72)",
        cyanGlow: "#4fd8ff",
        violetGlow: "#a855f7",
        pinkGlow: "#ff4ecd"
      },
      boxShadow: {
        neon: "0 0 40px rgba(79, 216, 255, 0.25)",
        violet: "0 0 42px rgba(168, 85, 247, 0.28)"
      }
    }
  },
  plugins: []
};
