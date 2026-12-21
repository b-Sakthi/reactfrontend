import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import tandoraLogo from "../Assets/Images/tandora-logo.svg";
import "../Assets/Css/navbar.css";

const NAV_ITEMS = [
  { label: "Home", to: "/home" },
  { label: "About", to: "/about" },
  { label: "Types of Classes", to: "/classes" },
  { label: "Appointment", to: "/appointment" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

function Navbar({ minimalAuth = false }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  return (
    <AppBar position="sticky" className="site-header" component="header">
      <div className="tandora-container">
        <Toolbar disableGutters className="header-toolbar">
          <Link className="brand-logo" to={minimalAuth ? "/" : "/home"}>
            <img
              src={tandoraLogo}
              alt="TANDORA Symbol"
              width="36"
              height="36"
            />
            <span>TANDORA</span>
          </Link>

          {/* Desktop Navigation */}
          <Box
            component="nav"
            aria-label="Primary Navigation"
            sx={{ display: { xs: "none", lg: "flex" }, alignItems: "center" }}
          >
            <ul className="nav-links">
              {!minimalAuth &&
                NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === "/home"}
                      className={({ isActive }) =>
                        `nav-link-item${isActive ? " active" : ""}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              <li className="nav-auth">
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `nav-btn nav-btn-login${isActive ? " active" : ""}`
                  }
                >
                  Login
                </NavLink>
                <NavLink
                  to="/signup"
                  className={({ isActive }) =>
                    `nav-btn nav-btn-signup${isActive ? " active" : ""}`
                  }
                >
                  Sign Up
                </NavLink>
              </li>
            </ul>
          </Box>

          {/* Mobile Menu Button */}
          <Box sx={{ display: { xs: "flex", lg: "none" } }}>
            <IconButton
              className="mobile-menu-btn"
              aria-label="Toggle navigation"
              aria-expanded={drawerOpen}
              onClick={toggleDrawer(true)}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </div>

      {/* Mobile Navigation Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        PaperProps={{
          sx: { width: 280, p: 2 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 1.5,
          }}
        >
          <Link
            className="brand-logo"
            to={minimalAuth ? "/" : "/home"}
            onClick={toggleDrawer(false)}
            style={{ fontSize: "1.1rem" }}
          >
            <img
              src={tandoraLogo}
              alt="TANDORA Symbol"
              width="30"
              height="30"
            />
            <span>TANDORA</span>
          </Link>
          <IconButton
            aria-label="Close navigation menu"
            onClick={toggleDrawer(false)}
            sx={{ color: "#302a28" }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider sx={{ mb: 1.5 }} />
        <List disablePadding>
          {!minimalAuth &&
            NAV_ITEMS.map((item) => (
              <ListItem key={item.to} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={item.to}
                  end={item.to === "/home"}
                  onClick={toggleDrawer(false)}
                  sx={{
                    borderRadius: "10px",
                    mb: 0.5,
                    "&.active": {
                      backgroundColor: "rgba(177, 138, 67, 0.14)",
                      color: "#967334",
                      fontWeight: 700,
                    },
                  }}
                >
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: "0.9375rem",
                      fontWeight: 600,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
        </List>
        <Box
          sx={{
            display: "flex",
            gap: 1,
            mt: 2,
            pt: 2,
            borderTop: "1px solid rgba(48, 42, 40, 0.08)",
          }}
        >
          <NavLink
            to="/login"
            onClick={toggleDrawer(false)}
            className={({ isActive }) =>
              `nav-btn nav-btn-login${isActive ? " active" : ""}`
            }
            style={{ flex: 1 }}
          >
            Login
          </NavLink>
          <NavLink
            to="/signup"
            onClick={toggleDrawer(false)}
            className={({ isActive }) =>
              `nav-btn nav-btn-signup${isActive ? " active" : ""}`
            }
            style={{ flex: 1 }}
          >
            Sign Up
          </NavLink>
        </Box>
      </Drawer>
    </AppBar>
  );
}

export default Navbar;
