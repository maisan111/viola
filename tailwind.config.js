

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        Imprima: ["Imprima", "sans-serif"],

        Computerist: ["Computerist", "serif"],
        Hind_Guntur: ["Hind Guntur", "sans-serif"],

        Poppins: ["Poppins", "sans-serif"],

        //arabic fonts

        adobe_arabic: ["adobe_arabic", "sans-serif"],

        Camel: ["Camel", "sans-serif"],
      },
    },
  },
  plugins: [],
};
