import { fluid } from "../../styles/fluid";
import { sectionPaddingTop, speechTail } from "../../styles/shared";

export const aboutStyles = {
  "--about-bg": "#020312",
  "--about-panel": "#0a0c17",
  "--about-text": "#dfdfdf",
  "--about-strong": "#ffffff",

  // Light mode: set data-theme="light" on <html>. Without it the section is dark, as designed.
  '[data-theme="light"] &': {
    "--about-bg": "#ffffff",
    "--about-panel": "#f3f3f3",
    "--about-text": "#4c4c4c",
    "--about-strong": "#141414",
    ".about-photo": { mixBlendMode: "normal", maskImage: "none" },
    ".plain": { boxShadow: "inset 0 0 0 1px #d5d5da" },
  },

  minHeight: "calc(100svh - var(--header-height))",
  paddingTop: sectionPaddingTop,
  paddingBottom: fluid(5, 8),
  overflow: "hidden",
  isolation: "isolate",
  backgroundColor: "var(--about-bg)",
  color: "var(--about-strong)",
  transition: "background-color 0.3s ease, color 0.3s ease",

  ".about-columns": {
    display: "grid",
    gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" },
    gap: fluid(2.5, 1.5625),
    marginTop: fluid(3, 6.4375),
    paddingInline: fluid(0, 0.78125, 40, 56.25),
  },

  // ---- Photo: screened so its dark background disappears, and faded out at the sides and bottom ----
  ".about-photo": {
    position: "relative",
    height: "min(38.25rem, 110vw)",
    overflow: "hidden",
    mixBlendMode: "screen",
    maskImage: "linear-gradient(to right, transparent, #000 18%, #000 82%, transparent), linear-gradient(to bottom, #000 60%, transparent)",
    maskComposite: "intersect",
    img: {
      // In the hero photo the face sits a third of the way across; this centres it at every width.
      position: "absolute",
      left: "50%",
      width: "auto",
      maxWidth: "none",
      height: "100%",
      transform: "translateX(-33.2%)",
      filter: "grayscale(1) contrast(1.35) brightness(0.92)",
    },
    "&.centred img": { left: 0, width: "100%", objectFit: "cover", objectPosition: "center top", transform: "none" },
  },

  // ---- Text ----
  ".greeting": {
    position: "relative",
    width: "fit-content",
    padding: `${fluid(1.25, 1.6875)} ${fluid(1.5, 2.5625)}`,
    border: "0.25rem solid",
    fontSize: fluid(1.375, 1.6875),
    fontWeight: 400,
    lineHeight: 4 / 3,
    overflowWrap: "anywhere",
    "&::after": speechTail({ border: 0.25 }),
  },
  ".about-copy": {
    marginTop: fluid(2.5, 3.125),
    fontSize: fluid(1.125, 1.25),
    lineHeight: 1.6875,
    color: "var(--about-text)",
    whiteSpace: "pre-line",
  },
  ".details": {
    display: "grid",
    // Two columns wherever an ordinary email address fits in one.
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 17.5rem), 1fr))",
    rowGap: "1.25rem",
    marginTop: "2.375rem",
    padding: `${fluid(2, 2.34375)} ${fluid(0.5, 1.0625)} ${fluid(2, 3.59375)} ${fluid(1.5, 2.34375)}`,
    fontSize: "min(5vw, 1.25rem)",
    lineHeight: 1.5,
    backgroundColor: "var(--about-panel)",
    "> div": { paddingRight: "1rem" },
    dt: { fontWeight: 700, color: "var(--accent)", "&::first-letter": { textTransform: "uppercase" } },
    dd: { color: "var(--about-text)", overflowWrap: "anywhere" },
    // The padding widens the area to tap without moving anything.
    a: { display: "inline-block", marginBlock: "-0.5rem", paddingBlock: "0.5rem", transition: "color 0.25s ease", "&:hover, &:focus-visible": { color: "var(--accent)" } },
  },

  // ---- Buttons: the other colour sweeps in from the shaded left edge ----
  ".about-actions": { display: "flex", flexWrap: "wrap", gap: "0.9375rem", marginTop: "2.375rem" },
  ".about-button": {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.875rem",
    height: "3.625rem",
    paddingInline: "1.625rem",
    border: 0,
    fontFamily: '"Times New Roman", Times, serif',
    fontSize: "1.09375rem",
    fontWeight: 700,
    lineHeight: 1,
    textTransform: "uppercase",
    whiteSpace: "nowrap",
    cursor: "pointer",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "left",
    transition: "background-size 0.45s var(--ease), color 0.3s ease",
    ".MuiSvgIcon-root": { fontSize: "1.125rem", stroke: "currentColor", strokeWidth: 1.5, marginInline: "-0.125rem", transition: "transform 0.35s var(--ease)" },
    "&:hover .MuiSvgIcon-root": { transform: "translateX(0.25rem)" },
    "&:focus-visible": { outline: "0.125rem solid var(--about-strong)", outlineOffset: "0.1875rem", backgroundSize: "100% 100%, 100% 100%" },
    "@media (hover: hover)": { "&:hover": { backgroundSize: "100% 100%, 100% 100%" } },
  },
  ".accent": {
    color: "#ffffff",
    backgroundColor: "var(--accent)",
    backgroundImage: "linear-gradient(#ffffff, #ffffff), linear-gradient(to right, rgba(0, 0, 0, 0.05), transparent 1.25rem)",
    backgroundSize: "0 100%, 100% 100%",
    "&:focus-visible": { color: "#141414" },
    "@media (hover: hover)": { "&:hover": { color: "#141414" } },
  },
  ".plain": {
    color: "#000000",
    backgroundColor: "#ffffff",
    backgroundImage: "linear-gradient(var(--accent), var(--accent)), linear-gradient(to right, rgba(0, 0, 0, 0.05), transparent 1.25rem)",
    backgroundSize: "0 100%, 100% 100%",
    "&:focus-visible": { color: "#ffffff" },
    "@media (hover: hover)": { "&:hover": { color: "#ffffff" } },
  },

  // ---- Banner with the button hanging over its lower edge ----
  ".hire-banner": {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "12.8125rem",
    marginTop: fluid(5, 12.3125),
    padding: "2rem 1.5rem 2.625rem",
    textAlign: "center",
    color: "#ffffff",
    ".backdrop": { position: "absolute", inset: 0, backgroundColor: "#020312", img: { display: "block", width: "100%", height: "100%", objectFit: "cover" } },
    ".backdrop.photo img": { filter: "grayscale(1)", opacity: 0.2 },
    h3: { position: "relative", fontSize: fluid(1.625, 2.0625), fontWeight: 400, lineHeight: 1.25, overflowWrap: "anywhere" },
  },
  ".speech": {
    position: "absolute",
    left: "50%",
    bottom: "-1.8125rem",
    transform: "translateX(-50%)",
    "&::after": { ...speechTail({ left: "1.3125rem", colour: "var(--accent)" }), transition: "border-color 0.45s ease" },
    "&:focus-visible::after": { borderTopColor: "#ffffff" },
    "@media (hover: hover)": { "&:hover::after": { borderTopColor: "#ffffff" } },
  },
};
