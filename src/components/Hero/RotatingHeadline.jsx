import { useEffect, useState } from "react";
import { Typography } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const SHOW_FOR = 3500;
const transition = { duration: 0.6, ease: [0.22, 1, 0.36, 1] };

/**
 * The boxed job title. A headline with commas ("Designer, Developer") is shown one title at a time;
 * screen readers, and visitors who prefer less motion, get the whole headline.
 */
function RotatingHeadline({ text }) {
  const reducedMotion = useReducedMotion();
  const titles = reducedMotion ? [text] : text.split(",").map((title) => title.trim()).filter(Boolean);
  const [index, setIndex] = useState(0);
  const count = titles.length;
  const title = titles[index % count] ?? text;

  useEffect(() => {
    if (count < 2) return undefined;
    const timer = setInterval(() => setIndex((current) => current + 1), SHOW_FOR);
    return () => clearInterval(timer);
  }, [count]);

  return (
    <Typography className="hero-headline" variant="h2">
      <span style={visuallyHidden}>{text}</span>
      <AnimatePresence mode="wait" initial={false}>
        {/* --length lets the styles shrink long titles so they stay on one line. */}
        <motion.span
          key={title}
          className={`title${reducedMotion ? " whole" : ""}`}
          aria-hidden="true"
          style={{ "--length": title.length }}
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "auto", opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={transition}
        >
          {title}
        </motion.span>
      </AnimatePresence>
    </Typography>
  );
}

export default RotatingHeadline;
