import { Alert, Box, CircularProgress, Paper, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import PageHeader from "../../components/cms/PageHeader";
import { cmsResources } from "../../config/cmsResources";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import { useApi } from "../../hooks/useApi";

function Tile({ label, value, note, to }) {
  return (
    <Paper component={Link} to={to} variant="outlined" sx={{ p: 2, "&:hover": { borderColor: "primary.main" } }}>
      <Typography color="text.secondary">{label}</Typography>
      <Typography component="span" variant="h4">{value}</Typography>
      {note && <Typography variant="body2" color="text.secondary">{note}</Typography>}
    </Paper>
  );
}

function Panel({ title, children }) {
  return <Paper variant="outlined" sx={{ p: 2 }}><Typography component="h2" variant="h6" sx={{ mb: 1 }}>{title}</Typography>{children}</Paper>;
}

export default function AdminDashboard() {
  const { admin } = useAdminAuth();
  const { data, error } = useApi("/admin/dashboard");
  if (error) return <Alert severity="error">{error.message}</Alert>;
  if (!data) return <CircularProgress aria-label="Loading dashboard" />;

  return (
    <>
      <PageHeader title="Dashboard" description={`Signed in as ${admin.name}, ${admin.role.name}`} />
      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 10.625rem), 1fr))", mb: 3 }}>
        {data.content.map(({ module, total, published }) => (
          <Tile key={module} label={cmsResources[module].label} value={total} note={`${published} published`} to={`/admin/content/${module}`} />
        ))}
        {data.newMessages !== null && <Tile label="New messages" value={data.newMessages} to="/admin/messages" />}
        {data.media !== null && <Tile label="Media files" value={data.media} to="/admin/media" />}
        {data.users !== null && <Tile label="Users" value={data.users} to="/admin/users" />}
      </Box>
      {data.recentActivity && (
        <Panel title="Recent activity">
          {data.recentActivity.map((entry) => (
            <Typography key={entry.id} variant="body2" sx={{ py: 0.5 }}>
              <strong>{entry.userName}</strong> {entry.action} {entry.targetLabel} · {new Date(entry.createdAt).toLocaleString()}
            </Typography>
          ))}
        </Panel>
      )}
    </>
  );
}
