/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0b0a08",
          900: "#12110e",
          850: "#171511",
          800: "#1d1b16",
          700: "#2c2922",
          600: "#3d3930",
        },
        paper: {
          DEFAULT: "#efe8da",
          dim: "#b9b2a3",
          mute: "#7c766b",
        },
        press: "#ff4a2e", // "breaking news" red
        up: "#3ddc84",
        down: "#ff6b5b",
      },
      fontFamily: {
        display: ['"Fraunces Variable"', "Georgia", "serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: ".25" } },
      },
      animation: {
        marquee: "marquee 45s linear infinite",
        blink: "blink 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
