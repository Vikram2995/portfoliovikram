import { useEffect, useRef } from "react";
import { Box } from "@mui/material";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { assetUrl } from "../../api/client";
import { HERO_PHOTO } from "../../assets";
import { useApi } from "../../hooks/useApi";
import { useSite } from "../../hooks/useSite";
import { countersStyles } from "./Counters.styles";

/** Counts up from zero the first time it is on screen. */
function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const still = useReducedMotion();

  useEffect(() => {
    if (!inView) return undefined;
    const show = (number) => { ref.current.textContent = Math.round(number); };
    if (still) return show(value);
    const counting = animate(0, value, { duration: 2, ease: "easeOut", onUpdate: show });
    return () => counting.stop();
  }, [inView, still, value]);

  return <span className="number" ref={ref}>0</span>;
}

/** The Counters published in the CMS. The band is left out while there are none. */
function Counters() {
  const { profile } = useSite();
  const { data: stats } = useApi("/stats");
  if (!stats?.length) return null;

  return (
    <Box component="section" aria-label="In numbers" sx={countersStyles}>
      <div className="band">
        {profile && <div className={`band-photo${profile.statsImageUrl ? " own" : ""}`}><img src={assetUrl(profile.statsImageUrl) || HERO_PHOTO} alt="" loading="lazy" /></div>}
        <ul>
          {stats.map(({ id, label, value }) => (
            <li key={id}>
              <CountUp value={value} />
              <span className="label">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </Box>
  );
}

export default Counters;
