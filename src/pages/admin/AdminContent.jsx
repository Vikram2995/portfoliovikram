import { useState } from "react";
import { Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Paper, Stack, TextField, Typography } from "@mui/material";
import { Navigate, useParams } from "react-router-dom";
import { apiRequest, toQuery } from "../../api/client";
import ConfirmDialog from "../../components/cms/ConfirmDialog";
import FormField from "../../components/cms/FormField";
import ListState from "../../components/cms/ListState";
import PageHeader from "../../components/cms/PageHeader";
import StatusChip from "../../components/cms/StatusChip";
import { fromForm, toForm } from "../../components/cms/formValues";
import { cmsResources } from "../../config/cmsResources";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import { useApi } from "../../hooks/useApi";
import { useNotify } from "../../hooks/useNotify";

const orderField = { name: "order", label: "Display order", type: "number", help: "Lower numbers come first." };

function ContentDialog({ name, resource, item, canPublish, onClose, onSaved }) {
  const fields = [...resource.fields, orderField];
  const [form, setForm] = useState(() => toForm(fields, item ?? { order: 0 }));
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const save = async (status) => {
    setBusy(true);
    setError(null);
    const values = fromForm(fields, form);
    try {
      const { message } = await apiRequest(`/admin/${name}${item ? `/${item.id}` : ""}`, {
        method: item ? "PATCH" : "POST",
        body: { ...values, order: values.order ?? 0, status },
      });
      onSaved(message);
    } catch (failure) {
      setError(failure);
      setBusy(false);
    }
  };

  // Enter and the browser's required-field checks both go through submit; the clicked button decides the status.
  const submit = (event) => {
    event.preventDefault();
    save(event.nativeEvent.submitter?.value || item?.status || "draft");
  };

  return (
    <Dialog open onClose={busy ? undefined : onClose} fullWidth maxWidth="sm" slotProps={{ paper: { component: "form", onSubmit: submit } }}>
      <DialogTitle>{item ? "Edit" : "New"} {resource.singular}</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2.5}>
          {error && <Alert severity="error">{error.message}</Alert>}
          {fields.map((field) => (
            <FormField key={field.name} field={field} value={form[field.name]} error={error?.fields?.[field.name]} disabled={busy} onChange={(value) => setForm((current) => ({ ...current, [field.name]: value }))} />
          ))}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={busy}>Cancel</Button>
        <Button type="submit" value="draft" variant="outlined" disabled={busy}>{item?.status === "published" ? "Unpublish to draft" : "Save draft"}</Button>
        {canPublish && <Button type="submit" value="published" variant="contained" disabled={busy}>{item?.status === "published" ? "Save" : "Publish"}</Button>}
      </DialogActions>
    </Dialog>
  );
}

function ContentManager({ name, resource }) {
  const { can } = useAdminAuth();
  const notify = useNotify();
  const [filters, setFilters] = useState({ search: "", status: "", page: 1 });
  const [editing, setEditing] = useState(null); // null, "new" or a record
  const [deleting, setDeleting] = useState(null);
  const request = useApi(`/admin/${name}${toQuery(filters)}`);

  const canPublish = can(`${name}:publish`);
  // Without publish access, live records are read-only. The API enforces the same rule.
  const canChange = (item, action) => can(`${name}:${action}`) && (canPublish || item.status !== "published");
  const setFilter = (key) => (event) => setFilters({ ...filters, [key]: event.target.value, page: 1 });

  const run = async (options, path) => {
    try {
      const { message } = await apiRequest(path, options);
      notify(message);
      request.reload();
    } catch (error) {
      notify(error.message, "error");
    }
  };
  const setStatus = (item, status) => run({ method: "PATCH", body: { status } }, `/admin/${name}/${item.id}`);

  return (
    <>
      <PageHeader title={resource.label}>
        {can(`${name}:create`) && <Button variant="contained" onClick={() => setEditing("new")}>New {resource.singular}</Button>}
      </PageHeader>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField size="small" label="Search" value={filters.search} onChange={setFilter("search")} sx={{ flex: 1 }} />
        <TextField size="small" select label="Status" value={filters.status} onChange={setFilter("status")} sx={{ minWidth: "10rem" }}>
          <MenuItem value="">All</MenuItem>
          {["draft", "published", "archived"].map((status) => <MenuItem key={status} value={status}>{status[0].toUpperCase() + status.slice(1)}</MenuItem>)}
        </TextField>
      </Stack>
      <ListState request={request} empty={filters.search || filters.status ? "Nothing matches your filters." : `No ${resource.label.toLowerCase()} yet.`} page={filters.page} onPage={(page) => setFilters({ ...filters, page })}>
        {(items) => (
          <Stack spacing={1}>
            {items.map((item) => (
              <Paper key={item.id} variant="outlined" sx={{ p: 2, display: "flex", flexWrap: "wrap", gap: 1, alignItems: "center" }}>
                <Stack sx={{ flex: 1, minWidth: "12.5rem", overflow: "hidden" }}>
                  <Typography sx={{ fontWeight: 600, color: "text.primary" }}>{resource.title(item)}</Typography>
                  <Typography variant="body2" noWrap>{resource.subtitle(item)}</Typography>
                </Stack>
                <StatusChip status={item.status} />
                {canPublish && can(`${name}:update`) && item.status !== "published" && <Button size="small" onClick={() => setStatus(item, "published")}>Publish</Button>}
                {canChange(item, "update") && item.status !== "archived" && <Button size="small" onClick={() => setStatus(item, "archived")}>Archive</Button>}
                {canChange(item, "update") && <Button size="small" onClick={() => setEditing(item)}>Edit</Button>}
                {canChange(item, "delete") && <Button size="small" color="error" onClick={() => setDeleting(item)}>Delete</Button>}
              </Paper>
            ))}
          </Stack>
        )}
      </ListState>
      {editing && (
        <ContentDialog
          name={name}
          resource={resource}
          item={editing === "new" ? null : editing}
          canPublish={canPublish}
          onClose={() => setEditing(null)}
          onSaved={(message) => { setEditing(null); notify(message); request.reload(); }}
        />
      )}
      {deleting && (
        <ConfirmDialog
          title={`Delete “${resource.title(deleting)}”?`}
          text="This cannot be undone. Archive it instead if you may need it later."
          onClose={() => setDeleting(null)}
          onConfirm={() => run({ method: "DELETE" }, `/admin/${name}/${deleting.id}`)}
        />
      )}
    </>
  );
}

export default function AdminContent() {
  const { resource: name } = useParams();
  const resource = Object.hasOwn(cmsResources, name) ? cmsResources[name] : null;
  // The key gives every content type its own filters and dialogs.
  return resource ? <ContentManager key={name} name={name} resource={resource} /> : <Navigate to="/admin" replace />;
}
