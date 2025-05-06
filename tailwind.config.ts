
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		// Only black and white colors
		colors: {
			black: '#000000',
			white: '#FFFFFF',
			transparent: 'transparent',
			current: 'currentColor',
		},
		extend: {
			fontFamily: {
				mono: ['IBM Plex Mono', 'monospace'],
			},
			animation: {
				blink: 'blink 1s step-start infinite',
				'fade-in': 'fadeIn 0.3s ease-in-out',
			},
			keyframes: {
				blink: {
					'0%, 100%': { opacity: '1' },
					'50%': { opacity: '0' },
				},
				fadeIn: {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' },
				}
			},
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
