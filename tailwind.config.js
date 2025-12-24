/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0a0a0a',     // Почти черный фон
        card: '#171717',     // Цвет карточек
        txt: '#ededed',      // Белый текст (не слепит)
        muted: '#525252'     // Серый для второстепенного
      }
    },
  },
  plugins: [],
}