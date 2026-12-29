import { fluid } from "../../styles/fluid";
import { sectionPaddingTop, speechTail } from "../../styles/shared";

export const skillsStyles = {
  "--skills-bg": "#020312",
  "--skills-text": "#dfdfdf",
  "--skills-strong": "#ffffff",

  // Light mode: set data-theme="light" on <html>. Without it the section is dark, as designed.
  '[data-theme="light"] &': { "--skills-bg": "#ffffff", "--skills-text": "#4c4c4c", "--skills-strong": "#141414" },

  paddingTop: sectionPaddingTop,
  paddingBottom: fluid(5, 7.5),
  overflow: "hidden",
  backgroundColor: "var(--skills-bg)",
  color: "var(--skills-strong)",
  transition: "background-color 0.3s ease, color 0.3s ease",

  ".skills-columns": {
    display: "grid",
    gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" },
    gap: { xs: "3.5rem", md: 0 },
    marginTop: fluid(3, 6.6875),
  },

  // ---- Text ----
  h3: { fontSize: fluid(1.75, 2.34375), fontWeight: 500, lineHeight: 1.2, overflowWrap: "anywhere" },
  ".skills-copy": {
    marginTop: fluid(1.75, 3.6875),
    maxWidth: "41.5rem",
    fontFamily: "Arial, Helvetica, sans-serif",
    fontSize: fluid(1.125, 1.25),
    lineHeight: 1.675,
    color: "var(--skills-text)",
    "& p": { whiteSpace: "pre-line" },
    "& p + p": { marginTop: "2.375rem" },
  },
  ".outline-button": {
    marginTop: fluid(2.5, 6.375),
    height: "3.625rem",
    paddingInline: "2rem",
    border: "1px solid",
    background: "none",
    color: "var(--skills-strong)",
    fontFamily: "Arial, Helvetica, sans-serif",
    fontSize: "1.1875rem",
    lineHeight: 1,
    textTransform: "uppercase",
    whiteSpace: "nowrap",
    cursor: "pointer",
    transition: "background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease",
    "&:focus-visible": { outline: "0.125rem solid var(--accent)", outlineOffset: "0.1875rem" },
    "@media (hover: hover)": { "&:hover": { color: "#ffffff", backgroundColor: "var(--accent)", borderColor: "var(--accent)" } },
  },

  // ---- Bars: the badge sits on the end of its bar and travels with it ----
  ".skills-bars": {
    listStyle: "none",
    paddingLeft: { md: fluid(2.5, 3.5, 56.25) },
    paddingRight: "1.5625rem",
    li: { minHeight: fluid(6.5, 8.75), "&:last-child": { minHeight: 0 } },
  },
  ".skill-name": {
    // Leaves room for the badge of a full bar.
    paddingRight: "3rem",
    fontFamily: '"Rubik", sans-serif',
    fontSize: "1.375rem",
    lineHeight: "1.625rem",
    overflowWrap: "anywhere",
  },
  ".bar": { position: "relative", height: "0.25rem", marginTop: "0.8125rem", backgroundColor: "var(--accent)" },
  ".badge": {
    position: "absolute",
    left: "calc(100% - 1.25rem)",
    bottom: "calc(100% + 1rem)",
    display: "flex",
    alignItems: "center",
    height: "2rem",
    paddingInline: "0.5rem",
    border: "0.125rem solid",
    fontSize: "0.875rem",
    lineHeight: 1,
    "&::after": speechTail({ size: 0.5, left: "0.5rem" }),
  },
};
