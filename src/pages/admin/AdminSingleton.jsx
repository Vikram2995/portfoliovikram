import { useState } from "react";
import { Alert, Button, CircularProgress, MenuItem, Paper, Stack, TextField, Typography } from "@mui/material";
import { apiRequest } from "../../api/client";
import FormField from "../../components/cms/FormField";
import PageHeader from "../../components/cms/PageHeader";
import { fromForm, toForm } from "../../components/cms/formValues";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import { useApi } from "../../hooks/useApi";
import { useNotify } from "../../hooks/useNotify";

const pages = {
  profile: {
    title: "Profile",
    description: "Shown in the hero, About Me, Skills and Contact sections.",
    fields: [
      { name: "fullName", label: "Full name", required: true },
      { name: "headline", label: "Headline" },
      { name: "bio", label: "Short bio (hero)", type: "multiline" },
      { name: "avatarUrl", label: "Hero photo", type: "image", help: "Shown in black and white. A dark background works best. Leave empty to use the built-in photo." },
      { name: "email", label: "Public email" },
      { name: "phone", label: "Public phone" },
      { name: "cvUrl", label: "CV (PDF)", type: "pdf" },
      { name: "aboutGreeting", label: "About Me: greeting", help: "The words in the speech box." },
      { name: "about", label: "About Me: text", type: "multiline" },
      { name: "aboutImageUrl", label: "About Me: photo", type: "image", help: "Shown in black and white. A dark background works best. Leave empty to use the hero photo." },
      { name: "ctaTitle", label: "Hire banner: title" },
      { name: "ctaImageUrl", label: "Hire banner: background", type: "image", help: "Darkened automatically. Leave empty to use the built-in drawing." },
      { name: "skillsTitle", label: "Skills: heading" },
      { name: "skillsText", label: "Skills: text", type: "multiline", help: "Leave an empty line between paragraphs." },
      { name: "statsImageUrl", label: "Counters: background", type: "image", help: "Shown dimmed and in black and white. Leave empty to use the hero photo." },
      { name: "address", label: "Contact: address", type: "multiline", help: "Leave empty to hide it." },
      { name: "availableForHire", label: "Show the “Hire Me” button and banner", type: "switch" },
    ],
    hasSocials: true,
  },
  settings: {
    title: "Site settings",
    fields: [
      { name: "siteTitle", label: "Browser tab title", required: true },
      { name: "metaDescription", label: "Search engine description", type: "multiline" },
      { name: "footerText", label: "Footer: copyright", help: "Leave empty for “Copyright © (this year) (your name) All rights Reserved.”" },
      { name: "footerCredit", label: "Footer: developed by", help: "Leave empty to use your name." },
      { name: "contactFormEnabled", label: "Show the contact form", type: "switch" },
    ],
  },
};

const platforms = ["facebook", "github", "instagram", "linkedin", "twitter", "youtube", "website"];

function SocialsEditor({ value, onChange, disabled, error }) {
  const update = (index, change) => onChange(value.map((entry, i) => (i === index ? { ...entry, ...change } : entry)));
  return (
    <Stack spacing={1.5}>
      <Typography component="h2" variant="h6">Social links</Typography>
      {error && <Alert severity="error">Social links: {error}</Alert>}
      {value.map((entry, index) => (
        <Stack key={index} direction={{ xs: "column", sm: "row" }} spacing={1}>
          <TextField select size="small" label="Platform" value={entry.platform} disabled={disabled} onChange={(event) => update(index, { platform: event.target.value })} sx={{ minWidth: "9.375rem" }}>
            {platforms.map((name) => <MenuItem key={name} value={name}>{name}</MenuItem>)}
          </TextField>
          <TextField size="small" label="URL" required value={entry.url} disabled={disabled} onChange={(event) => update(index, { url: event.target.value })} fullWidth />
          <Button color="error" disabled={disabled} onClick={() => onChange(value.filter((_, i) => i !== index))}>Remove</Button>
        </Stack>
      ))}
      <Button sx={{ alignSelf: "flex-start" }} disabled={disabled || value.length >= 10} onClick={() => onChange([...value, { platform: "linkedin", url: "" }])}>Add link</Button>
    </Stack>
  );
}

function SingletonForm({ name, page, record }) {
  const { can } = useAdminAuth();
  const notify = useNotify();
  const [form, setForm] = useState(() => toForm(page.fields, record));
  const [socials, setSocials] = useState(record.socials ?? []);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const readOnly = !can(`${name}:update`);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const body = { ...fromForm(page.fields, form), ...(page.hasSocials && { socials }) };
      notify((await apiRequest(`/admin/${name}`, { method: "PATCH", body })).message);
    } catch (failure) {
      setError(failure);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Paper component="form" onSubmit={submit} variant="outlined" sx={{ p: 3, maxWidth: "45rem" }}>
      <Stack spacing={2.5}>
        {readOnly && <Alert severity="info">Your role can view this page but not change it.</Alert>}
        {error && <Alert severity="error">{error.message}</Alert>}
        {page.fields.map((field) => (
          <FormField key={field.name} field={field} value={form[field.name]} disabled={busy || readOnly} error={error?.fields?.[field.name]} onChange={(value) => setForm((current) => ({ ...current, [field.name]: value }))} />
        ))}
        {page.hasSocials && <SocialsEditor value={socials} onChange={setSocials} disabled={busy || readOnly} error={error?.fields?.socials} />}
        {!readOnly && <Button type="submit" variant="contained" disabled={busy} sx={{ alignSelf: "flex-start" }}>{busy ? "Saving…" : "Save changes"}</Button>}
      </Stack>
    </Paper>
  );
}

/** Editor for the single-record modules: profile and settings. */
export default function AdminSingleton({ name }) {
  const page = pages[name];
  const { data, error } = useApi(`/admin/${name}`);
  return (
    <>
      <PageHeader title={page.title} description={page.description} />
      {error && <Alert severity="error">{error.message}</Alert>}
      {!data && !error && <CircularProgress aria-label="Loading" />}
      {data && <SingletonForm name={name} page={page} record={data} />}
    </>
  );
}
