/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      backgroundImage: {
        'swiper-card-1': "url('/src/assets/slider/productive.jpg')",
        'swiper-card-2': "url('/src/assets/slider/creative.jpg')",
        'swiper-card-3': "url('/src/assets/slider/learning.jpg')",
        'swiper-card-4': "url('/src/assets/slider/entertaint.jpg')",
        'swiper-card-5': "url('/src/assets/slider/pencil.jpg')",
        'swiper-card-6': "url('/src/assets/slider/ipados.jpg')",
      },
      fontSize: {
        xxs: ['10px', '12px'],
        heading: ['80px', '84px'],
        subheading: ['28px', '32px'],
      },
      fontFamily: {
        lato: ['Lato', 'sans-serif'],
      },
      colors: {
        background: '#FAFAFC',
        red: {
          apple: '#b64400',
        },
        black: {
          apple: '#1d1d1f',
        },
        blue: {
          apple: '#0066CC',
        },
        finish: {
          'space-black': '#2E2C2E',
          silver: '#E3E4E5',
        },
      },
    },
  },
  plugins: [],
};
