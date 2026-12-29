import { CircularProgress, Stack } from "@mui/material";
import { Navigate, useLocation } from "react-router-dom";
import { useAdminAuth } from "../../hooks/useAdminAuth";

export default function AdminRoute({ children }) {
  const { admin, checking } = useAdminAuth();
  const location = useLocation();
  if (checking) return <Stack sx={{ py: 8, alignItems: "center" }}><CircularProgress aria-label="Checking admin session" /></Stack>;
  if (!admin) return <Navigate to="/admin/login" replace state={{ from: location }} />;
  return children;
}
