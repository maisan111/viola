import { p } from 'framer-motion/client';

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
   
          fontFamily: {
            Roman_SD: ["Roman_SD", "sans-serif"],
            Nicholas: ["Nicholas", "sans-serif"],
            Restweek: ["Restweek", "sans-serif"],
            Imprima: ["Imprima", "sans-serif"],
            Cormorant: ["Cormorant Infant", "serif"],
            Pontano: ["Pontano Sans", "sans-serif"],
            Computerist: ["Computerist", "serif"],
            Hind_Guntur: ["Hind Guntur", "sans-serif"],
            Nunito: ["Nunito", "sans-serif"],
            proza: ["Proza Libre", "sans-serif"],
            Cormorant_Garamond: ["Cormorant Garamond", "serif"],
            Poppins: ["Poppins", "sans-serif"],
          },
        },
        
 
  },
  plugins: [],
};
