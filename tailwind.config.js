/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // ADD YOUR DBN BRAND COLORS HERE
        'dbn': {
          'primary': '#1e40af',    // Replace with DBN primary blue
          'secondary': '#059669',  // Replace with DBN secondary green
          'accent': '#dc2626',     // Replace with DBN accent color
          'light': '#f8fafc',      // Light background
          'dark': '#1e293b'        // Dark text
        }
      }
    },
  },
  plugins: [],
};
