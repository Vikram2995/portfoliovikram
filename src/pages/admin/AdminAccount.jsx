import { useState } from "react";
import { Alert, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import { apiRequest } from "../../api/client";
import PageHeader from "../../components/cms/PageHeader";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import { useNotify } from "../../hooks/useNotify";

function NameForm() {
  const { admin, setAdmin } = useAdminAuth();
  const notify = useNotify();
  const [name, setName] = useState(admin.name);
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const { data, message } = await apiRequest("/auth/me", { method: "PATCH", body: { name } });
      setAdmin(data);
      notify(message);
    } catch (failure) {
      setError(failure.message);
    }
  };

  return (
    <Paper component="form" onSubmit={submit} variant="outlined" sx={{ p: 3 }}>
      <Stack spacing={2}>
        {error && <Alert severity="error">{error}</Alert>}
        <Typography>{admin.email} · {admin.role.name}</Typography>
        <TextField label="Name" required value={name} onChange={(event) => setName(event.target.value)} />
        <Button type="submit" variant="contained" sx={{ alignSelf: "flex-start" }}>Save name</Button>
      </Stack>
    </Paper>
  );
}

function PasswordForm() {
  const notify = useNotify();
  const blank = { currentPassword: "", newPassword: "", repeat: "" };
  const [form, setForm] = useState(blank);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const mismatch = form.repeat !== "" && form.repeat !== form.newPassword;

  const submit = async (event) => {
    event.preventDefault();
    if (form.repeat !== form.newPassword) return;
    setBusy(true);
    setError(null);
    try {
      const { currentPassword, newPassword } = form;
      notify((await apiRequest("/auth/change-password", { method: "POST", body: { currentPassword, newPassword } })).message);
      setForm(blank);
    } catch (failure) {
      setError(failure);
    } finally {
      setBusy(false);
    }
  };

  const field = (name) => ({ type: "password", required: true, value: form[name], onChange: (event) => setForm({ ...form, [name]: event.target.value }) });

  return (
    <Paper component="form" onSubmit={submit} variant="outlined" sx={{ p: 3 }}>
      <Stack spacing={2}>
        <Typography component="h2" variant="h6">Change password</Typography>
        {error && <Alert severity="error">{error.message}</Alert>}
        <TextField label="Current password" autoComplete="current-password" {...field("currentPassword")} error={Boolean(error?.fields?.currentPassword)} helperText={error?.fields?.currentPassword} />
        <TextField label="New password" autoComplete="new-password" {...field("newPassword")} error={Boolean(error?.fields?.newPassword)} helperText={error?.fields?.newPassword || "At least 10 characters."} />
        <TextField label="Repeat new password" autoComplete="new-password" {...field("repeat")} error={mismatch} helperText={mismatch && "The passwords do not match."} />
        <Button type="submit" variant="contained" disabled={busy} sx={{ alignSelf: "flex-start" }}>Change password</Button>
      </Stack>
    </Paper>
  );
}

export default function AdminAccount() {
  return (
    <>
      <PageHeader title="Your account" />
      <Stack spacing={3} sx={{ maxWidth: "30rem" }}><NameForm /><PasswordForm /></Stack>
    </>
  );
}
