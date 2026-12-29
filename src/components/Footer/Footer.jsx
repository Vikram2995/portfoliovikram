import { Box } from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import { useSite } from "../../hooks/useSite";
import { fluid } from "../../styles/fluid";

const footerStyles = {
  // Dark mode: set data-theme="dark" on <html>, as for the header.
  '[data-theme="dark"] &': { "--paper": "#18181a", "--footer-text": "#c4c4c4", "--footer-line": "#2f2f33" },

  position: "relative",
  borderBottom: "1px solid var(--footer-line, #b6bac0)",
  color: "var(--footer-text, #343a40)",
  backgroundColor: "var(--paper)",
  transition: "background-color 0.3s ease, color 0.3s ease",

  ".container": { position: "relative", display: "flex", alignItems: "center", minHeight: "4rem", paddingBlock: "0.75rem" },
  "& p": { paddingRight: "5rem", fontSize: fluid(1, 1.125), lineHeight: 1.5, overflowWrap: "anywhere", span: { opacity: 0.75 } },
  // Hangs halfway over the edge of the section above.
  button: {
    position: "absolute",
    top: "-1.875rem",
    right: "calc(var(--page-gutter) - 1.125rem)",
    display: "grid",
    placeItems: "center",
    width: "3.75rem",
    height: "3.75rem",
    border: 0,
    color: "#ffffff",
    backgroundColor: "#343a40",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
    svg: { transition: "transform 0.35s var(--ease)" },
    "&:focus-visible": { outline: "0.125rem solid var(--accent)", outlineOffset: "0.1875rem" },
    "@media (hover: hover)": { "&:hover": { backgroundColor: "var(--accent)", svg: { transform: "translateY(-0.1875rem)" } } },
  },
};

/** Both parts can be replaced in the CMS under Site settings. */
function Footer() {
  const { profile, settings } = useSite();
  if (!profile || !settings) return null;

  return (
    <Box component="footer" sx={footerStyles}>
      <div className="container narrow-width">
        <p>
          {settings.footerText || `Copyright © ${new Date().getFullYear()} ${profile.fullName} All rights Reserved.`} Developed By - <span>{settings.footerCredit || profile.fullName}</span>
        </p>
        <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })}><ArrowUpwardIcon /></button>
      </div>
    </Box>
  );
}

export default Footer;
