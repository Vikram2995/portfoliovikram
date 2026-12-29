import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { HERO_PHOTO, WALL } from "../../assets";
import { useSite } from "../../hooks/useSite";
import SocialLinks from "../Hero/SocialLinks";
import { reveal } from "../Section/reveal";
import { contactStyles } from "./Contact.styles";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

/** The details come from the CMS profile. The form can be switched off in its Site settings. */
function Contact() {
  const { profile, settings } = useSite();

  return (
    <Box component="section" id="contact" aria-label="Contact" sx={contactStyles}>
      <div className="contact-backdrop" style={{ backgroundImage: `url(${WALL})` }}>
        <div className="contact-photo"><img src={HERO_PHOTO} alt="" loading="lazy" /></div>
      </div>
      <div className="container narrow-width">
        <motion.div className="contact-title" {...reveal()}><Typography variant="h2">Get In Touch</Typography></motion.div>
        {profile && <ContactInfo profile={profile} />}
        {profile?.socials.length > 0 && (
          <div className="contact-connect">
            <Typography className="contact-subtitle" variant="h3">Let’s Connect</Typography>
            <SocialLinks links={profile.socials} />
          </div>
        )}
        {settings?.contactFormEnabled && <ContactForm />}
      </div>
    </Box>
  );
}

export default Contact;
