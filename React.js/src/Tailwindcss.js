export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        light: {
          ...require("daisyui/src/theming/themes")["light"],
          "primary": "#646cff",
          "secondary": "#535bf2",
        },
        dark: {
          ...require("daisyui/src/theming/themes")["dark"],
          "primary": "#646cff", 
          "secondary": "#535bf2",
        }
      }
    ],
    darkTheme: "dark",
  },
}