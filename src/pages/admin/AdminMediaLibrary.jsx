import { useRef, useState } from "react";
import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { apiRequest, assetUrl, toQuery } from "../../api/client";
import { uploadMedia } from "../../api/media";
import ConfirmDialog from "../../components/cms/ConfirmDialog";
import ListState from "../../components/cms/ListState";
import PageHeader from "../../components/cms/PageHeader";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import { useApi } from "../../hooks/useApi";
import { useNotify } from "../../hooks/useNotify";

const size = (bytes) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

export default function AdminMediaLibrary() {
  const { can } = useAdminAuth();
  const notify = useNotify();
  const inputRef = useRef(null);
  const [filters, setFilters] = useState({ search: "", page: 1, limit: 24 });
  const [busy, setBusy] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const request = useApi(`/admin/media${toQuery(filters)}`);

  const attempt = async (action) => {
    try {
      notify((await action()).message);
      request.reload();
    } catch (error) {
      notify(error.message, "error");
    }
  };

  const upload = async (file) => {
    if (!file) return;
    setBusy(true);
    await attempt(() => uploadMedia(file));
    setBusy(false);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <>
      <PageHeader title="Media library" description="JPG, PNG, WebP, GIF or PDF, up to 8 MB each.">
        {can("media:create") && (
          <Button component="label" variant="contained" disabled={busy}>
            {busy ? "Uploading…" : "Upload file"}
            <input ref={inputRef} hidden type="file" accept="image/jpeg,image/png,image/webp,image/gif,application/pdf" onChange={(event) => upload(event.target.files?.[0])} />
          </Button>
        )}
      </PageHeader>
      <TextField size="small" label="Search by file name" fullWidth value={filters.search} onChange={(event) => setFilters({ ...filters, search: event.target.value, page: 1 })} />
      <ListState request={request} empty="No files found." page={filters.page} onPage={(page) => setFilters({ ...filters, page })}>
        {(files) => (
          <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 12.5rem), 1fr))" }}>
            {files.map((file) => (
              <Paper key={file.id} variant="outlined" sx={{ p: 1.5 }}>
                <Box component="a" href={assetUrl(file.url)} target="_blank" rel="noopener noreferrer" sx={{ display: "flex", height: "8.75rem", alignItems: "center", justifyContent: "center" }}>
                  {file.mimeType === "application/pdf"
                    ? <PictureAsPdfIcon sx={{ fontSize: "5rem" }} titleAccess="PDF file" />
                    : <Box component="img" src={assetUrl(file.url)} alt={file.originalName} loading="lazy" sx={{ maxWidth: "100%", maxHeight: "100%" }} />}
                </Box>
                <Typography variant="body2" noWrap title={file.originalName}>{file.originalName}</Typography>
                <Typography variant="caption">{size(file.size)}</Typography>
                {can("media:delete") && <Button size="small" color="error" sx={{ float: "right" }} onClick={() => setDeleting(file)}>Delete</Button>}
              </Paper>
            ))}
          </Box>
        )}
      </ListState>
      {deleting && <ConfirmDialog title={`Delete ${deleting.originalName}?`} text="This cannot be undone. Files still used on the site are protected." onClose={() => setDeleting(null)} onConfirm={() => attempt(() => apiRequest(`/admin/media/${deleting.id}`, { method: "DELETE" }))} />}
    </>
  );
}
