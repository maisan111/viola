/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        marquee: {
          "0%": {
            transform: "translateX(0%)",
          },
          "100%": {
            transform: "translateX(-50%)",
          },
        },
      },
      drift: {
        "0%, 100%": {
          backgroundPosition: "0% 50%",
        },
        "50%": {
          backgroundPosition: "100% 50%",
        },
      },
    },
      animation: {
        marquee: "marquee 35s linear infinite",
        drift: "drift 15s ease-in-out infinite",
      },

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
  
  plugins: [],
};
