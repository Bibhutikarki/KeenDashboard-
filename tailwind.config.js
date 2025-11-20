/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./App.tsx",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'keen-dark-blue': '#202B46',
        'keen-dark-blue-secondary': '#33446C',
        'keen-dark-blue-tertiary': '#3a4766',
        'keen-primary': '#3E97FF',
        'keen-light-gray': '#F4F6FA',
        'keen-text-primary': '#181C32',
        'keen-text-secondary': '#A1A5B7',
        'keen-text-tertiary': '#5E6278',
        'keen-success': '#50CD89',
        'keen-success-light': '#E8FFF3',
      },
      backgroundImage: {
        'pages-dropdown': "url('https://preview.keenthemes.com/keen/demo1/assets/media/misc/menu-header-bg.jpg')",
        'layout-dropdown': "url('https://preview.keenthemes.com/keen/demo1/assets/media/misc/layout-builder.png')",
      }
    },
  },
  plugins: [],
}