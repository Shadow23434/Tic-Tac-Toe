/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                bg: '#0b053b',
                neonPink: '#F140BA',
                neonCyan: '#3BFDFC',
                neonPurple: '#21074B',
                neonLightPink: '#D72FDE',
            },
            fontFamily: {
                heading: ['"Black Han Sans"', 'sans-serif'],
                body: ['Montserrat', 'sans-serif'],
            },
        },
    },
    plugins: [],
}