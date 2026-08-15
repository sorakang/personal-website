/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './main/app/**/*.{js,ts,jsx,tsx,mdx}',
    './blog/app/**/*.{js,ts,jsx,tsx,mdx}',
    './packages/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
      },
    },
  },
  plugins: [],
};
