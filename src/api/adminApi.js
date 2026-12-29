const apiBase = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export async function adminApi(path, options = {}) {
  const response = await fetch(`${apiBase}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.body && !(options.body instanceof FormData) ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    throw new Error(`API returned ${contentType || "a non-JSON response"}. Check the backend and Vite API proxy.`);
  }
  const result = await response.json();
  if (!response.ok) {
    const error = new Error(result.message || "Request failed.");
    error.status = response.status;
    throw error;
  }
  return result;
}

export function getAdminSession() {
  return adminApi("/api/auth/session");
}

export function loginAdmin(email, password) {
  return adminApi("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
}

export function logoutAdmin() {
  return adminApi("/api/auth/logout", { method: "POST", body: "{}" });
}
