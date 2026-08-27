tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        mono: ['Fira Code', 'monospace']
                    },
                    colors: {
                        brand: {
                            50: '#fdf8f3',
                            100: '#fbeee3',
                            200: '#f6d9c3',
                            300: '#efbd99',
                            400: '#e59a6d',
                            500: '#935518', /* Marca original do usuário */
                            600: '#b45b14',
                            700: '#964313',
                            800: '#793616',
                            900: '#632e16',
                            950: '#36150a',
                        },
                        dark: {
                            bg: '#000000',
                            card: '#0a0b10',
                            sidebar: '#000000',
                            border: '#1a1d2b',
                            hover: '#141724'
                        }
                    }
                }
            }
        }