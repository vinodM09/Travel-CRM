import { Config } from 'tailwindcss'

/** @type {Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                cream: '#F5EFE7',
                warmBrown: '#8B7355',
                darkBrown: '#3E2723',
                tan: '#D4A574',
                lightCream: '#FAF6F1',
            },
            fontFamily: {
                heading: ['Playfair Display', 'serif'],
                body: ['Lora', 'serif'],
                accent: ['Cormorant Garamond', 'serif'],
            },
        },
    },
    plugins: [],
}
