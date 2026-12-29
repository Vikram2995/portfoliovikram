import { apiRequest } from "./client";

export function uploadMedia(file) {
  const form = new FormData();
  form.append("file", file);
  return apiRequest("/admin/media", { method: "POST", body: form });
}
