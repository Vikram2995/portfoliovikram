import FacebookIcon from "@mui/icons-material/FacebookOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import LanguageIcon from "@mui/icons-material/Language";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { Box, IconButton } from "@mui/material";
import { socialStyles } from "./Hero.styles";

const icons = {
  facebook: FacebookIcon,
  github: GitHubIcon,
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
  twitter: TwitterIcon,
  website: LanguageIcon,
  youtube: YouTubeIcon,
};

function SocialLinks({ links }) {
  if (!links.length) return null;
  return (
    <Box sx={socialStyles}>
      {links.map(({ platform, url }) => {
        const Icon = icons[platform] ?? LanguageIcon;
        return (
          <IconButton key={`${platform}-${url}`} component="a" href={url} target="_blank" rel="noopener noreferrer" aria-label={platform}>
            <Icon />
          </IconButton>
        );
      })}
    </Box>
  );
}

export default SocialLinks;
