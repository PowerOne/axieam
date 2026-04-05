/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#004AAD",
          secondary: "#00BFA6",
          accent: "#F5A623",
        },
      },
      fontFamily: {
        heading: ["var(--font-roboto)", "system-ui", "sans-serif"],
        body: ["var(--font-open-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #004AAD 0%, #003580 40%, #002a66 100%)",
        "hero-gradient-dark":
          "linear-gradient(135deg, #0a1628 0%, #0d2847 45%, #0a1f3d 100%)",
      },
      keyframes: {
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        "gradient-slow": "gradientShift 12s ease infinite",
      },
    },
  },
  plugins: [],
};
