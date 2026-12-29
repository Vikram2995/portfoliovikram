import { useState } from "react";
import { Box, Divider, Drawer, IconButton, List, ListItemButton, ListItemText } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";

import { LOGO } from "../../assets";
import { navItems } from "../../config/navigation";
import { useActiveSection } from "../../hooks/useActiveSection";
import { drawerStyles, headerStyles } from "./Header.styles";

const sectionIds = navItems.map(({ id }) => id);

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const closeMenu = () => setMenuOpen(false);

  const linkProps = (id) => ({
    href: `#${id}`,
    className: `nav-link${active === id ? " active" : ""}`,
    "aria-current": active === id ? "true" : undefined,
    onClick: (event) => {
      closeMenu();
      // Sections are added over time; until one exists its link should not change the address.
      if (!document.getElementById(id)) event.preventDefault();
    },
  });

  return (
    <Box component="header" sx={headerStyles}>
      <div className="container page-width header-row">
        <a className="logo" href="#home" aria-label="Home">
          <img src={LOGO} alt="" />
        </a>

        <nav aria-label="Main">
          {navItems.map(({ label, id }) => <a key={id} {...linkProps(id)}>{label}</a>)}
        </nav>

        <IconButton className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen}>
          <MenuIcon />
        </IconButton>
      </div>

      <Drawer anchor="right" open={menuOpen} onClose={closeMenu} sx={drawerStyles}>
        <IconButton className="close-button" onClick={closeMenu} aria-label="Close menu"><CloseIcon /></IconButton>
        <List component="nav" aria-label="Mobile">
          {navItems.map(({ label, id }) => (
            <ListItemButton key={id} component="a" {...linkProps(id)}><ListItemText primary={label} /></ListItemButton>
          ))}
          <Divider />
          <ListItemButton component={Link} to="/admin/login"><ListItemText primary="Login" /></ListItemButton>
          <ListItemButton onClick={closeMenu}><ListItemText primary="Sign Up" /></ListItemButton>
        </List>
      </Drawer>
    </Box>
  );
}

export default Header;
