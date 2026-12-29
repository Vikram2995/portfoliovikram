import { Typography } from "@mui/material";
import { motion } from "framer-motion";
import { assetUrl } from "../../api/client";
import { DESK_DRAWING } from "../../assets";
import { reveal } from "../Section/reveal";

function HireBanner({ title, imageUrl, onHire }) {
  return (
    <motion.div className="hire-banner" {...reveal()}>
      <div className={`backdrop${imageUrl ? " photo" : ""}`}><img src={assetUrl(imageUrl) || DESK_DRAWING} alt="" loading="lazy" /></div>
      <Typography variant="h3">{title}</Typography>
      <button type="button" className="about-button accent speech" onClick={onHire}>Hire Me Now!</button>
    </motion.div>
  );
}

export default HireBanner;
