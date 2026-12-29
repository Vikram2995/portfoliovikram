import { Box, Typography } from "@mui/material";

export default function PageHeader({ title, description, children }) {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center", mb: 3 }}>
      <Box sx={{ flex: 1, minWidth: "13.75rem" }}>
        <Typography component="h1" variant="h4">{title}</Typography>
        {description && <Typography color="text.secondary">{description}</Typography>}
      </Box>
      {children}
    </Box>
  );
}
