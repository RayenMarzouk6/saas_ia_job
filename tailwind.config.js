/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-error": "#ffffff",
        "primary-fixed-dim": "#cfbcff",
        "on-primary-fixed-variant": "#4f378a",
        "on-background": "#1d1b20",
        "on-primary-container": "#e0d2ff",
        "secondary-fixed-dim": "#cdc0e9",
        "tertiary": "#765b00",
        "secondary-fixed": "#e9ddff",
        "surface-container": "#f2ecf4",
        "surface-dim": "#ded8e0",
        "tertiary-container": "#c9a74d",
        "tertiary-fixed-dim": "#e7c365",
        "primary-container": "#6750a4",
        "on-surface-variant": "#494551",
        "surface-tint": "#6750a4",
        "primary-fixed": "#e9ddff",
        "on-secondary": "#ffffff",
        "outline-variant": "#cbc4d2",
        "on-error-container": "#93000a",
        "inverse-surface": "#322f35",
        "inverse-on-surface": "#f5eff7",
        "on-surface": "#1d1b20",
        "error": "#ba1a1a",
        "on-primary-fixed": "#22005d",
        "inverse-primary": "#cfbcff",
        "on-secondary-fixed-variant": "#4b4263",
        "on-tertiary-container": "#503d00",
        "surface": "#fdf7ff",
        "on-tertiary-fixed": "#241a00",
        "on-tertiary-fixed-variant": "#594400",
        "tertiary-fixed": "#ffdf93",
        "surface-container-high": "#ece6ee",
        "on-tertiary": "#ffffff",
        "surface-variant": "#e6e0e9",
        "surface-container-lowest": "#ffffff",
        "on-secondary-container": "#645a7d",
        "secondary": "#63597c",
        "primary": "#4f378a",
        "surface-container-highest": "#e6e0e9",
        "on-secondary-fixed": "#1f1635",
        "on-primary": "#ffffff",
        "surface-container-low": "#f8f2fa",
        "secondary-container": "#e1d4fd",
        "outline": "#7a7582",
        "background": "#fdf7ff",
        "error-container": "#ffdad6"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "xs": "4px",
        "sm": "8px",
        "md": "16px",
        "lg": "24px",
        "xl": "32px",
        "xxl": "48px",
        "xxxl": "64px"
      },
      fontFamily: {
        "body-lg": ["Inter", "sans-serif"],
        "body-md": ["Inter", "sans-serif"],
        "h1": ["Plus Jakarta Sans", "sans-serif"],
        "h2": ["Plus Jakarta Sans", "sans-serif"],
        "h3": ["Plus Jakarta Sans", "sans-serif"],
        "label-caps": ["Inter", "sans-serif"]
      },
      fontSize: {
        "body-lg": ["16px", {"lineHeight": "1.6", "letterSpacing": "0", "fontWeight": "400"}],
        "body-md": ["14px", {"lineHeight": "1.5", "letterSpacing": "0", "fontWeight": "400"}],
        "h1": ["36px", {"lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700"}],
        "h2": ["24px", {"lineHeight": "1.3", "letterSpacing": "-0.01em", "fontWeight": "600"}],
        "h3": ["20px", {"lineHeight": "1.4", "letterSpacing": "-0.01em", "fontWeight": "600"}],
        "label-caps": ["12px", {"lineHeight": "1.0", "letterSpacing": "0.05em", "fontWeight": "600"}]
      }
    },
  },
  plugins: [],
}

