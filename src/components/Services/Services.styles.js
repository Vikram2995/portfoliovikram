import { fluid } from "../../styles/fluid";
import { sectionPaddingTop } from "../../styles/shared";

const icon = {
  ".icon": {
    display: "flex",
    alignItems: "flex-end",
    height: "4.8125rem",
    color: "var(--accent)",
    img: { maxWidth: "100%", maxHeight: "100%" },
  },
};

const title = { fontSize: fluid(1.625, 1.875), fontWeight: 500, lineHeight: 1.2, overflowWrap: "anywhere" };
const description = { fontSize: "1.09375rem", lineHeight: "2.125rem", color: "#dfdfdf", overflowWrap: "anywhere" };

export const servicesStyles = {
  minHeight: "calc(100svh - var(--header-height))",
  "--ornament-gap": "1.1875rem",
  paddingTop: sectionPaddingTop,
  paddingBottom: fluid(4, 6),
  backgroundColor: "#0a0c17",
  color: "var(--on-dark)",

  // One, two or three across, by the room there is for them. A short last row is centred.
  ".container": { containerType: "inline-size" },
  ".cards": {
    "--gap": fluid(1.5, 2.375),
    "--columns": 1,
    "@container (min-width: 34rem)": { "--columns": 2 },
    "@container (min-width: 64rem)": { "--columns": 3 },
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "var(--gap)",
    marginTop: fluid(3, 7.3125),
  },
  ".card": {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    width: "calc((100% - (var(--columns) - 1) * var(--gap)) / var(--columns) - 0.001rem)",
    minHeight: fluid(24, 28.125),
    padding: `${fluid(2.5, 3.5)} clamp(1.75rem, 2.95vw, 3.5rem)`,
    backgroundColor: "#12141c",
    h3: { ...title, marginTop: "3.375rem" },
    ".description": {
      ...description,
      marginTop: "1.25rem",
      display: "-webkit-box",
      WebkitBoxOrient: "vertical",
      WebkitLineClamp: 3,
      overflow: "hidden",
    },
  },
  ...icon,

  // At rest only the dash shows. Hovering the card slides "Read more" out in front of it.
  ".read-more": {
    display: "flex",
    alignItems: "center",
    marginTop: "auto",
    paddingBlock: "1.125rem 0.375rem",
    border: 0,
    background: "none",
    color: "inherit",
    font: "inherit",
    cursor: "pointer",
    outline: "none",
    // The whole card is the click target.
    "&::before": { content: '""', position: "absolute", inset: 0 },
    "&:focus-visible::before": { outline: "0.125rem solid var(--accent)", outlineOffset: "0.125rem" },
    "&::after": { content: '""', width: "1.625rem", height: "0.1875rem", backgroundColor: "var(--accent)" },
    span: {
      maxWidth: 0,
      overflow: "hidden",
      whiteSpace: "nowrap",
      fontSize: "0.9375rem",
      fontWeight: 700,
      lineHeight: 1.6,
      textTransform: "uppercase",
      opacity: 0,
      transition: "max-width 0.45s var(--ease), margin-right 0.45s var(--ease), opacity 0.3s ease",
    },
  },
  ".card:hover .read-more span, .read-more:focus-visible span": { maxWidth: "6rem", marginRight: "0.875rem", opacity: 1 },
  "@media (hover: none)": { ".read-more span": { maxWidth: "6rem", marginRight: "0.875rem", opacity: 1 } },
};

export const serviceDialogStyles = {
  "& .MuiDialog-paper": {
    padding: `${fluid(2.5, 3.5, 22.5, 37.5)} ${fluid(1.5, 3.5, 22.5, 37.5)}`,
    borderRadius: 0,
    borderTop: "0.25rem solid var(--accent)",
    backgroundColor: "#12141c",
    backgroundImage: "none",
    color: "var(--on-dark)",
  },
  ".close-button": { position: "absolute", top: "0.75rem", right: "0.75rem", width: "3rem", height: "3rem", color: "inherit" },
  ...icon,
  h3: { ...title, marginTop: "2rem" },
  ".description": { ...description, marginTop: "1rem", whiteSpace: "pre-line" },
  ul: { marginTop: "1.25rem", paddingLeft: "1.25rem", lineHeight: 2, color: "#dfdfdf" },
  "li::marker": { color: "var(--accent)" },
};
