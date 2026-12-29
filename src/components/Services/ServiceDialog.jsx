import { Dialog, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ServiceIcon from "./ServiceIcon";
import { serviceDialogStyles } from "./Services.styles";

function ServiceDialog({ service, open, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="service-dialog-title" sx={serviceDialogStyles}>
      <IconButton className="close-button" aria-label="Close" onClick={onClose}><CloseIcon /></IconButton>
      <div className="icon"><ServiceIcon icon={service.icon} imageUrl={service.imageUrl} /></div>
      <Typography id="service-dialog-title" variant="h3">{service.title}</Typography>
      <Typography className="description">{service.description}</Typography>
      {service.features.length > 0 && <ul>{service.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>}
    </Dialog>
  );
}

export default ServiceDialog;
