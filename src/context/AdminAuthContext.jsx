import { useEffect, useState } from "react";
import { UNAUTHORIZED_EVENT, apiRequest } from "../api/client";
import { AdminAuthContext } from "./adminAuthState";

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;
    apiRequest("/auth/me")
      .then(({ data }) => { if (active) setAdmin(data); })
      .catch(() => { if (active) setAdmin(null); })
      .finally(() => { if (active) setChecking(false); });
    // Any 401 means the session ended, so the guarded routes fall back to the login page.
    const onUnauthorized = () => setAdmin(null);
    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
    return () => {
      active = false;
      window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
    };
  }, []);

  const signIn = async (email, password) => {
    const { data } = await apiRequest("/auth/login", { method: "POST", body: { email, password } });
    setAdmin(data);
  };

  const signOut = async () => {
    await apiRequest("/auth/logout", { method: "POST" });
    setAdmin(null);
  };

  /** Hides what the role cannot use. The API enforces the same rules on every request. */
  const can = (permission) => admin?.permissions.includes(permission) ?? false;

  return <AdminAuthContext.Provider value={{ admin, checking, can, signIn, signOut, setAdmin }}>{children}</AdminAuthContext.Provider>;
}
