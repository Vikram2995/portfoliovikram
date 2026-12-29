import { useRef, useState } from "react";
import { Alert, Box, Button, IconButton, Typography } from "@mui/material";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { motion } from "framer-motion";

import { assetUrl } from "../../api/client";
import { CV_FILE, HERO_PHOTO } from "../../assets";
import { useSite } from "../../hooks/useSite";
import { heroStyles } from "./Hero.styles";
import HireDialog from "./HireDialog";
import RotatingHeadline from "./RotatingHeadline";
import SocialLinks from "./SocialLinks";

const ease = [0.22, 1, 0.36, 1];
const stagger = { shown: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } };
const rise = { hidden: { opacity: 0, y: "1.75rem" }, shown: { opacity: 1, y: "0rem", transition: { duration: 0.8, ease } } };

function HeroText({ profile, onScrollDown }) {
  const [hireOpen, setHireOpen] = useState(false);

  return (
    <motion.div className="hero-text" variants={stagger} initial="hidden" animate="shown">
      <motion.div variants={rise}><SocialLinks links={profile.socials} /></motion.div>

      <motion.div variants={rise}>
        <Typography className="hero-name" variant="h1">Hi, I'm <span>{profile.fullName}</span></Typography>
      </motion.div>

      {profile.headline && <motion.div variants={rise}><RotatingHeadline text={profile.headline} /></motion.div>}

      {profile.bio && <motion.div variants={rise}><Typography className="hero-bio">{profile.bio}</Typography></motion.div>}

      <motion.div variants={rise} className="hero-actions">
        <IconButton className="scroll-down" onClick={onScrollDown} aria-label="Scroll down"><ArrowDownwardIcon /></IconButton>
        <Button
          className="hero-button"
          href={assetUrl(profile.cvUrl) || CV_FILE}
          download={`${profile.fullName.replace(/\s+/g, "-")}-CV.pdf`}
        >
          Download CV
        </Button>
        {profile.availableForHire && <Button className="hero-button" onClick={() => setHireOpen(true)}>Hire Me</Button>}
      </motion.div>

      <HireDialog open={hireOpen} onClose={() => setHireOpen(false)} phone={profile.phone} email={profile.email} />
    </motion.div>
  );
}

function Hero() {
  const { profile, error, reload } = useSite();
  const section = useRef(null);

  // Goes to whichever section follows the hero, or to the end of the page while there is none.
  const scrollDown = () => {
    const next = section.current.nextElementSibling;
    if (next) next.scrollIntoView();
    else window.scrollTo({ top: document.documentElement.scrollHeight });
  };

  return (
    <Box ref={section} component="section" id="home" aria-label="Introduction" sx={heroStyles}>
      <div className="hero-photo">
        {(profile || error) && (
          <motion.img
            src={assetUrl(profile?.avatarUrl) || HERO_PHOTO}
            alt=""
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease }}
          />
        )}
      </div>

      <div className="container page-width hero-content">
        {profile && <HeroText profile={profile} onScrollDown={scrollDown} />}
        {!profile && error && (
          <Alert className="hero-error" severity="error" action={<Button color="inherit" size="small" onClick={reload}>Try again</Button>}>{error.message}</Alert>
        )}
      </div>
    </Box>
  );
}

export default Hero;
