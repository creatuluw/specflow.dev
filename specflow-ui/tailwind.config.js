/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./src/**/*.{html,js,svelte,ts}"],
  theme: {
    extend: {
      colors: {
        // Neutral - Slate (from devspace-html)
        slate: {
          50: "oklch(0.984 0.003 247.858)",
          100: "oklch(0.968 0.007 247.896)",
          200: "oklch(0.929 0.013 255.508)",
          300: "oklch(0.869 0.022 252.894)",
          400: "oklch(0.704 0.04 256.788)",
          500: "oklch(0.554 0.046 257.417)",
          600: "oklch(0.446 0.043 257.281)",
          700: "oklch(0.372 0.044 257.287)",
          800: "oklch(0.279 0.041 260.031)",
          900: "oklch(0.208 0.042 265.755)",
          950: "oklch(0.129 0.042 264.695)",
        },

        // Primary Brand - Sky (from devspace-html)
        sky: {
          50: "oklch(0.977 0.013 236.62)",
          100: "oklch(0.951 0.026 236.824)",
          200: "oklch(0.901 0.058 230.902)",
          300: "oklch(0.828 0.111 230.318)",
          400: "oklch(0.746 0.16 232.661)",
          500: "oklch(0.685 0.169 237.323)",
          600: "oklch(0.588 0.158 241.966)",
          700: "oklch(0.5 0.134 242.749)",
          800: "oklch(0.443 0.11 240.79)",
          900: "oklch(0.391 0.09 240.876)",
          950: "oklch(0.293 0.066 243.157)",
        },

        // Success - Green (from devspace-html)
        green: {
          50: "oklch(0.982 0.018 155.826)",
          100: "oklch(0.962 0.044 156.743)",
          200: "oklch(0.925 0.084 155.995)",
          300: "oklch(0.871 0.15 154.449)",
          400: "oklch(0.792 0.209 151.711)",
          500: "oklch(0.723 0.219 149.579)",
          600: "oklch(0.627 0.194 149.214)",
          700: "oklch(0.527 0.154 150.069)",
          800: "oklch(0.448 0.119 151.328)",
          900: "oklch(0.393 0.095 152.535)",
        },

        // Error - Red (from devspace-html)
        red: {
          50: "oklch(0.971 0.013 17.38)",
          100: "oklch(0.936 0.032 17.717)",
          200: "oklch(0.885 0.062 18.334)",
          300: "oklch(0.808 0.114 19.571)",
          400: "oklch(0.704 0.191 22.216)",
          500: "oklch(0.637 0.237 25.331)",
          600: "oklch(0.577 0.245 27.325)",
          700: "oklch(0.505 0.213 27.518)",
          800: "oklch(0.444 0.177 26.899)",
          900: "oklch(0.396 0.141 25.723)",
        },

        // Warning - Amber (from devspace-html)
        amber: {
          50: "oklch(0.987 0.022 95.277)",
          100: "oklch(0.962 0.059 95.617)",
          200: "oklch(0.924 0.12 95.746)",
          300: "oklch(0.879 0.169 91.605)",
          400: "oklch(0.828 0.189 84.429)",
          500: "oklch(0.769 0.188 70.08)",
          600: "oklch(0.666 0.179 58.318)",
          700: "oklch(0.555 0.163 48.998)",
          800: "oklch(0.473 0.137 46.201)",
          900: "oklch(0.414 0.112 45.904)",
        },

        // Secondary - Purple (from devspace-html)
        purple: {
          50: "oklch(0.977 0.014 305.034)",
          100: "oklch(0.946 0.033 307.174)",
          200: "oklch(0.905 0.06 307.214)",
          300: "oklch(0.85 0.116 306.703)",
          400: "oklch(0.76 0.165 303.714)",
          500: "oklch(0.683 0.182 303.386)",
          600: "oklch(0.588 0.161 302.321)",
          700: "oklch(0.498 0.13 301.924)",
          800: "oklch(0.422 0.105 303.714)",
          900: "oklch(0.367 0.084 303.386)",
        },

        // Stage colors - Custom RGB for workflow stages
        stages: {
          draft: "rgb(107 114 128)",
          todo: "rgb(59 130 246)",
          inprogress: "rgb(245 158 11)",
          testing: "rgb(139 92 246)",
          review: "rgb(249 115 22)",
          done: "rgb(16 185 129)",
          closed: "rgb(107 114 128)",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
        serif: [
          "ui-serif",
          "Georgia",
          "Cambria",
          '"Times New Roman"',
          "Times",
          "serif",
        ],
        mono: [
          "PT Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          '"Liberation Mono"',
          '"Courier New"',
          "monospace",
        ],
        aspekta: ["Aspekta", "sans-serif"],
      },
      boxShadow: {
        sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
        lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
        xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
        "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
      },
      easing: {
        in: "cubic-bezier(0.4, 0, 1, 1)",
        out: "cubic-bezier(0, 0, 0.2, 1)",
        "in-out": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      transitionTimingFunction: {
        in: "cubic-bezier(0.4, 0, 1, 1)",
        out: "cubic-bezier(0, 0, 0.2, 1)",
        "in-out": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      tracking: {
        tighter: "-0.02em",
        tight: "-0.01em",
        normal: "0",
        wide: "0.01em",
        wider: "0.02em",
        widest: "0.4em",
      },
    },
  },
  plugins: [],
};
