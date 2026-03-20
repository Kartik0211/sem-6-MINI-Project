/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F8F9FA',
        primary: '#1A1C1E',
        accent: '#1DE9B6',
        secondary: '#6C757D',
        border: '#E9ECEF',
        card: '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0, 0, 0, 0.05)',
        'soft-hover': '0 10px 25px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
}
