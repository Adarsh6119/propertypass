// One neutral scale with a faint green tint, used for both `gray` and `slate`
// so text, borders and dark sections all sit in the same family as the brand green.
const neutral = {
	50: '#f7f8f6',
	100: '#f0f2ef',
	200: '#e2e6e2',
	300: '#cbd2cd',
	400: '#98a39c',
	500: '#6a776f',
	600: '#4c5a52',
	700: '#35433b',
	800: '#1d2f26',
	900: '#11231a',
	950: '#0a1711',
};

/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ["class"],
	content: [
		'./pages/**/*.{js,jsx}',
		'./components/**/*.{js,jsx}',
		'./app/**/*.{js,jsx}',
		'./src/**/*.{js,jsx}',
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: { DEFAULT: '1.25rem', md: '2rem' },
			screens: {
				'2xl': '1240px'
			}
		},
		extend: {
			// The site uses the device's own UI font (Tailwind's default sans stack), as it
			// did before the redesign: no web font to download. `font-display` marks
			// headings, prices and big numbers; it is the same family, set heavier in globals.css.
			fontFamily: {
				display: ['ui-sans-serif', 'system-ui', 'sans-serif', '"Apple Color Emoji"', '"Segoe UI Emoji"', '"Segoe UI Symbol"', '"Noto Color Emoji"'],
			},
			// Calmer weights: nothing on the site needs 800/900.
			fontWeight: {
				bold: '600',
				extrabold: '700',
				black: '700',
			},
			// Softer corners than the Tailwind defaults for the large sizes.
			borderRadius: {
				xl: '0.625rem',
				'2xl': '0.875rem',
				'3xl': '1.125rem',
			},
			// Low, wide, green-tinted shadows instead of heavy black ones.
			boxShadow: {
				sm: '0 1px 2px rgba(17, 35, 26, 0.05)',
				DEFAULT: '0 1px 3px rgba(17, 35, 26, 0.07), 0 1px 2px rgba(17, 35, 26, 0.04)',
				md: '0 4px 12px -2px rgba(17, 35, 26, 0.08)',
				lg: '0 10px 24px -6px rgba(17, 35, 26, 0.10)',
				xl: '0 18px 40px -12px rgba(17, 35, 26, 0.14)',
				'2xl': '0 28px 56px -16px rgba(17, 35, 26, 0.18)',
			},
			// Hover zooms were large enough to feel like a toy.
			scale: {
				105: '1.02',
				110: '1.04',
			},
			colors: {
				gray: neutral,
				slate: neutral,
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				chart: {
					'1': 'hsl(var(--chart-1))',
					'2': 'hsl(var(--chart-2))',
					'3': 'hsl(var(--chart-3))',
					'4': 'hsl(var(--chart-4))',
					'5': 'hsl(var(--chart-5))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			}
		}
	},
	plugins: [
		require("tailwindcss-animate"),
		require("@tailwindcss/typography"),
	],
}