import { fluid } from "./fluid";

/** The small triangle under speech boxes and buttons. */
export const speechTail = ({ size = 0.75, left = "2.25rem", border = 0, colour = "currentColor" } = {}) => ({
  content: '""',
  position: "absolute",
  top: border ? `calc(100% + ${border}rem)` : "100%",
  left,
  borderStyle: "solid",
  borderWidth: `${size}rem ${size}rem 0 0`,
  borderColor: `${colour} transparent transparent transparent`,
});

export const sectionTitleSize = fluid(2, 2.8125);
export const sectionPaddingTop = fluid(4, 5.25);
