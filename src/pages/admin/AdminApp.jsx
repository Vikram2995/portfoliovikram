import { Navigate, Route, Routes } from "react-router-dom";
import AdminLayout from "../../components/cms/AdminLayout";
import AdminRoute from "../../components/cms/AdminRoute";
import { AdminAuthProvider } from "../../context/AdminAuthContext";
import AdminAccount from "./AdminAccount";
import AdminActivity from "./AdminActivity";
import AdminContent from "./AdminContent";
import AdminDashboard from "./AdminDashboard";
import AdminLogin from "./AdminLogin";
import AdminMediaLibrary from "./AdminMediaLibrary";
import AdminMessages from "./AdminMessages";
import AdminRoles from "./AdminRoles";
import AdminSingleton from "./AdminSingleton";
import AdminUsers from "./AdminUsers";

/** Everything under /admin. Loaded on demand so visitors never download the CMS. */
export default function AdminApp() {
  return (
    <AdminAuthProvider>
      <Routes>
        <Route path="login" element={<AdminLogin />} />
        <Route element={<AdminRoute><AdminLayout /></AdminRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="content/:resource" element={<AdminContent />} />
          <Route path="messages" element={<AdminMessages />} />
          <Route path="media" element={<AdminMediaLibrary />} />
          <Route path="profile" element={<AdminSingleton key="profile" name="profile" />} />
          <Route path="settings" element={<AdminSingleton key="settings" name="settings" />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="roles" element={<AdminRoles />} />
          <Route path="activity" element={<AdminActivity />} />
          <Route path="account" element={<AdminAccount />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Routes>
    </AdminAuthProvider>
  );
}
