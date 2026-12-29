import { useRef, useState } from "react";
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography } from "@mui/material";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { assetUrl, toQuery } from "../../api/client";
import { uploadMedia } from "../../api/media";
import { useAdminAuth } from "../../hooks/useAdminAuth";
import { useApi } from "../../hooks/useApi";
import ListState from "./ListState";

function MediaPicker({ type, onPick, onClose }) {
  const [page, setPage] = useState(1);
  const request = useApi(`/admin/media${toQuery({ type, page, limit: 12 })}`);
  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Choose from the media library</DialogTitle>
      <DialogContent>
        <ListState request={request} empty="No files uploaded yet." page={page} onPage={setPage}>
          {(files) => (
            <Box sx={{ display: "grid", gap: 1.5, gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 8.75rem), 1fr))" }}>
              {files.map((file) => (
                <Button key={file.id} variant="outlined" onClick={() => onPick(file.url)} sx={{ flexDirection: "column", textTransform: "none", gap: 1 }}>
                  {file.mimeType === "application/pdf"
                    ? <PictureAsPdfIcon sx={{ fontSize: "5rem" }} />
                    : <Box component="img" src={assetUrl(file.url)} alt="" sx={{ width: "100%", height: "5.625rem", objectFit: "contain" }} />}
                  <Typography variant="caption" noWrap sx={{ maxWidth: "7.5rem" }}>{file.originalName}</Typography>
                </Button>
              ))}
            </Box>
          )}
        </ListState>
      </DialogContent>
      <DialogActions><Button onClick={onClose}>Cancel</Button></DialogActions>
    </Dialog>
  );
}

/** Pick, upload or paste the URL of an image or PDF. */
export default function MediaField({ label, value, onChange, type = "image", error, helperText, disabled }) {
  const { can } = useAdminAuth();
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [picking, setPicking] = useState(false);

  const upload = async (file) => {
    if (!file) return;
    setBusy(true);
    setUploadError("");
    try {
      onChange((await uploadMedia(file)).data.url);
    } catch (failure) {
      setUploadError(failure.message);
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <Stack spacing={1}>
      <TextField label={label} value={value} onChange={(event) => onChange(event.target.value)} error={error} helperText={helperText} disabled={disabled} fullWidth placeholder="https://…" />
      {value && type === "image" && <Box component="img" src={assetUrl(value)} alt={`${label} preview`} sx={{ maxWidth: "15rem", maxHeight: "8.75rem", objectFit: "contain", alignSelf: "flex-start" }} />}
      {uploadError && <Alert severity="error">{uploadError}</Alert>}
      <Stack direction="row" spacing={1}>
        {can("media:create") && (
          <Button component="label" size="small" variant="outlined" disabled={busy || disabled}>
            {busy ? "Uploading…" : "Upload"}
            <input ref={inputRef} hidden type="file" accept={type === "pdf" ? "application/pdf" : "image/jpeg,image/png,image/webp,image/gif"} onChange={(event) => upload(event.target.files?.[0])} />
          </Button>
        )}
        {can("media:read") && <Button size="small" disabled={disabled} onClick={() => setPicking(true)}>Choose from library</Button>}
        {value && <Button size="small" color="error" disabled={disabled} onClick={() => onChange("")}>Remove</Button>}
      </Stack>
      {picking && <MediaPicker type={type} onClose={() => setPicking(false)} onPick={(url) => { onChange(url); setPicking(false); }} />}
    </Stack>
  );
}
