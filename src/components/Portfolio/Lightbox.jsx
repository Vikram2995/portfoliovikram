import { Dialog, IconButton, Typography } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CloseIcon from "@mui/icons-material/Close";
import { assetUrl } from "../../api/client";
import { lightboxStyles } from "./Portfolio.styles";

/** Full-size view of one project. The arrow buttons and keys move through the rest. */
function Lightbox({ projects, index, onChange, onClose }) {
  const project = projects[index];
  const move = (step) => onChange((index + step + projects.length) % projects.length);
  const onKeyDown = ({ key }) => {
    if (key === "ArrowLeft") move(-1);
    if (key === "ArrowRight") move(1);
  };

  return (
    <Dialog open onClose={onClose} onKeyDown={onKeyDown} aria-labelledby="lightbox-title" sx={lightboxStyles}>
      <IconButton className="close" aria-label="Close" onClick={onClose}><CloseIcon /></IconButton>
      {projects.length > 1 && <IconButton className="previous" aria-label="Previous project" onClick={() => move(-1)}><ChevronLeftIcon /></IconButton>}
      <figure onClick={(event) => event.target === event.currentTarget && onClose()}>
        {project.imageUrl && <img key={project.id} src={assetUrl(project.imageUrl)} alt="" />}
        <figcaption>
          <Typography id="lightbox-title" variant="h3">{project.title}</Typography>
          <p>{project.summary}</p>
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">View website</a>}
          {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">View code</a>}
        </figcaption>
      </figure>
      {projects.length > 1 && <IconButton className="next" aria-label="Next project" onClick={() => move(1)}><ChevronRightIcon /></IconButton>}
    </Dialog>
  );
}

export default Lightbox;
