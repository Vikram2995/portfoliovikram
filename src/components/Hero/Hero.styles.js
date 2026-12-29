import { fluid } from "../../styles/fluid";
import { speechTail } from "../../styles/shared";
import { headingFont } from "../../theme";

const grey = (level) => `rgb(${level}, ${level}, ${level})`;
const spot = (x, y, width, height, level) =>
  `radial-gradient(${width}% ${height}% at ${x}% ${y}%, ${grey(level)} 35%, transparent 100%)`;
const panel = (x, y, width, height, level) =>
  `linear-gradient(${grey(level)}, ${grey(level)}) ${x}% ${y}% / ${width}% ${height}% no-repeat`;

/* The out-of-focus lights behind the portrait. */
const blurredLights = [
  spot(34, 87, 6, 8, 46),
  spot(41, 90, 4, 5, 40),
  spot(30, 48, 9, 9, 30),
  spot(63, 26, 16, 16, 22),
  panel(31.5, 78, 5, 34, 32),
  panel(41, 58, 6, 34, 28),
  panel(48, 82, 5, 14, 26),
  panel(57, 55, 5, 28, 40),
  spot(81, 56, 5, 15, 62),
  panel(18, 60, 6, 66, 12),
].join(", ");

// Photo beside the text: from 900px, and on phones held sideways, which are too short to stack the two.
const sideBySide = "@media (min-width: 56.25rem), (min-width: 48rem) and (max-height: 30rem)";

