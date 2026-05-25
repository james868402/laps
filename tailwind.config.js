/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        'card-bg': '#F0EDE5',
        'dark-brown': '#3C2A1E',
        'mid-brown': '#5C4A3A',
        'forest': '#4A7C59',
        'forest-dark': '#3A6347',
        'moss': '#D4E0D0',
        'moss-dark': '#A8C4A0',
        'warm-brown': '#C4B5A5',
        'muted': '#9C8B7A',
      },
      fontFamily: {
        sans: ['"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', '"Noto Sans SC"', 'sans-serif'],
      },
      animation: {
        'toast-in': 'toastIn 0.3s ease-out',
      },
      keyframes: {
        toastIn: {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
