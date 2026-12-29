import { Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { hireDialogStyles } from "./Hero.styles";

function HireDialog({ open, onClose, phone, email }) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs" aria-labelledby="hire-dialog-title" sx={hireDialogStyles}>
      <DialogTitle id="hire-dialog-title">Let's Work Together</DialogTitle>
      <IconButton aria-label="Close dialog" onClick={onClose} sx={{ position: "absolute", right: "0.5rem", top: "0.75rem" }}><CloseIcon /></IconButton>
      <DialogContent dividers>
        <Typography variant="body2" sx={{ mb: 2 }}>Interested in working together? Contact me by phone or email.</Typography>
        {phone && <Button fullWidth size="large" variant="outlined" href={`tel:${phone}`} sx={{ mb: 1.5 }}>Call Me</Button>}
        {email && <Button fullWidth size="large" variant="contained" href={`mailto:${email}`}>Email Me for Work</Button>}
      </DialogContent>
      <DialogActions><Button onClick={onClose}>Close</Button></DialogActions>
    </Dialog>
  );
}

export default HireDialog;
