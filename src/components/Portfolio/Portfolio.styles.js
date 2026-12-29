import { fluid } from "../../styles/fluid";
import { sectionPaddingTop } from "../../styles/shared";

export const portfolioStyles = {
  "--portfolio-bg": "#0a0c17",
  "--portfolio-strong": "#ffffff",

  // Light mode: set data-theme="light" on <html>. Without it the section is dark, as designed.
  '[data-theme="light"] &': { "--portfolio-bg": "#f3f3f3", "--portfolio-strong": "#141414" },

  paddingTop: sectionPaddingTop,
  paddingBottom: fluid(5, 11.5625),
  backgroundColor: "var(--portfolio-bg)",
  color: "var(--portfolio-strong)",
  transition: "background-color 0.3s ease, color 0.3s ease",

  ".masonry": {
    "--gap": fluid(1.25, 2.3125),
    display: "flex",
    alignItems: "flex-start",
    gap: "var(--gap)",
    marginTop: fluid(3, 6.75),
  },
  ".masonry-column": { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: "var(--gap)" },

  ".project": {
    position: "relative",
    display: "block",
    width: "100%",
    border: 0,
    overflow: "hidden",
    background: "#12141c",
    color: "#ffffff",
    font: "inherit",
    cursor: "pointer",
    img: { display: "block", width: "100%", height: "100%", objectFit: "cover" },
    "&:focus-visible": { outline: "0.125rem solid var(--accent)", outlineOffset: "0.25rem" },
  },
  // The label fades in with a dark film over the picture. Without a picture, or a mouse, it is always there.
  ".project-label": {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.375rem",
    padding: "1.5rem",
    fontFamily: '"Rubik", sans-serif',
    lineHeight: 1.3,
    textAlign: "center",
    overflowWrap: "anywhere",
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    opacity: 0,
    transition: "opacity 0.5s ease",
    ".category": { fontSize: "1.125rem", color: "#b5b5b5" },
    ".title": { fontSize: "1.625rem" },
  },
  ".project.plain .project-label": { opacity: 1, backgroundColor: "transparent" },
  ".project:focus-visible .project-label": { opacity: 1 },
  "@media (hover: hover)": { ".project:hover .project-label": { opacity: 1 } },
};

export const lightboxStyles = {
  "& .MuiBackdrop-root": { backgroundColor: "rgba(11, 11, 11, 0.9)" },
  "& .MuiDialog-paper": { margin: 0, width: "100%", maxWidth: "none", height: "100%", maxHeight: "none", background: "none", boxShadow: "none", color: "#ffffff" },
  figure: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
    height: "100%",
    padding: `${fluid(4, 3)} ${fluid(1, 6)} ${fluid(2, 3)}`,
    img: { minHeight: 0, maxWidth: "100%", objectFit: "contain" },
  },
  figcaption: {
    flexShrink: 0,
    maxWidth: "45rem",
    textAlign: "center",
    overflowWrap: "anywhere",
    h3: { fontSize: "1.5rem", fontWeight: 500 },
    "& p": { marginTop: "0.25rem", color: "#dfdfdf" },
    a: { display: "inline-block", padding: "0.75rem", color: "var(--accent)", "&:hover, &:focus-visible": { textDecoration: "underline" } },
  },
  "& .MuiIconButton-root": {
    position: "absolute",
    zIndex: 1,
    width: "3rem",
    height: "3rem",
    color: "#ffffff",
    backgroundColor: "rgba(11, 11, 11, 0.5)",
    transition: "color 0.25s ease",
    "&:hover, &.Mui-focusVisible": { color: "var(--accent)", backgroundColor: "rgba(11, 11, 11, 0.8)" },
  },
  ".close": { top: "0.75rem", right: "0.75rem" },
  ".previous, .next": { top: "50%", transform: "translateY(-50%)", svg: { fontSize: "2.5rem" } },
  ".previous": { left: "0.5rem" },
  ".next": { right: "0.5rem" },
};
