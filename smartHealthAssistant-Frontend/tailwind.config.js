module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./js/*.js",
    "./components/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Medical Green
        primary: {
          DEFAULT: "#00A86B", // medical-green
          50: "#ECFDF5", // medical-green-50
          100: "#D1FAE5", // medical-green-100
          200: "#A7F3D0", // medical-green-200
          300: "#6EE7B7", // medical-green-300
          400: "#34D399", // medical-green-400
          500: "#00A86B", // medical-green-500
          600: "#059669", // medical-green-600
          700: "#047857", // medical-green-700
          800: "#065F46", // medical-green-800
          900: "#064E3B", // medical-green-900
        },
        // Secondary Colors - Tech Blue
        secondary: {
          DEFAULT: "#1E3A8A", // tech-blue
          50: "#EFF6FF", // tech-blue-50
          100: "#DBEAFE", // tech-blue-100
          200: "#BFDBFE", // tech-blue-200
          300: "#93C5FD", // tech-blue-300
          400: "#60A5FA", // tech-blue-400
          500: "#3B82F6", // tech-blue-500
          600: "#2563EB", // tech-blue-600
          700: "#1D4ED8", // tech-blue-700
          800: "#1E3A8A", // tech-blue-800
          900: "#1E40AF", // tech-blue-900
        },
        // Accent Colors - Achievement Orange
        accent: {
          DEFAULT: "#FF6B35", // achievement-orange
          50: "#FFF7ED", // achievement-orange-50
          100: "#FFEDD5", // achievement-orange-100
          200: "#FED7AA", // achievement-orange-200
          300: "#FDBA74", // achievement-orange-300
          400: "#FB923C", // achievement-orange-400
          500: "#FF6B35", // achievement-orange-500
          600: "#EA580C", // achievement-orange-600
          700: "#C2410C", // achievement-orange-700
          800: "#9A3412", // achievement-orange-800
          900: "#7C2D12", // achievement-orange-900
        },
        // Background Colors
        background: "#FFFFFF", // pure-white
        surface: {
          DEFAULT: "#F8F9FA", // light-gray-50
          100: "#F3F4F6", // gray-100
          200: "#E5E7EB", // gray-200
          300: "#D1D5DB", // gray-300
        },
        // Text Colors
        text: {
          primary: "#1F2937", // gray-800
          secondary: "#6B7280", // gray-500
          tertiary: "#9CA3AF", // gray-400
        },
        // Status Colors
        success: {
          DEFAULT: "#10B981", // emerald-500
          50: "#ECFDF5", // emerald-50
          100: "#D1FAE5", // emerald-100
          600: "#059669", // emerald-600
        },
        warning: {
          DEFAULT: "#F59E0B", // amber-500
          50: "#FFFBEB", // amber-50
          100: "#FEF3C7", // amber-100
          600: "#D97706", // amber-600
        },
        error: {
          DEFAULT: "#EF4444", // red-500
          50: "#FEF2F2", // red-50
          100: "#FEE2E2", // red-100
          600: "#DC2626", // red-600
        },
      },
      fontFamily: {
        inter: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1.2' }],
        '6xl': ['3.75rem', { lineHeight: '1.2' }],
      },
      boxShadow: {
        'health': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'health-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'health-xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        },
        slideUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(30px)'
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)'
          }
        }
      },
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
      },
      transitionTimingFunction: {
        'out': 'ease-out',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}