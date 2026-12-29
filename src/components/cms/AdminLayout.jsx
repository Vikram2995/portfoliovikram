import { useCallback, useState } from "react";
import {
  Alert, AppBar, Box, Button, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Snackbar, Toolbar, Typography,
} from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupIcon from "@mui/icons-material/Group";
import HistoryIcon from "@mui/icons-material/History";
import MailIcon from "@mui/icons-material/Mail";
import MenuIcon from "@mui/icons-material/Menu";
import PermMediaIcon from "@mui/icons-material/PermMedia";
import PersonIcon from "@mui/icons-material/Person";
import SecurityIcon from "@mui/icons-material/Security";
import SettingsIcon from "@mui/icons-material/Settings";
import { Link, NavLink, Outlet } from "react-router-dom";
import { cmsResources } from "../../config/cmsResources";
import { NotifyContext } from "../../context/notifyState";
import { useAdminAuth } from "../../hooks/useAdminAuth";

const WIDTH = "15rem";

const cmsTheme = (outer) => createTheme({ ...outer, palette: { ...outer.palette, background: { ...outer.palette.background, default: "#F5F5F5" } } });

const menu = [
  { label: "Dashboard", path: "/admin", icon: DashboardIcon, end: true },
  ...Object.entries(cmsResources).map(([name, { label, icon }]) => ({ label, path: `/admin/content/${name}`, icon, permission: `${name}:read` })),
  { label: "Messages", path: "/admin/messages", icon: MailIcon, permission: "messages:read" },
  { label: "Media library", path: "/admin/media", icon: PermMediaIcon, permission: "media:read" },
  { label: "Profile", path: "/admin/profile", icon: PersonIcon, permission: "profile:read" },
  { label: "Site settings", path: "/admin/settings", icon: SettingsIcon, permission: "settings:read" },
  { label: "Users", path: "/admin/users", icon: GroupIcon, permission: "users:read" },
  { label: "Roles", path: "/admin/roles", icon: SecurityIcon, permission: "roles:read" },
  { label: "Activity", path: "/admin/activity", icon: HistoryIcon, permission: "activity:read" },
];

export default function AdminLayout() {
  const { admin, can, signOut } = useAdminAuth();
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const notify = useCallback((message, severity = "success") => setToast({ message, severity }), []);

  const logOut = () => signOut().catch((error) => notify(error.message, "error"));

  const navigation = (
    <Box component="nav" aria-label="CMS" sx={{ width: WIDTH }}>
      <Toolbar><Typography variant="h6">Portfolio CMS</Typography></Toolbar>
      <List sx={{ px: 1 }}>
        {menu.filter(({ permission }) => !permission || can(permission)).map(({ label, path, icon: Icon, end }) => (
          <ListItemButton
            key={path}
            component={NavLink}
            to={path}
            end={end}
            dense
            onClick={() => setOpen(false)}
            sx={{ borderRadius: 1, "&.active": { bgcolor: "primary.main", color: "#fff", "& .MuiListItemIcon-root": { color: "inherit" } } }}
          >
            <ListItemIcon sx={{ minWidth: "2.25rem" }}><Icon fontSize="small" /></ListItemIcon>
            <ListItemText primary={label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );

  return (
    <ThemeProvider theme={cmsTheme}>
      <NotifyContext.Provider value={notify}>
        <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
          <Drawer variant="permanent" sx={{ display: { xs: "none", md: "block" }, width: WIDTH, flexShrink: 0 }}>{navigation}</Drawer>
          <Drawer open={open} onClose={() => setOpen(false)} sx={{ display: { md: "none" } }}>{navigation}</Drawer>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <AppBar position="sticky" color="inherit" elevation={1}>
              <Toolbar sx={{ gap: 1 }}>
                <IconButton onClick={() => setOpen(true)} aria-label="Open menu" sx={{ display: { md: "none" } }}><MenuIcon /></IconButton>
                <Button component={Link} to="/" size="small" sx={{ flexShrink: 0 }}>View site</Button>
                <Box sx={{ flex: 1 }} />
                <Button component={Link} to="/admin/account" size="small" sx={{ display: "block", minWidth: 0, textTransform: "none", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{admin.name} ({admin.role.name})</Button>
                <Button size="small" onClick={logOut} sx={{ flexShrink: 0 }}>Log out</Button>
              </Toolbar>
            </AppBar>
            <Box component="main" sx={{ p: { xs: 2, sm: 3 }, maxWidth: "75rem", mx: "auto" }}><Outlet /></Box>
          </Box>
        </Box>
        <Snackbar open={Boolean(toast)} autoHideDuration={5000} onClose={(_event, reason) => reason !== "clickaway" && setToast(null)}>
          {toast ? <Alert severity={toast.severity} variant="filled" onClose={() => setToast(null)}>{toast.message}</Alert> : undefined}
        </Snackbar>
      </NotifyContext.Provider>
    </ThemeProvider>
  );
}
