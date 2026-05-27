export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6ff',
          100: '#dbeafe',
          200: '#93c5fd',
          300: '#60a5fa',
          400: '#3b82f6',
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1e40af',
          900: '#172554'
        },
        navy: {
          DEFAULT: '#172554',
          deep: '#0f1c3f'
        },
        accent: {
          green: '#16a34a',
          orange: '#f97316',
          rose: '#e11d48'
        },
        soft: {
          blue: '#eef4ff',
          violet: '#f3eefe',
          pink: '#fdeef4',
          mint: '#e7f8ee',
          orange: '#fff1e6',
          gray: '#f1f5f9'
        }
      },
      borderRadius: {
        'xl-2': '1.25rem'
      },
      boxShadow: {
        'card-lg': '0 10px 30px rgba(15, 23, 42, 0.08)',
        'card-sm': '0 4px 14px rgba(15, 23, 42, 0.05)'
      }
    }
  },
  plugins: []
};
