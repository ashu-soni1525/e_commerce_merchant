/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    screens: {
      sm: "575px",
      md: "768px",
      lg: "991px",
      xl: "1199px",
      "2xl": "1330px",
    },
    extend: {
      colors: {
        bg: "var(--bg)",
        text: "var(--text)",
        border: "var(--border-color)",
        DarkBlue: "var(--DarkBlue)",
        gradientTo: "var(--gradientTo)",
        gradpurple: "var(--gradpurple)",
        gradientFrom: "var(--gradientFrom)",
        sideBarNavColor: "var(--sideBarNavColor)",
        sideBarNavActiveColor: "var(--sideBarNavActiveColor)",
        customGray: "var(--customGray)",
        gray400: "var(--gray-400)",
        gray800: "var(--gray-800)",
        gray900: "var(--gray-900)",
        shadowClr: ("Var(--shadow-color)"),
        btnBg: ("var(--btn-bg)")
      },
       keyframes: {
        loader: {
          "0%": { transform: "translateX(-100%)" },
          "50%": { transform: "translateX(150%)" },
          "100%": { transform: "translateX(300%)" },
        },
      },
      animation: {
        loader: "loader 1.2s infinite ease-in-out",
      },
    

      backgroundImage: {
        calendar: "url('../public/images/calendar.png')",
        calendarDark: "url('../public/images/calander-dark-mode.png')",
      },

      boxShadow: {
        ButtonShadow: "0 4px 12px 0 rgba(0, 0, 0, 0.1)",
      },
    },
    listStyleType: {
      none: "none",
      disc: "disc",
      decimal: "decimal",
      square: "square",
      alpha: "lower-alpha",
    },
    variants: {
      extend: {
        display: ["group-focus"],
      },
    },
  },
  plugins: [],
};
