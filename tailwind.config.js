module.exports = {
  important: true,
  content: ["./app/javascript/**/*.{js,jsx}", "./app/views/**/*.html.erb"],
  theme: {
    extend: {
      colors: {
        "neeto-ui": {
          white: "#ffffff",

          black: "#0c111d",

          background: "#121212",

          border: "#2e2e2e",
          button: {
            text: {
              active: "#2c2c2c",
            },
          },

          gray: {
            50: "#fafafa",

            100: "#f6f7f8",

            200: "#e9ebed",

            300: "#d8dcde",

            400: "#c2c8cc",

            500: "#87929d",

            600: "#344054",

            700: "#1d2939",

            800: "#101828",
          },

          primary: {
            button: "#00a883",

            50: "#f0f9f7",

            100: "#e1f3ee",

            500: "#008068",

            600: "#007a64",

            800: "#006653",
          },

          accent: {
            50: "#eff8ff",

            100: "#e6f4ff",

            500: "#1473e6",

            600: "#0d66d0",

            800: "#095aba",
          },

          success: {
            100: "#ebfffa",

            500: "#02a27c",

            600: "#018d6d",

            800: "#01795d",
          },

          error: {
            100: "#feecf0",

            500: "#d7373f",

            600: "#c9252d",

            800: "#bb121a",
          },

          warning: {
            100: "#fbf2e1",

            500: "#da7b11",

            600: "#cb6f10",

            800: "#bd640d",
          },

          info: {
            100: "#e6f4ff",

            500: "#1473e6",

            600: "#0d66d0",

            800: "#095aba",
          },

          pastel: {
            silver: "#e8e9ed",

            red: "#ffe5e5",

            yellow: "#fef3c5",

            green: "#d3f9e8",

            blue: "#ecf4ff",

            purple: "#eeebff",

            pink: "#fde2f1",
          },
        },
      },
    },
  },
};
