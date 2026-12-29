import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { sectionTitleSize } from "../../styles/shared";
import { reveal } from "./reveal";

const styles = {
  textAlign: "center",
  h2: {
    fontSize: sectionTitleSize,
    fontWeight: 500,
    lineHeight: 1.2,
    textTransform: "uppercase",
  },
  svg: { display: "block", width: "7.8125rem", marginInline: "auto", marginTop: "var(--ornament-gap, 1.375rem)", color: "var(--accent)" },
};

/** The centred title with its dotted cross, shared by every section below the hero. */
function SectionHeading({ children }) {
  return (
    <Box component={motion.div} sx={styles} {...reveal()}>
      <Typography variant="h2">{children}</Typography>
      <svg viewBox="0 0 125 25" fill="none" stroke="currentColor" aria-hidden="true">
        <path d="M0 13h31M94 13h31" strokeWidth="2" opacity="0.75" />
        <path d="M54 1l22 23M76 2L54 24" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0 4.4" />
      </svg>
    </Box>
  );
}

export default SectionHeading;
