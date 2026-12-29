import { useState } from "react";
import {
  Alert, Button, Checkbox, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography,
} from "@mui/material";
import { apiRequest } from "../../api/client";
import ConfirmDialog from "../../components/cms/ConfirmDialog";
import ListState from "../../components/cms/ListState";
import PageHeader from "../../components/cms/PageHeader";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import { useApi } from "../../hooks/useApi";
import { useNotify } from "../../hooks/useNotify";

const actions = ["read", "create", "update", "delete", "publish"];

/** Any action needs "read", so granting one adds it and revoking "read" clears the module. */
function toggle(permissions, module, action) {
  const id = `${module}:${action}`;
  if (!permissions.includes(id)) return [...new Set([...permissions, `${module}:read`, id])];
  return permissions.filter((permission) => (action === "read" ? !permission.startsWith(`${module}:`) : permission !== id));
}

function PermissionTable({ catalogue, value, onChange, isDisabled }) {
  return (
    <TableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Module</TableCell>
            {actions.map((action) => <TableCell key={action} align="center" sx={{ textTransform: "capitalize" }}>{action}</TableCell>)}
          </TableRow>
        </TableHead>
        <TableBody>
          {catalogue.map(({ module, label, actions: available }) => (
            <TableRow key={module}>
              <TableCell component="th" scope="row">{label}</TableCell>
              {actions.map((action) => (
                <TableCell key={action} align="center" padding="checkbox">
                  {available.includes(action) && (
                    <Checkbox
                      size="small"
                      checked={value.includes(`${module}:${action}`)}
                      disabled={isDisabled(`${module}:${action}`)}
                      onChange={() => onChange(toggle(value, module, action))}
                      slotProps={{ input: { "aria-label": `${label}: ${action}` } }}
                    />
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

function RoleDialog({ role, catalogue, readOnly, onClose, onSaved }) {
  const { can } = useAdminAuth();
  const [name, setName] = useState(role?.name ?? "");
  const [description, setDescription] = useState(role?.description ?? "");
  const [permissions, setPermissions] = useState(role?.permissions ?? []);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { message } = await apiRequest(`/admin/roles${role ? `/${role.id}` : ""}`, { method: role ? "PATCH" : "POST", body: { name, description, permissions } });
      onSaved(message);
    } catch (failure) {
      setError(failure);
      setBusy(false);
    }
  };

  return (
    <Dialog open onClose={busy ? undefined : onClose} fullWidth maxWidth="md" slotProps={{ paper: { component: "form", onSubmit: submit } }}>
      <DialogTitle>{readOnly ? role.name : role ? "Edit role" : "New role"}</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2.5}>
          {error && <Alert severity="error">{error.message}</Alert>}
          {!readOnly && <TextField label="Name" required value={name} onChange={(event) => setName(event.target.value)} error={Boolean(error?.fields?.name)} helperText={error?.fields?.name} />}
          {!readOnly && <TextField label="Description" value={description} onChange={(event) => setDescription(event.target.value)} />}
          <PermissionTable catalogue={catalogue} value={permissions} onChange={setPermissions} isDisabled={(permission) => readOnly || !can(permission)} />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={busy}>{readOnly ? "Close" : "Cancel"}</Button>
        {!readOnly && <Button type="submit" variant="contained" disabled={busy}>Save</Button>}
      </DialogActions>
    </Dialog>
  );
}

export default function AdminRoles() {
  const { can } = useAdminAuth();
  const notify = useNotify();
  const [open, setOpen] = useState(null); // { role, readOnly }
  const [deleting, setDeleting] = useState(null);
  const request = useApi("/admin/roles");
  const { data: catalogue } = useApi("/admin/roles/permissions");
  const editable = (role) => !role.isSuper && role.permissions.every(can);

  const remove = async () => {
    try {
      notify((await apiRequest(`/admin/roles/${deleting.id}`, { method: "DELETE" })).message);
      request.reload();
    } catch (error) {
      notify(error.message, "error");
    }
  };

  return (
    <>
      <PageHeader title="Roles" description="A role decides what its users can see and do. Changes apply immediately.">
        {can("roles:create") && <Button variant="contained" disabled={!catalogue} onClick={() => setOpen({ role: null })}>New role</Button>}
      </PageHeader>
      <ListState request={request} empty="No roles found.">
        {(roles) => (
          <Stack spacing={1}>
            {roles.map((role) => (
              <Paper key={role.id} variant="outlined" sx={{ p: 2, display: "flex", flexWrap: "wrap", gap: 1, alignItems: "center" }}>
                <Stack sx={{ flex: 1, minWidth: "13.75rem" }}>
                  <Typography sx={{ fontWeight: 600, color: "text.primary" }}>{role.name}</Typography>
                  <Typography variant="body2">{role.description}</Typography>
                </Stack>
                {role.isSystem && <Chip size="small" label="Built-in" />}
                <Chip size="small" variant="outlined" label={`${role.userCount} ${role.userCount === 1 ? "user" : "users"}`} />
                <Button size="small" disabled={!catalogue} onClick={() => setOpen({ role, readOnly: true })}>View</Button>
                {can("roles:update") && editable(role) && <Button size="small" disabled={!catalogue} onClick={() => setOpen({ role })}>Edit</Button>}
                {can("roles:delete") && editable(role) && !role.isSystem && <Button size="small" color="error" onClick={() => setDeleting(role)}>Delete</Button>}
              </Paper>
            ))}
          </Stack>
        )}
      </ListState>
      {open && <RoleDialog {...open} catalogue={catalogue} onClose={() => setOpen(null)} onSaved={(message) => { setOpen(null); notify(message); request.reload(); }} />}
      {deleting && <ConfirmDialog title={`Delete the ${deleting.name} role?`} text="Only roles without users can be deleted." onClose={() => setDeleting(null)} onConfirm={remove} />}
    </>
  );
}
