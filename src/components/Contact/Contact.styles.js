import { fluid } from "../../styles/fluid";
import { sectionTitleSize, speechTail } from "../../styles/shared";

export const contactStyles = {
  "--contact-text": "#dfdfdf",
  "--contact-strong": "#ffffff",
  "--contact-film": "rgba(11, 13, 26, 0.93)",
  "--contact-field": "rgba(255, 255, 255, 0.11)",

  // Light mode: set data-theme="light" on <html>. Without it the section is dark, as designed.
  '[data-theme="light"] &': {
    "--contact-text": "#4c4c4c",
    "--contact-strong": "#141414",
    "--contact-film": "rgba(255, 255, 255, 0.9)",
    "--contact-field": "rgba(0, 0, 0, 0.07)",
    ".contact-photo": { display: "none" },
  },

  position: "relative",
  isolation: "isolate",
  overflow: "hidden",
  paddingTop: fluid(5, 11.3125),
  paddingBottom: fluid(6, 8),
  color: "var(--contact-strong)",
  transition: "color 0.3s ease",

  ".contact-backdrop": {
    position: "absolute",
    inset: 0,
    zIndex: -1,
    backgroundSize: "118.75rem auto",
    backgroundPosition: "top center",
    "&::after": { content: '""', position: "absolute", inset: 0, backgroundColor: "var(--contact-film)", transition: "background-color 0.3s ease" },
  },
  // Lightened onto the wall so the photo's dark background disappears.
  ".contact-photo": {
    position: "absolute",
    top: { xs: "45%", md: "36%" },
    right: 0,
    width: "min(60rem, 100%)",
    height: "52rem",
    overflow: "hidden",
    mixBlendMode: "screen",
    maskImage: "linear-gradient(to right, transparent, #000 45%), linear-gradient(to bottom, #000 60%, transparent)",
    maskComposite: "intersect",
    img: { position: "absolute", left: "62%", height: "100%", width: "auto", maxWidth: "none", transform: "translateX(-33.2%)", filter: "grayscale(1)" },
  },

  ".contact-title": {
    position: "relative",
    width: "fit-content",
    maxWidth: "100%",
    marginInline: "auto",
    padding: `${fluid(1.25, 1.875)} ${fluid(1.5, 2.5)}`,
    border: "0.25rem solid",
    "&::after": speechTail({ border: 0.25 }),
    h2: { fontSize: sectionTitleSize, fontWeight: 500, lineHeight: 1.2, textTransform: "uppercase" },
  },

  // ---- Address, phone, email, social ----
  ".contact-info": {
    display: "grid",
    gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(4, minmax(0, 1fr))" },
    gap: { xs: "2.5rem 1.5rem", lg: 0 },
    marginTop: fluid(4.5, 8.5),
    marginInline: { lg: "-0.625rem -3.1875rem" },
    "> div": { paddingRight: "1rem" },
    svg: { display: "block", color: "var(--accent)" },
    h3: { marginTop: "2.0625rem", fontSize: "1.375rem", fontWeight: 400, lineHeight: "1.625rem" },
    "& p": { marginTop: "0.8125rem", fontSize: "1.125rem", lineHeight: 1.5, whiteSpace: "pre-line", overflowWrap: "anywhere", color: "var(--contact-text)" },
    // The padding widens the area to tap without moving anything.
    a: { display: "inline-block", marginBlock: "-0.625rem", paddingBlock: "0.625rem", transition: "color 0.25s ease", "&:hover, &:focus-visible": { color: "var(--accent)" } },
  },

  ".contact-subtitle": { fontSize: fluid(1.75, 2.375), fontWeight: 500, lineHeight: 1.2 },
  ".contact-connect": { marginTop: fluid(4, 7.3125), ".contact-subtitle": { marginBottom: "2rem" } },
  ".contact-form": { marginTop: fluid(4, 6) },

  // ---- Form ----
  ".fields": {
    display: "grid",
    gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))" },
    gap: `${fluid(1.75, 2.375)} ${fluid(1.75, 2.3125)}`,
    marginTop: fluid(2.5, 5),
  },
  ".field": {
    "&.wide": { gridColumn: "1 / -1" },
    label: { display: "block", marginBottom: "0.8125rem", fontSize: fluid(1.125, 1.25), lineHeight: 1.5 },
    "input, textarea": {
      display: "block",
      width: "100%",
      height: "3.9375rem",
      padding: "0 1.25rem",
      border: "1px solid transparent",
      borderRadius: 0,
      outline: "none",
      font: "inherit",
      fontSize: "1.125rem",
      color: "inherit",
      backgroundColor: "var(--contact-field)",
      transition: "border-color 0.25s ease",
      "&:focus, &[aria-invalid=true]": { borderColor: "var(--accent)" },
      "&:-webkit-autofill": { WebkitTextFillColor: "var(--contact-strong)", transition: "background-color 99999s" },
    },
    textarea: { height: "11.4375rem", minHeight: "6rem", paddingBlock: "1rem", resize: "vertical" },
    ".field-error": { marginTop: "0.5rem", color: "var(--accent)" },
  },
  ".trap": { position: "absolute", left: "-625rem" },
  ".send-button": {
    display: "block",
    width: "21.5rem",
    maxWidth: "100%",
    height: "5.125rem",
    marginTop: fluid(1.75, 2.3125),
    border: 0,
    borderRadius: "2.5625rem",
    font: "inherit",
    fontSize: "1.1875rem",
    fontWeight: 700,
    textTransform: "uppercase",
    color: "#ffffff",
    backgroundColor: "var(--accent)",
    boxShadow: "0 0.625rem 1.875rem rgba(0, 0, 0, 0.25)",
    cursor: "pointer",
    transition: "background-color 0.3s ease, color 0.3s ease, transform 0.35s var(--ease)",
    "&:disabled": { opacity: 0.65, cursor: "default" },
    "&:focus-visible": { outline: "0.125rem solid var(--contact-strong)", outlineOffset: "0.1875rem" },
    "@media (hover: hover)": { "&:hover:not(:disabled)": { color: "#141414", backgroundColor: "#ffffff", transform: "translateY(-0.1875rem)" } },
  },
  ".MuiAlert-root": { marginTop: "2rem" },
};
