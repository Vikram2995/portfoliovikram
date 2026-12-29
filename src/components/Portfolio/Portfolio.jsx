import { useRef, useState } from "react";
import { Alert, Box, Button } from "@mui/material";
import { motion } from "framer-motion";
import { assetUrl } from "../../api/client";
import { useApi } from "../../hooks/useApi";
import { useColumns } from "../../hooks/useColumns";
import SectionHeading from "../Section/SectionHeading";
import { reveal } from "../Section/reveal";
import Lightbox from "./Lightbox";
import { portfolioStyles } from "./Portfolio.styles";
import { useImageRatios } from "./useImageRatios";

// The gap between pictures, as a share of a column's width.
const GAP = 0.085;

/** Puts each project in whichever column is shortest so far. */
function toColumns(ratios, count) {
  const columns = Array.from({ length: count }, () => ({ height: 0, items: [] }));
  ratios.forEach((ratio, index) => {
    const shortest = columns.reduce((best, column) => (column.height < best.height - 0.001 ? column : best));
    shortest.items.push(index);
    shortest.height += ratio + GAP;
  });
  return columns.map(({ items }) => items).filter((items) => items.length);
}

/** Lists the projects published in the CMS. The section is left out while there are none. */
function Portfolio() {
  const { data: projects, error, reload } = useApi("/projects");
  const ratios = useImageRatios(projects?.map(({ imageUrl }) => assetUrl(imageUrl)));
  const [openIndex, setOpenIndex] = useState(null);
  const grid = useRef(null);
  const count = useColumns(grid, { minWidth: 17, max: 3 });
  if (projects?.length === 0) return null;

  const columns = ratios ? toColumns(ratios, count) : [];

  return (
    <Box component="section" id="portfolio" aria-label="Portfolio" sx={portfolioStyles}>
      <div className="container narrow-width">
        <SectionHeading>Portfolio</SectionHeading>
        <div className="masonry" ref={grid}>
          {columns.map((items, column) => (
            <div className="masonry-column" key={column}>
              {items.map((index) => {
                const { id, title, category, imageUrl } = projects[index];
                return (
                  <motion.div key={id} {...reveal(column * 0.12)}>
                    <button type="button" className={`project${imageUrl ? "" : " plain"}`} style={{ aspectRatio: 1 / ratios[index] }} onClick={() => setOpenIndex(index)}>
                      {imageUrl && <img src={assetUrl(imageUrl)} alt="" />}
                      <span className="project-label">
                        {category && <span className="category">{category}</span>}
                        <span className="title">{title}</span>
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
        {!projects && error && (
          <Alert severity="error" action={<Button color="inherit" size="small" onClick={reload}>Try again</Button>}>{error.message}</Alert>
        )}
      </div>
      {openIndex !== null && <Lightbox projects={projects} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />}
    </Box>
  );
}

export default Portfolio;
