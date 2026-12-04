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
          bg: '#09090B',
          surface: '#121215',
          border: '#27272A',
          accent: '#2563EB',
          whatsapp: '#16A34A',
          amber: '#F59E0B',
        },
      },
    },
  },
  plugins: [],
};
