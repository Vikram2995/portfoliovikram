import { Alert, Box, Button } from "@mui/material";
import { useApi } from "../../hooks/useApi";
import SectionHeading from "../Section/SectionHeading";
import ServiceCard from "./ServiceCard";
import { servicesStyles } from "./Services.styles";

const COLUMNS = 3;

/** Lists the services published in the CMS. The section is left out while there are none. */
function Services() {
  const { data: services, error, reload } = useApi("/services");
  if (services?.length === 0) return null;

  return (
    <Box component="section" id="services" aria-label="My services" sx={servicesStyles}>
      <div className="container">
        <SectionHeading>My Services</SectionHeading>
        <div className="cards">
          {services?.map((service, index) => <ServiceCard key={service.id} service={service} delay={(index % COLUMNS) * 0.12} />)}
        </div>
        {!services && error && (
          <Alert severity="error" action={<Button color="inherit" size="small" onClick={reload}>Try again</Button>}>{error.message}</Alert>
        )}
      </div>
    </Box>
  );
}

export default Services;
