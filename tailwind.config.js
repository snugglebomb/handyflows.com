/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          light: '#f8fafc',
          dark: '#101112',
          dim: '#18181b',
        },
        surface: {
          light: '#fff',
          dark: '#18181b',
          dim: '#232326',
        },
        card: {
          light: '#f3f4f6',
          dark: '#232326',
          dim: '#232326',
        },
        border: {
          light: '#e5e7eb',
          dark: '#232326',
          dim: '#232326',
        },
        accent: {
          light: '#10b981',
          dark: '#34d399',
          dim: '#22c55e',
        },
        accentFg: {
          light: '#fff',
          dark: '#101112',
          dim: '#18181b',
        },
        ring: {
          light: '#a7f3d0',
          dark: '#059669',
          dim: '#059669',
        },
      },
    },
  },
  plugins: [],
};
