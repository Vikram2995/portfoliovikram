import { useState } from "react";
import { Typography } from "@mui/material";
import { motion } from "framer-motion";
import { reveal } from "../Section/reveal";
import ServiceDialog from "./ServiceDialog";
import ServiceIcon from "./ServiceIcon";

function ServiceCard({ service, delay }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.article className="card" {...reveal(delay)}>
      <div className="icon"><ServiceIcon icon={service.icon} imageUrl={service.imageUrl} /></div>
      <Typography variant="h3">{service.title}</Typography>
      <Typography className="description">{service.description}</Typography>
      <button type="button" className="read-more" onClick={() => setOpen(true)} aria-label={`Read more about ${service.title}`}>
        <span>Read more</span>
      </button>
      <ServiceDialog service={service} open={open} onClose={() => setOpen(false)} />
    </motion.article>
  );
}

export default ServiceCard;
