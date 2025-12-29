/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx}'],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#FFF',
                    foreground: '#000',
                },
                secondary: {
                    DEFAULT: '#7695EC',
                    foreground: '#FFF',
                },
                tertiary: {
                    DEFAULT: '#47B960',
                    foreground: '#FFF',
                },
                destructive: {
                    DEFAULT: '#FF5151',
                    foreground: '#FFF',
                },
                background: {
                    DEFAULT: '#DDD',
                    card: '#FFF',
                },
                muted: {
                    DEFAULT: '#CCC',
                    foreground: '#777',
                },
                'dark-grey': '#999',
                border: '#E5E7EB',
            },
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('tailwindcss-animate'),
    ],
};
