// Leave VITE_API_BASE_URL unset in development: Vite proxies /api and /uploads to the backend.
const baseUrl = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

export const UNAUTHORIZED_EVENT = "cms:unauthorized";

export class ApiError extends Error {
  constructor(message, status = 0, errors = []) {
    super(message);
    this.status = status;
    /** { fieldName: message } for showing errors next to inputs. */
    this.fields = Object.fromEntries(errors.map((error) => [error.field.split(".")[0], error.message]));
  }
}

/** Resolves to { data, meta, message }, or throws an ApiError with a message fit for display. */
export async function apiRequest(path, { method = "GET", body, signal } = {}) {
  const isForm = body instanceof FormData;
  let response;
  try {
    response = await fetch(`${baseUrl}/api/v1${path}`, {
      method,
      signal,
      credentials: "include",
      headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
      body: isForm ? body : body && JSON.stringify(body),
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new ApiError("Cannot reach the server. Check your connection and try again.");
  }

  const result = await response.json().catch(() => null);
  if (!response.ok || !result) {
    if (response.status === 401) window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
    throw new ApiError(result?.message || "The server is not responding properly. Try again shortly.", response.status, result?.errors);
  }
  return result;
}

/** Uploaded files are stored as "/uploads/…"; other images are full URLs already. */
export const assetUrl = (url) => (url?.startsWith("/uploads/") ? `${baseUrl}${url}` : url || "");

export function toQuery(params) {
  const entries = Object.entries(params).filter(([, value]) => value !== "" && value != null);
  return entries.length ? `?${new URLSearchParams(entries)}` : "";
}
