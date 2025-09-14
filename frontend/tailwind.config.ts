import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1280px",
      },
      maxWidth: {
        "7xl": "80rem",
      },
    },
    fontFamily: {
      sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      mono: ['JetBrains Mono', 'Fira Code', 'Monaco', 'Consolas', 'Liberation Mono', 'monospace'],
      orbitron: ["var(--font-orbitron)"],
      rajdhani: ["var(--font-rajdhani)"],
      cyber: ["var(--font-orbitron)", "var(--font-rajdhani)", "monospace"],
    },
    fontSize: {
      'xs': ['12px', { lineHeight: '16px', letterSpacing: '0.025em' }],
      'sm': ['14px', { lineHeight: '20px', letterSpacing: '0.025em' }],
      'base': ['16px', { lineHeight: '24px', letterSpacing: '0.0125em' }],
      'lg': ['20px', { lineHeight: '28px', letterSpacing: '0em' }],
      'xl': ['28px', { lineHeight: '36px', letterSpacing: '-0.025em' }],
      '2xl': ['36px', { lineHeight: '44px', letterSpacing: '-0.025em' }],
    },
    spacing: {
      '0': '0px',
      '1': '8px',
      '2': '16px',
      '3': '24px',
      '4': '32px',
      '5': '40px',
      '6': '48px',
      '8': '64px',
      '10': '80px',
      '12': '96px',
      '16': '128px',
      '20': '160px',
      '24': '192px',
      '32': '256px',
    },
    gridTemplateColumns: {
      '12': 'repeat(12, minmax(0, 1fr))',
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Cyberpunk color palette
        cyber: {
          black: "#0a0a0a",
          dark: "#111111",
          darker: "#1a1a1a",
          pink: "#ff0080",
          "pink-bright": "#ff1493",
          "pink-glow": "#ff69b4",
          blue: "#00ffff",
          "blue-electric": "#0080ff",
          "blue-neon": "#00bfff",
          green: "#00ff41",
          "green-matrix": "#39ff14",
          "green-glow": "#00ff80",
          purple: "#8a2be2",
          "purple-neon": "#9d00ff",
          yellow: "#ffff00",
          "yellow-electric": "#ffed4e",
          orange: "#ff4500",
          "orange-neon": "#ff6600",
        },
        // Custom theme colors
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        cyan: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(0)" },
        },
        // Cyberpunk animations
        "neon-pulse": {
          "0%, 100%": { 
            boxShadow: "0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor",
            opacity: "1"
          },
          "50%": { 
            boxShadow: "0 0 2px currentColor, 0 0 5px currentColor, 0 0 8px currentColor",
            opacity: "0.8"
          },
        },
        "glitch": {
          "0%": { transform: "translate(0)" },
          "20%": { transform: "translate(-2px, 2px)" },
          "40%": { transform: "translate(-2px, -2px)" },
          "60%": { transform: "translate(2px, 2px)" },
          "80%": { transform: "translate(2px, -2px)" },
          "100%": { transform: "translate(0)" },
        },
        "cyber-glow": {
          "0%": { 
            boxShadow: "0 0 5px #ff0080, 0 0 10px #ff0080, 0 0 15px #ff0080",
          },
          "33%": { 
            boxShadow: "0 0 5px #00ffff, 0 0 10px #00ffff, 0 0 15px #00ffff",
          },
          "66%": { 
            boxShadow: "0 0 5px #00ff41, 0 0 10px #00ff41, 0 0 15px #00ff41",
          },
          "100%": { 
            boxShadow: "0 0 5px #ff0080, 0 0 10px #ff0080, 0 0 15px #ff0080",
          },
        },
        "matrix-rain": {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(100vh)", opacity: "0" },
        },

      },
      animation: {
          "accordion-down": "accordion-down 0.2s ease-out",
          "accordion-up": "accordion-up 0.2s ease-out",
          "fade-in": "fade-in 0.15s ease-out",
          "slide-in": "slide-in 0.12s ease-out",
          // Cyberpunk animations
          "neon-pulse": "neon-pulse 2s ease-in-out infinite",
          "glitch": "glitch 0.3s ease-in-out infinite",
          "cyber-glow": "cyber-glow 3s ease-in-out infinite",
          "matrix-rain": "matrix-rain 3s linear infinite",
        },
      transitionDuration: {
        '120': '120ms',
        '160': '160ms',
      },
      transitionTimingFunction: {
        'micro': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'smooth': 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      // Cyberpunk utilities
      boxShadow: {
        "neon-pink": "0 0 5px #ff0080, 0 0 10px #ff0080, 0 0 15px #ff0080, 0 0 20px #ff0080",
        "neon-blue": "0 0 5px #00ffff, 0 0 10px #00ffff, 0 0 15px #00ffff, 0 0 20px #00ffff",
        "neon-green": "0 0 5px #00ff41, 0 0 10px #00ff41, 0 0 15px #00ff41, 0 0 20px #00ff41",
        "neon-purple": "0 0 5px #8a2be2, 0 0 10px #8a2be2, 0 0 15px #8a2be2, 0 0 20px #8a2be2",
        "cyber-inset": "inset 0 0 10px rgba(255, 0, 128, 0.3)",
      },
      textShadow: {
        "neon": "0 0 5px currentColor, 0 0 10px currentColor, 0 0 15px currentColor",
        "cyber": "0 0 10px #ff0080, 0 0 20px #ff0080, 0 0 30px #ff0080",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;