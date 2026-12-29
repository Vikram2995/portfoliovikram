import { useState } from "react";
import { Box, Typography } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { motion } from "framer-motion";
import { assetUrl } from "../../api/client";
import { CV_FILE, HERO_PHOTO } from "../../assets";
import { useSite } from "../../hooks/useSite";
import HireDialog from "../Hero/HireDialog";
import SectionHeading from "../Section/SectionHeading";
import { reveal } from "../Section/reveal";
import { aboutStyles } from "./About.styles";
import ContactDetails from "./ContactDetails";
import HireBanner from "./HireBanner";

const downloadIcon = (
  <svg viewBox="0 0 14 14" width="0.875rem" height="0.875rem" fill="currentColor" aria-hidden="true">
    <path d="M5.4 0h3.2v4.8h3L7 9.4 2.4 4.8h3zM0 9.2h3.2L7 12.6l3.8-3.4H14V14H0z" />
  </svg>
);

function AboutContent({ profile }) {
  const [hireOpen, setHireOpen] = useState(false);
  const openHire = () => setHireOpen(true);

  // Until there is a contact section, Contact Me opens the phone and email options instead.
  const contact = () => {
    const section = document.getElementById("contact");
    if (section) section.scrollIntoView();
    else openHire();
  };

  return (
    <>
      <div className="about-columns">
        <motion.div className={`about-photo${profile.aboutImageUrl ? " centred" : ""}`} {...reveal()}>
          <img src={assetUrl(profile.aboutImageUrl || profile.avatarUrl) || HERO_PHOTO} alt={profile.fullName} />
        </motion.div>

        <motion.div className="about-text" {...reveal(0.15)}>
          {profile.aboutGreeting && <Typography className="greeting" variant="h3">{profile.aboutGreeting}</Typography>}
          {profile.about && <Typography className="about-copy">{profile.about}</Typography>}
          <ContactDetails profile={profile} />
          <div className="about-actions">
            <button type="button" className="about-button accent" onClick={contact}>Contact Me <ArrowForwardRoundedIcon /></button>
            <a className="about-button plain" href={assetUrl(profile.cvUrl) || CV_FILE} download={`${profile.fullName.replace(/\s+/g, "-")}-CV.pdf`}>
              {downloadIcon} Download CV
            </a>
          </div>
        </motion.div>
      </div>

      {profile.availableForHire && profile.ctaTitle && <HireBanner title={profile.ctaTitle} imageUrl={profile.ctaImageUrl} onHire={openHire} />}
      <HireDialog open={hireOpen} onClose={() => setHireOpen(false)} phone={profile.phone} email={profile.email} />
    </>
  );
}

/** Everything here is edited in the CMS under Profile. */
function About() {
  const { profile } = useSite();

  return (
    <Box component="section" id="about" aria-label="About me" sx={aboutStyles}>
      <div className="container">
        <SectionHeading>About Me</SectionHeading>
        {profile && <AboutContent profile={profile} />}
      </div>
    </Box>
  );
}

export default About;
