import { useRef, useState } from "react";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import { adminApi } from "../../api/adminApi";

export default function CMSImageField({ label = "Image", value = "", publicId = "", persistedPublicId = "", onChange }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const upload = async (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return setError("Choose an image file.");
    if (file.size > 8 * 1024 * 1024) return setError("Image must be 8 MB or smaller.");

    setError("");
    setBusy(true);
    const form = new FormData();
    form.append("image", file);
    try {
      const result = await adminApi("/api/media/images", { method: "POST", body: form });
      onChange?.(result.url, result);
      if (publicId && publicId !== persistedPublicId && publicId !== result.publicId) {
        try {
          await adminApi("/api/media/images", { method: "DELETE", body: JSON.stringify({ publicId }) });
        } catch {
          setError("Image replaced, but the previous unsaved Cloudinary image could not be deleted.");
        }
      }
    } catch (uploadError) {
      setError(uploadError.message || "Upload failed.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const remove = async () => {
    setError("");
    setBusy(true);
    try {
      if (publicId && publicId !== persistedPublicId) {
        await adminApi("/api/media/images", { method: "DELETE", body: JSON.stringify({ publicId }) });
      }
      onChange?.("", { publicId: "" });
    } catch (removeError) {
      setError(removeError.message || "Image removal failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Stack spacing={1.5}>
      <Typography variant="subtitle1">{label}</Typography>
      {value && <Box component="img" src={value} alt={`${label} preview`} sx={{ width: "100%", maxWidth: "26.25rem", maxHeight: "16.25rem", objectFit: "contain", borderRadius: 1, bgcolor: "action.hover" }} />}
      <TextField label={`${label} URL`} value={value} onChange={(event) => onChange?.(event.target.value, { publicId: "" })} fullWidth size="small" />
      <Button variant="outlined" component="label" disabled={busy} sx={{ alignSelf: "flex-start" }}>
        {busy ? "Uploading…" : value ? "Replace image" : "Upload image"}
        <input ref={inputRef} hidden type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(event) => upload(event.target.files?.[0])} />
      </Button>
      {value && <Button color="error" variant="text" disabled={busy} onClick={remove} sx={{ alignSelf: "flex-start" }}>Remove image</Button>}
      {error && <Typography color="error" variant="body2">{error}</Typography>}
    </Stack>
  );
}
