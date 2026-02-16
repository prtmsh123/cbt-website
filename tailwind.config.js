/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0F766E', // teal
        secondary: '#7C3AED', // violet
        accent: '#F59E0B', // amber
        text: '#0F172A', // slate-900
        bg: '#F3F4F6', // gray-100
      },
    },
  },
  plugins: [],
}
