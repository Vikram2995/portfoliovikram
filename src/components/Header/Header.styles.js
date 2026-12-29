import { fluid } from "../../styles/fluid";
import { speechTail } from "../../styles/shared";

// Up to 900px the menu is a drawer. The tile reaches full size there, the links at 1200px.
const tileSize = fluid(4, 5, 22.5, 56.25);
const linkSize = (min, max) => fluid(min, max, 56.25, 75);

export const headerStyles = {
  position: "sticky",
  top: 0,
  zIndex: "appBar",
  height: "var(--header-height)",
  // Colours of the header design; dark mode below replaces the neutral ones.
  "--text": "#4c4c4c",
  "--text-strong": "#303030",
  "--line": "#e0e2ec",
  backgroundColor: "var(--paper)",
  borderTop: "1px solid var(--line)",
  transition: "background-color 0.3s ease",

  // Dark mode: set data-theme="dark" on <html>.
  '[data-theme="dark"] &': {
    "--paper": "#18181a",
    "--text": "#c4c4c4",
    "--text-strong": "#ffffff",
    "--muted": "#2a2a2d",
    "--line": "#2f2f33",
  },

  ".header-row": {
    height: "100%",
    display: "flex",
    alignItems: "stretch",
    justifyContent: "space-between",
  },

  // The tile hangs over the hero, as in the design.
  ".logo": {
    alignSelf: "flex-start",
    flexShrink: 0,
    width: tileSize,
    height: tileSize,
    marginTop: fluid(2.1875, 2.875, 22.5, 56.25),
    display: "grid",
    placeItems: "center",
    overflow: "hidden",
    backgroundColor: "var(--accent)",
    transition: "background-color 0.3s ease",
    "&:hover img": { transform: "scale(1.08)" },
    "&:focus-visible": { outline: "0.1875rem solid var(--text-strong)", outlineOffset: "0.125rem" },
    // The logo file is black on white: inverted and screened, it becomes white on the tile.
    img: {
      width: "116%",
      maxWidth: "none",
      filter: "invert(1) grayscale(1) contrast(1.4)",
      mixBlendMode: "screen",
      transition: "transform 0.45s var(--ease)",
    },
  },

  // Pulls the last link's padding past the page edge, so its label ends where the design's menu does.
  nav: {
    "--link-padding": linkSize(1.1, 1.5),
    display: { xs: "none", md: "flex" },
    marginRight: "-0.9375rem",
  },

  ".nav-link": {
    position: "relative",
    display: "flex",
    alignItems: "center",
    paddingInline: "var(--link-padding)",
    fontSize: linkSize(0.9375, 1.09375),
    fontWeight: 700,
    textTransform: "uppercase",
    color: "var(--text)",
    transition: "color 0.25s ease, background-color 0.25s ease",

    "&::before": {
      content: '""',
      position: "absolute",
      insetInline: 0,
      bottom: "-0.25rem",
      height: "0.1875rem",
      backgroundColor: "var(--accent)",
      transform: "scaleX(0)",
      transformOrigin: "left",
      transition: "transform 0.4s var(--ease)",
    },
    "&:hover, &:focus-visible": { color: "var(--text-strong)", outline: "none" },
    "&:hover::before, &:focus-visible::before, &.active::before": { transform: "scaleX(1)" },
    "&.active": { color: "var(--text-strong)", backgroundColor: "var(--muted)" },
    "&.active::after": speechTail({ size: 0.5625, left: "0.625rem", border: 0.25, colour: "var(--accent)" }),
  },

  ".menu-button": {
    display: { md: "none" },
    alignSelf: "center",
    color: "var(--text-strong)",
    width: "3rem",
    height: "3rem",
    marginRight: "-0.75rem",
  },
};

export const drawerStyles = {
  "& .MuiDrawer-paper": {
    width: "min(20rem, 85vw)",
    backgroundColor: "var(--ink)",
    color: "var(--on-dark)",
    padding: "1rem",
  },
  ".close-button": { alignSelf: "flex-end", flexShrink: 0, width: "3rem", height: "3rem", color: "inherit" },
  ".MuiListItemButton-root": {
    paddingBlock: "0.75rem",
    borderLeft: "0.1875rem solid transparent",
    transition: "border-color 0.25s ease, background-color 0.25s ease",
    "&:hover, &.Mui-focusVisible": { backgroundColor: "rgba(255, 255, 255, 0.08)" },
    "&.active": { borderColor: "var(--accent)", backgroundColor: "rgba(255, 255, 255, 0.08)" },
  },
  ".MuiListItemText-primary": { fontWeight: 700, textTransform: "uppercase" },
  hr: { borderColor: "rgba(255, 255, 255, 0.16)", marginBlock: "0.75rem" },
};
