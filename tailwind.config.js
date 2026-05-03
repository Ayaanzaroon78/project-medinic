/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        mednic: {
          teal: "#00B5A5",
          navy: "#0D2B4E",
          sky: "#1A6FB5",
          soft: "#F5F9FC",
          gray: "#6B7B99",
          red: "#D63031",
          green: "#00B894"
        }
      },
      boxShadow: {
        card: "0 18px 45px rgba(13, 43, 78, 0.10)",
        float: "0 24px 70px rgba(13, 43, 78, 0.18)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
