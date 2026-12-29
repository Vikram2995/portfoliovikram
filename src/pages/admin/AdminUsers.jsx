import { useState } from "react";
import {
  Alert, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, MenuItem, Paper, Stack, Switch, TextField, Typography,
} from "@mui/material";
import { apiRequest, toQuery } from "../../api/client";
import ConfirmDialog from "../../components/cms/ConfirmDialog";
import ListState from "../../components/cms/ListState";
import PageHeader from "../../components/cms/PageHeader";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import { useApi } from "../../hooks/useApi";
import { useNotify } from "../../hooks/useNotify";

function UserDialog({ user, roles, isSelf, onClose, onSaved }) {
  const [form, setForm] = useState({ name: user?.name ?? "", email: user?.email ?? "", role: user?.role?.id ?? "", active: user?.active ?? true, password: "" });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm((current) => ({ ...current, [name]: event.target.value })),
    error: Boolean(error?.fields?.[name]),
    helperText: error?.fields?.[name],
    fullWidth: true,
  });

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const { password, ...rest } = form;
    try {
      const { message } = await apiRequest(`/admin/users${user ? `/${user.id}` : ""}`, { method: user ? "PATCH" : "POST", body: { ...rest, ...(password && { password }) } });
      onSaved(message);
    } catch (failure) {
      setError(failure);
      setBusy(false);
    }
  };

  return (
    <Dialog open onClose={busy ? undefined : onClose} fullWidth maxWidth="xs" slotProps={{ paper: { component: "form", onSubmit: submit } }}>
      <DialogTitle>{user ? "Edit user" : "New user"}</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2.5}>
          {error && <Alert severity="error">{error.message}</Alert>}
          <TextField label="Name" required {...field("name")} />
          <TextField label="Email" type="email" required {...field("email")} />
          <TextField label="Role" select required disabled={isSelf} {...field("role")}>
            {roles.map((role) => <MenuItem key={role.id} value={role.id}>{role.name}</MenuItem>)}
          </TextField>
          {!isSelf && (
            <TextField
              label={user ? "New password" : "Password"}
              type="password"
              autoComplete="new-password"
              required={!user}
              {...field("password")}
              helperText={error?.fields?.password || (user ? "Leave empty to keep the current one. Changing it signs the user out." : "At least 10 characters.")}
            />
          )}
          {!isSelf && <FormControlLabel control={<Switch checked={form.active} onChange={(event) => setForm({ ...form, active: event.target.checked })} />} label="Can sign in" />}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={busy}>Cancel</Button>
        <Button type="submit" variant="contained" disabled={busy}>Save</Button>
      </DialogActions>
    </Dialog>
  );
}

export default function AdminUsers() {
  const { admin, can } = useAdminAuth();
  const notify = useNotify();
  const [filters, setFilters] = useState({ search: "", page: 1 });
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const request = useApi(`/admin/users${toQuery(filters)}`);
  const { data: roles } = useApi("/admin/users/assignable-roles");
  // Users whose role has more access than ours cannot be managed; the API refuses it too.
  const manageable = (user) => roles?.some((role) => role.id === user.role?.id);

  const remove = async () => {
    try {
      notify((await apiRequest(`/admin/users/${deleting.id}`, { method: "DELETE" })).message);
      request.reload();
    } catch (error) {
      notify(error.message, "error");
    }
  };

  return (
    <>
      <PageHeader title="Users" description="People who can sign in to this CMS.">
        {can("users:create") && <Button variant="contained" disabled={!roles} onClick={() => setEditing("new")}>New user</Button>}
      </PageHeader>
      <TextField size="small" label="Search" fullWidth value={filters.search} onChange={(event) => setFilters({ search: event.target.value, page: 1 })} />
      <ListState request={request} empty="No users found." page={filters.page} onPage={(page) => setFilters({ ...filters, page })}>
        {(users) => (
          <Stack spacing={1}>
            {users.map((user) => (
              <Paper key={user.id} variant="outlined" sx={{ p: 2, display: "flex", flexWrap: "wrap", gap: 1, alignItems: "center" }}>
                <Stack sx={{ flex: 1, minWidth: "12.5rem" }}>
                  <Typography sx={{ fontWeight: 600, color: "text.primary" }}>{user.name}{user.id === admin.id && " (you)"}</Typography>
                  <Typography variant="body2">{user.email} · {user.lastLoginAt ? `Last sign-in ${new Date(user.lastLoginAt).toLocaleString()}` : "Never signed in"}</Typography>
                </Stack>
                <Chip size="small" color="primary" variant="outlined" label={user.role?.name ?? "No role"} />
                {!user.active && <Chip size="small" color="warning" label="Disabled" />}
                {can("users:update") && manageable(user) && <Button size="small" onClick={() => setEditing(user)}>Edit</Button>}
                {can("users:delete") && manageable(user) && user.id !== admin.id && <Button size="small" color="error" onClick={() => setDeleting(user)}>Delete</Button>}
              </Paper>
            ))}
          </Stack>
        )}
      </ListState>
      {editing && (
        <UserDialog
          user={editing === "new" ? null : editing}
          roles={roles}
          isSelf={editing.id === admin.id}
          onClose={() => setEditing(null)}
          onSaved={(message) => { setEditing(null); notify(message); request.reload(); }}
        />
      )}
      {deleting && <ConfirmDialog title={`Delete ${deleting.name}?`} text="They are signed out at once. Content they created stays." onClose={() => setDeleting(null)} onConfirm={remove} />}
    </>
  );
}
