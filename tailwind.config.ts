import type { Config } from 'tailwindcss';

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  presets: [require('nativewind/tailwind/native')],
  theme: {
    extend: {
      colors: {
        primary: '#155dfc',
        'primary-dark': '#004fff',
        'primary-light': '#dbeafe',
        background: '#ffffff',
        'text-primary': '#0a0a0a',
        'text-secondary': '#6a7282',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui'],
      },
    },
  },
} satisfies Config;
