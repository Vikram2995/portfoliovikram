import { useState } from "react";
import { Alert, Box, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAdminAuth } from "../../hooks/useAdminAuth";

export default function AdminLogin() {
  const { admin, checking, signIn } = useAdminAuth();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!checking && admin) return <Navigate to={location.state?.from?.pathname || "/admin"} replace />;

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signIn(email, password);
    } catch (loginError) {
      setError(loginError.message);
      setBusy(false);
    }
  };

  return (
    <Box sx={{ maxWidth: "30rem", mx: "auto", px: 2, py: { xs: 5, sm: 9 } }}>
      <Paper component="form" onSubmit={submit} elevation={2} sx={{ p: { xs: 3, sm: 5 } }}>
        <Stack spacing={2.5}>
          <Typography component="h1" variant="h4">CMS sign in</Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Email" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required fullWidth />
          <TextField label="Password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required fullWidth />
          <Button type="submit" variant="contained" disabled={busy || checking}>{busy ? "Signing in…" : "Sign in"}</Button>
          <Button component={Link} to="/">Back to site</Button>
        </Stack>
      </Paper>
    </Box>
  );
}
