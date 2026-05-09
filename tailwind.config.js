/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
       red: '#FF6231'
      },
      fontFamily: {
        Darker: ["Darker Grotesque", "sans-serif"],
        Roboto: ["Roboto", "sans-serif"],
        Codystar: ["Codystar", "sans-serif"],
      }, 
    },
  },
  plugins: [],
};
