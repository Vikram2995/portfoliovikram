import { Alert, Box, Button, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useApi } from "../../hooks/useApi";
import { useSite } from "../../hooks/useSite";
import SectionHeading from "../Section/SectionHeading";
import { reveal } from "../Section/reveal";
import { skillsStyles } from "./Skills.styles";

const growth = { duration: 1.4, ease: [0.22, 1, 0.36, 1] };

// The row starts the animation: an empty bar has no area of its own to scroll into view.
function SkillBar({ name, level }) {
  return (
    <motion.li initial="empty" whileInView="full" viewport={{ once: true }}>
      <div className="skill-name">{name}</div>
      {level !== null && (
        <motion.div className="bar" variants={{ empty: { width: "0%" }, full: { width: `${level}%` } }} transition={growth}>
          <span className="badge">{level}%</span>
        </motion.div>
      )}
    </motion.li>
  );
}

/** The bars are the Skills in the CMS; the heading and text are on its Profile page. */
function Skills() {
  const { profile } = useSite();
  const { data: skills, error, reload } = useApi("/skills");
  const paragraphs = profile?.skillsText.split(/\n\s*\n/).filter(Boolean) ?? [];

  return (
    <Box component="section" id="skills" aria-label="My skills" sx={skillsStyles}>
      <div className="container narrow-width">
        <SectionHeading>My Skills</SectionHeading>
        <div className="skills-columns">
          {profile && (
            <motion.div {...reveal()}>
              {profile.skillsTitle && <Typography variant="h3">{profile.skillsTitle}</Typography>}
              {paragraphs.length > 0 && <div className="skills-copy">{paragraphs.map((text) => <p key={text}>{text}</p>)}</div>}
              <button type="button" className="outline-button" onClick={() => document.getElementById("contact").scrollIntoView()}>Contact Me</button>
            </motion.div>
          )}
          {skills && <ul className="skills-bars">{skills.map((skill) => <SkillBar key={skill.id} {...skill} />)}</ul>}
          {!skills && error && (
            <Alert severity="error" sx={{ alignSelf: "start" }} action={<Button color="inherit" size="small" onClick={reload}>Try again</Button>}>{error.message}</Alert>
          )}
        </div>
      </div>
    </Box>
  );
}

export default Skills;
