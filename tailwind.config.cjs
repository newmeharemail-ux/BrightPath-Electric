/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        electric: {
          DEFAULT: '#0066CC',
          dark: '#0052A3',
          light: '#3385D6',
        },
        navy: {
          DEFAULT: '#1A2332',
          dark: '#111927',
          light: '#232F42',
        },
        safety: '#FFD100',
        warm: '#6B7280',
        gray: {
          warm: '#6B7280',
          light: '#F3F4F6',
        },
        success: '#10B981',
        alert: '#EF4444',
      },
      fontFamily: {
        heading: ['Lexend', 'system-ui', 'sans-serif'],
        body: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        '2xl': '48px',
        '3xl': '64px',
        '4xl': '96px',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 4px 6px rgba(0,0,0,0.1)',
        lg: '0 10px 15px rgba(0,0,0,0.1)',
        xl: '0 20px 25px rgba(0,0,0,0.15)',
      },
      maxWidth: {
        container: '1200px',
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: theme('colors.navy.DEFAULT'),
          },
        },
      }),
    },
  },
  plugins: [],
};
