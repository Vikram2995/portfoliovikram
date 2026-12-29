import { Chip } from "@mui/material";

const colors = { published: "success", archived: "warning" };

export default function StatusChip({ status }) {
  return <Chip size="small" color={colors[status] ?? "default"} label={status[0].toUpperCase() + status.slice(1)} />;
}
