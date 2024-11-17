import type { Config } from "tailwindcss";
import daisyui from "daisyui";

export default {
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			colors: {
				primary: "#e7412e",
				background: "var(--background)",
				foreground: "var(--foreground)",
			},
		},
	},
	themes: {
		extend: {
			colors: {
				primary: "#e7412e",
				base: "#e7412e",
				background: "var(--background)",
				foreground: "var(--foreground)",
			},
		},
	},
	plugins: [daisyui],
} satisfies Config;
