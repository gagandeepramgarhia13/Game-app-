/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        'xlg': "1120px",
        'xxs': '440px',
        'xxlg': '1280px'
      },
      colors: {
        orangeColor: '#EE626A',
        blueColor: '#0171F8',
        grayColor: '#F7F7F7'
      },
      boxShadow: {
        'navShadow': 'rgba(50, 50, 93, 0.25) 0px 13px 27px -5px, rgba(0, 0, 0, 0.3) 0px 8px 16px -8px;',
        'cardShadow': 'rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;'
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
