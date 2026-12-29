import { createTheme } from "@mui/material/styles";

export const headingFont = '"Rubik", sans-serif';
const heading = { fontFamily: headingFont };

/** 1rem = 16px: spacing steps are 0.5rem, and the breakpoints match MUI's defaults (600, 900, 1200 and 1536px). */
const theme = createTheme({
  spacing: (factor) => `${factor * 0.5}rem`,
  breakpoints: { unit: "rem", values: { xs: 0, sm: 37.5, md: 56.25, lg: 75, xl: 96 } },
  palette: {
    primary: { main: "#141414" },
    secondary: { main: "#f26c4f" },
  },
  typography: {
    fontFamily: '"Open Sans", sans-serif',
    h1: heading,
    h2: heading,
    h3: heading,
    h4: heading,
    h5: heading,
    h6: heading,
  },
});

export default theme;