export const heroStyles = {
  position: "relative",
  isolation: "isolate",
  overflow: "hidden",
  backgroundColor: "#010312",
  color: "var(--on-dark)",
  minHeight: "calc(100svh - var(--header-height))",
  display: "flex",
  flexDirection: "column",
  [sideBySide]: { flexDirection: "row" },

  "&::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background: blurredLights,
    filter: "blur(1.125rem)",
    mixBlendMode: "screen",
  },

  // ---- Photo: right of the text on desktop, on top on upright phones. Screened, so its blacks turn navy. ----
  ".hero-photo": {
    position: "relative",
    height: "min(max(58svh, 18rem), 105vw)",
    flexShrink: 0,
    mixBlendMode: "screen",
    maskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)",
    img: {
      display: "block",
      width: "100%",
      maxWidth: "none",
      height: "100%",
      objectFit: "cover",
      objectPosition: "22% top",
      filter: "grayscale(1) contrast(1.15) brightness(0.92)",
    },
    [sideBySide]: {
      position: "absolute",
      bottom: 0,
      // The face sits a third into the photo; this places it at the same spot at every width.
      left: "72%",
      transform: "translateX(-33.3%)",
      height: "calc(100% - 3.125rem)",
      maxHeight: "56vw",
      maskImage: "linear-gradient(to right, transparent 6%, #000 24%, #000 80%, transparent), linear-gradient(to bottom, transparent, #000 12%)",
      maskComposite: "intersect",
      img: { width: "auto" },
    },
    "@media (min-width: 75rem)": { left: "69.5%" },
  },

  // ---- Text ----
  ".hero-content": {
    position: "relative",
    display: "flex",
    flexGrow: 1,
    paddingBottom: fluid(2, 1.4375),
    marginTop: "-3.5rem",
    [sideBySide]: { paddingTop: "clamp(3.5rem, 15.7svh, 8.875rem)", marginTop: 0 },
  },
  ".hero-text": { display: "flex", flexDirection: "column", flexGrow: 1, minWidth: 0 },
  ".hero-name": {
    marginTop: "1.5rem",
    [sideBySide]: { marginTop: "clamp(2rem, 8.6svh, 4.875rem)" },
    fontSize: "clamp(2.5rem, 5.4vw, 5.46875rem)",
    fontWeight: 500,
    lineHeight: 1.1,
    textShadow: "0 0.125rem 1.5rem rgba(1, 3, 18, 0.6)",
    span: { display: { xs: "block", sm: "inline" } },
  },
  ".hero-headline": {
    position: "relative",
    display: "flex",
    alignItems: "center",
    width: "fit-content",
    minHeight: "5.5rem",
    marginTop: fluid(1.5, 1.9375),
    paddingInline: "1.25rem",
    [sideBySide]: { minHeight: "clamp(6.5rem, 8.7vw, 10.3125rem)", paddingInline: "clamp(1.5rem, 2.2vw, 2.625rem)" },
    border: "0.25rem solid var(--on-dark)",
    fontWeight: 400,
    lineHeight: 1.25,
    ".title": {
      overflow: "hidden",
      whiteSpace: "nowrap",
      fontSize: "min(9vw, 3.25rem, (180vw - 9rem) / var(--length))",
      [sideBySide]: { fontSize: "min(4vw, 4.6875rem, min(79vw, 93.75rem) / var(--length))" },
      // The whole headline at once, for visitors who prefer less motion: it wraps before it gets too small to read.
      "&.whole": { paddingBlock: "0.75rem", whiteSpace: "normal", fontSize: "max(1.125rem, min(79vw, 93.75rem) / var(--length))" },
    },
    "&::after": speechTail({ border: 0.25, colour: "var(--on-dark)" }),
  },
  ".hero-bio": {
    maxWidth: "40rem",
    [sideBySide]: { maxWidth: "min(40rem, 45vw)" },
    marginTop: "2rem",
    fontSize: "1rem",
    lineHeight: 1.7,
    color: "var(--on-dark-soft)",
    whiteSpace: "pre-line",
  },

  // ---- Buttons, at the bottom of the hero ----
  ".hero-actions": {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: fluid(0.5, 1, 20),
    marginTop: "auto",
    paddingTop: "2rem",
  },
  ".scroll-down": {
    width: fluid(3.5, 4.875),
    height: fluid(3.5, 4.875),
    [sideBySide]: { marginRight: "1rem" },
    borderRadius: 0,
    color: "var(--on-dark)",
    backgroundColor: "var(--accent)",
    svg: { fontSize: "1.5rem", transition: "transform 0.35s var(--ease)" },
    "&:hover, &.Mui-focusVisible": { backgroundColor: "var(--accent)" },
    "&:hover svg, &.Mui-focusVisible svg": { transform: "translateY(0.25rem)" },
    "&.Mui-focusVisible": { outline: "0.125rem solid var(--on-dark)", outlineOffset: "0.125rem" },
  },
  ".hero-button": {
    height: "3.5rem",
    padding: `0 ${fluid(0.5, 1.75, 20, 37.5)}`,
    border: "0.125rem solid var(--on-dark)",
    borderRadius: 0,
    fontFamily: headingFont,
    fontSize: "1rem",
    fontWeight: 500,
    textTransform: "none",
    whiteSpace: "nowrap",
    color: "var(--on-dark)",
    transition: "background-color 0.35s ease, color 0.35s ease",
    "&:hover, &.Mui-focusVisible": { backgroundColor: "var(--on-dark)", color: "#010312" },
  },

  ".hero-error": { alignSelf: "flex-start", maxWidth: "30rem", marginTop: "2rem" },
};

export const socialStyles = {
  display: "flex",
  flexWrap: "wrap",
  gap: fluid(0.75, 1.6),
  a: {
    width: "3.125rem",
    height: "3.125rem",
    color: "#343a40",
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    svg: { fontSize: "1.8rem" },
    transition: "transform 0.35s var(--ease), background-color 0.25s ease, color 0.25s ease",
    "&:hover, &.Mui-focusVisible": { backgroundColor: "var(--accent)", color: "var(--on-dark)", transform: "translateY(-0.25rem)" },
  },
};

export const hireDialogStyles = {
  "& .MuiDialog-paper": { borderRadius: 0, borderTop: "0.25rem solid var(--accent)" },
  "& .MuiButton-root": { borderRadius: 0, textTransform: "none", fontWeight: 600 },
};
