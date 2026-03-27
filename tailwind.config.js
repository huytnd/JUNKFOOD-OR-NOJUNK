/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#fff9ef",
        ink: "#1f2937",
        coral: "#f97316",
        mint: "#34d399",
        butter: "#facc15"
      },
      boxShadow: {
        card: "0 20px 60px rgba(15, 23, 42, 0.12)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top, rgba(255,255,255,0.85), rgba(255,255,255,0) 55%), linear-gradient(135deg, rgba(249,115,22,0.18), rgba(52,211,153,0.18))"
      }
    }
  },
  plugins: []
};
