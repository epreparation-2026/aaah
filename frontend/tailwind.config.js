/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        background: "#F8FAFC",
        card: "#FFFFFF",
        border: "#E5E7EB",
        text: "#1F2937",
      },
    },
  },
  plugins: [],
};
