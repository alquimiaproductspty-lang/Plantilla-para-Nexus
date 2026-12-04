/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        workshop: {
          bg: '#0B0F19',
          surface: '#111827',
          border: '#1F2937',
          accent: '#2563EB',
          amber: '#F59E0B',
        },
      },
    },
  },
  plugins: [],
};
