/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            screens: {
                desktop: '1366px',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0) translateX(0) rotate(0deg)' },
                    '33%': { transform: 'translateY(-12px) translateX(8px) rotate(3deg)' },
                    '66%': { transform: 'translateY(-6px) translateX(-6px) rotate(-2deg)' },
                },
                breathe: {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.15)' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                softPulse: {
                    '0%, 100%': { opacity: '0.6' },
                    '50%': { opacity: '1' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
            },
            animation: {
                float: 'float 8s ease-in-out infinite',
                breathe: 'breathe 6s ease-in-out infinite',
                fadeIn: 'fadeIn 0.6s ease-out forwards',
                softPulse: 'softPulse 3s ease-in-out infinite',
            },
        },
    },
    plugins: [],
}
