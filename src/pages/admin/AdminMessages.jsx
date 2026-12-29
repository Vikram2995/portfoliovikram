import { useState } from "react";
import { Box, Button, MenuItem, Paper, Stack, TextField, Typography } from "@mui/material";
import { apiRequest, toQuery } from "../../api/client";
import ConfirmDialog from "../../components/cms/ConfirmDialog";
import ListState from "../../components/cms/ListState";
import PageHeader from "../../components/cms/PageHeader";
import StatusChip from "../../components/cms/StatusChip";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import { useApi } from "../../hooks/useApi";
import { useNotify } from "../../hooks/useNotify";

const statuses = ["new", "read", "replied", "archived"];
const label = (status) => status[0].toUpperCase() + status.slice(1);

export default function AdminMessages() {
  const { can } = useAdminAuth();
  const notify = useNotify();
  const [filters, setFilters] = useState({ search: "", status: "", page: 1 });
  const [deleting, setDeleting] = useState(null);
  const request = useApi(`/admin/messages${toQuery(filters)}`);
  const setFilter = (key) => (event) => setFilters({ ...filters, [key]: event.target.value, page: 1 });

  const run = async (id, options) => {
    try {
      notify((await apiRequest(`/admin/messages/${id}`, options)).message);
      request.reload();
    } catch (error) {
      notify(error.message, "error");
    }
  };

  return (
    <>
      <PageHeader title="Messages" description="Sent from the contact form." />
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField size="small" label="Search" value={filters.search} onChange={setFilter("search")} sx={{ flex: 1 }} />
        <TextField size="small" select label="Status" value={filters.status} onChange={setFilter("status")} sx={{ minWidth: "10rem" }}>
          <MenuItem value="">All</MenuItem>
          {statuses.map((status) => <MenuItem key={status} value={status}>{label(status)}</MenuItem>)}
        </TextField>
      </Stack>
      <ListState request={request} empty="No messages here." page={filters.page} onPage={(page) => setFilters({ ...filters, page })}>
        {(messages) => (
          <Stack spacing={1.5}>
            {messages.map((message) => (
              <Paper key={message.id} variant="outlined" sx={{ p: 2 }}>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, alignItems: "center" }}>
                  <Typography sx={{ fontWeight: 600, color: "text.primary", flex: 1, minWidth: "12.5rem" }}>{message.subject || "(No subject)"}</Typography>
                  <StatusChip status={message.status} />
                </Box>
                <Typography variant="body2">{message.name} · {message.email} · {new Date(message.createdAt).toLocaleString()}</Typography>
                <Typography sx={{ my: 1.5, whiteSpace: "pre-wrap", overflowWrap: "anywhere", color: "text.primary" }}>{message.message}</Typography>
                <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
                  <Button size="small" href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject || "your message"}`)}`}>Reply by email</Button>
                  {can("messages:update") && statuses.filter((status) => status !== message.status).map((status) => (
                    <Button key={status} size="small" onClick={() => run(message.id, { method: "PATCH", body: { status } })}>Mark {status}</Button>
                  ))}
                  {can("messages:delete") && <Button size="small" color="error" onClick={() => setDeleting(message)}>Delete</Button>}
                </Stack>
              </Paper>
            ))}
          </Stack>
        )}
      </ListState>
      {deleting && <ConfirmDialog title={`Delete the message from ${deleting.name}?`} text="This cannot be undone." onClose={() => setDeleting(null)} onConfirm={() => run(deleting.id, { method: "DELETE" })} />}
    </>
  );
}
