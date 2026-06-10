/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        mada: ['Mada', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Exact tokens pulled from the Figma file
        figma: {
          purple: '#7230d0',     // primary border / fills
          accent: '#8556c6',     // highlighted words (بحُب, name)
          underline: '#8a38f5',  // input underline
          gray: '#404040',       // disabled / footer
        },
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
