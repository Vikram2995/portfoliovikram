import { useState } from "react";
import { Alert, Box, Button, Chip, Container, Divider, Paper, Stack, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import CMSImageField from "../../components/cms/CMSImageField";
import { adminApi } from "../../api/adminApi";
import { useAdminAuth } from "../../hooks/useAdminAuth";

const statusLabel = { draft: "Draft", published: "Published", unpublished: "Unpublished" };
const statusColor = { draft: "default", published: "success", unpublished: "warning" };

export default function AdminMedia() {
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imagePublicId, setImagePublicId] = useState("");
  const [originalImagePublicId, setOriginalImagePublicId] = useState("");
  const [items, setItems] = useState([]);
  const [editingId, setEditingId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { admin, signOut } = useAdminAuth();
  const navigate = useNavigate();

  const loadItems = async () => {
    setBusy(true);
    setError("");
    try {
      setItems(await adminApi("/api/content/admin/"));
      setMessage("Content list refreshed.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const resetForm = () => {
    setTitle("");
    setImageUrl("");
    setImagePublicId("");
    setOriginalImagePublicId("");
    setEditingId("");
  };

  const saveWithStatus = async (status) => {
    if (!title.trim()) return setError("Enter a content title before saving.");
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const body = JSON.stringify({ title, imageUrl, imagePublicId });
      let item = editingId
        ? await adminApi(`/api/content/admin/${editingId}`, { method: "PUT", body })
        : await adminApi("/api/content/admin/", { method: "POST", body });
      if (item.status !== status) {
        item = await adminApi(`/api/content/admin/${item._id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
      }
      if (originalImagePublicId && originalImagePublicId !== imagePublicId) {
        try {
          await adminApi("/api/media/images", { method: "DELETE", body: JSON.stringify({ publicId: originalImagePublicId }) });
        } catch {
          setMessage("Content saved, but the previous Cloudinary image could not be deleted.");
        }
      }
      setEditingId(item._id);
      setOriginalImagePublicId(imagePublicId);
      setMessage((current) => current || `Content saved as ${statusLabel[status]}.`);
      setItems(await adminApi("/api/content/admin/"));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const changeStatus = async (item, status) => {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await adminApi(`/api/content/admin/${item._id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
      setItems(await adminApi("/api/content/admin/"));
      setMessage(`“${item.title}” is now ${statusLabel[status]}.`);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const deleteItem = async (item) => {
    if (!window.confirm(`Delete “${item.title}”? This cannot be undone.`)) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await adminApi(`/api/content/admin/${item._id}`, { method: "DELETE" });
      setItems((current) => current.filter((entry) => entry._id !== item._id));
      if (item.imagePublicId) {
        try {
          await adminApi("/api/media/images", { method: "DELETE", body: JSON.stringify({ publicId: item.imagePublicId }) });
        } catch {
          setMessage("Content deleted, but its Cloudinary image could not be deleted.");
        }
      }
      if (editingId === item._id) resetForm();
      setMessage((current) => current || "Content deleted.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const editItem = (item) => {
    setEditingId(item._id);
    setTitle(item.title);
    setImageUrl(item.imageUrl || "");
    setImagePublicId(item.imagePublicId || "");
    setOriginalImagePublicId(item.imagePublicId || "");
    setMessage(`Editing “${item.title}”. Saving as Draft will remove it from public results.`);
    setError("");
  };

  const logout = async () => {
    try {
      await signOut();
    } catch {
      // The local protected view is cleared even if the API is unreachable.
    } finally {
      navigate("/admin/login", { replace: true });
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" component="h1">CMS content management</Typography>
          <Typography color="text.secondary">Edit content and control whether it is visible through public content APIs.</Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
            <Typography variant="body2" color="text.secondary">Signed in as {admin?.email}</Typography>
            <Button size="small" onClick={logout}>Log out</Button>
          </Stack>
        </Box>
        {error && <Alert severity="error">{error}</Alert>}
        {message && <Alert severity="info">{message}</Alert>}
        <Paper elevation={1} sx={{ p: { xs: 2, sm: 4 } }}>
          <Stack spacing={3}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
              <Button variant="outlined" disabled={busy} onClick={loadItems}>Load / refresh content</Button>
              <Button variant="text" disabled={busy} onClick={resetForm}>New content</Button>
            </Stack>
            <Divider />
            <Typography variant="h6">{editingId ? "Edit content" : "New content"}</Typography>
            <TextField label="Content title" value={title} onChange={(event) => setTitle(event.target.value)} required inputProps={{ maxLength: 200 }} />
            <CMSImageField
              label="Content image"
              value={imageUrl}
              publicId={imagePublicId}
              persistedPublicId={originalImagePublicId}
              onChange={(url, meta) => { setImageUrl(url); setImagePublicId(meta?.publicId || ""); }}
            />
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
              <Button variant="outlined" disabled={busy} onClick={() => saveWithStatus("draft")}>{busy ? "Saving…" : "Save Draft"}</Button>
              <Button variant="contained" disabled={busy} onClick={() => saveWithStatus("published")}>{busy ? "Saving…" : "Publish"}</Button>
            </Stack>
          </Stack>
        </Paper>

        <Stack spacing={2}>
          <Typography variant="h5" component="h2">Saved content</Typography>
          {!items.length && <Typography color="text.secondary">Load content to see drafts, published, and unpublished records.</Typography>}
          {items.map((item) => (
            <Paper key={item._id} variant="outlined" sx={{ p: 2 }}>
              <Stack spacing={1.5}>
                <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} spacing={1}>
                  <Typography variant="h6">{item.title}</Typography>
                  <Chip size="small" color={statusColor[item.status]} label={statusLabel[item.status] || item.status} />
                </Stack>
                <Typography variant="caption" color="text.secondary">Updated {new Date(item.updatedAt).toLocaleString()}</Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  <Button size="small" disabled={busy} onClick={() => editItem(item)}>Edit</Button>
                  {item.status !== "published" && <Button size="small" disabled={busy} onClick={() => changeStatus(item, "published")}>Publish</Button>}
                  {item.status === "published" && <Button size="small" color="warning" disabled={busy} onClick={() => changeStatus(item, "unpublished")}>Unpublish</Button>}
                  {item.status === "unpublished" && <Button size="small" disabled={busy} onClick={() => changeStatus(item, "draft")}>Move to Draft</Button>}
                  <Button size="small" color="error" disabled={busy} onClick={() => deleteItem(item)}>Delete</Button>
                </Stack>
              </Stack>
            </Paper>
          ))}
        </Stack>
      </Stack>
    </Container>
  );
}
