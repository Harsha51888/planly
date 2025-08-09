// tailwind.config.js
module.exports = {
  // This line tells Tailwind where to find your HTML and React components
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  // This is the crucial line for dark mode!
  // It tells Tailwind to enable dark mode based on the presence of the 'dark' class on the <html> element.
  darkMode: 'class', // Enables dark mode based on a class on the HTML tag
  theme: {
    extend: {},
  },
  plugins: [],
};