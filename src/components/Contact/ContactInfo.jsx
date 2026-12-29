import { Typography } from "@mui/material";
import { motion } from "framer-motion";
import { socialName } from "../../config/socials";
import { reveal } from "../Section/reveal";

const drawings = {
  pin: { size: [40, 50], paths: ["M20 48.5C15 41 2 30.5 2 19a18 18 0 0 1 36 0c0 11.5-13 22-18 29.5z", "M20 11a8 8 0 1 1 0 16 8 8 0 0 1 0-16z"] },
  phone: { size: [50, 50], paths: ["M12.5 9.5 6 16c-3 3-1 10 6 18s17 14 23 14c2 0 4-1 5-2l5.5-5.5c1.5-1.5 1.5-3.5 0-5L38 28.5c-1.5-1.5-3.5-1.5-5 0l-3.5 3.5c-4-1.5-9.5-7-11.5-11.5l3.5-3.5c1.5-1.5 1.5-3.5 0-5l-3.5-3c-1.5-1.5-4-1-5.5.5z", "M28 13c5 1 8.5 4.5 9.5 9.5", "M28.5 7.5C36 8.5 42 14.5 43 22", "M29 2c10.5 1 18.5 9 19.5 19.5"] },
  envelope: { size: [50, 38], paths: ["M6 2h38a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z", "M9 9l13.5 11.5a4 4 0 0 0 5 0L41 9", "M9 29.5l8.5-8M41 29.5l-8.5-8"] },
  chat: { size: [50, 50], paths: ["M25 2a23 23 0 1 1-10.5 43.5L3 48l3-10.5A23 23 0 0 1 25 2z", "M15.5 17h19M15.5 25h19M15.5 33h19"] },
};

function LineIcon({ name }) {
  const { size: [width, height], paths } = drawings[name];
  return (
    <svg width={`${width / 16}rem`} height={`${height / 16}rem`} viewBox={`0 0 ${width} ${height}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

/** From the CMS profile. Whatever is empty there is left out. */
function ContactInfo({ profile }) {
  const [social] = profile.socials;
  const columns = [
    { icon: "pin", label: "Address", value: profile.address },
    { icon: "phone", label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
    { icon: "envelope", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    social && {
      icon: "chat",
      label: social.platform === "facebook" ? "Facebook Chat" : social.platform[0].toUpperCase() + social.platform.slice(1),
      value: socialName(social.url),
      href: social.url,
      target: "_blank",
      rel: "noopener noreferrer",
    },
  ].filter((column) => column?.value);

  return (
    <div className="contact-info">
      {columns.map(({ icon, label, value, ...link }, index) => (
        <motion.div key={label} {...reveal(index * 0.12)}>
          <LineIcon name={icon} />
          <Typography variant="h3">{label}</Typography>
          <p>{link.href ? <a {...link}>{value}</a> : value}</p>
        </motion.div>
      ))}
    </div>
  );
}

export default ContactInfo;
