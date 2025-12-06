import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Divider,
} from "@mui/material";
import {
  Menu as MenuIcon,
  AccountCircle,
  Settings,
  Logout,
} from "@mui/icons-material";
import { observer } from "mobx-react-lite";
import { useStore } from "../../hooks/useStore";
import { useNavigate } from "react-router-dom";
import "./Navbar.scss";

const Navbar: React.FC = observer(() => {
  const { authStore, uiStore } = useStore();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    authStore.logout();
    navigate("/login");
    handleMenuClose();
  };

  const handleSidebarToggle = () => {
    uiStore.toggleSidebar();
  };

  return (
    <AppBar position="sticky" className="navbar">
      <Toolbar>
        <IconButton
          edge="start"
          color="inherit"
          aria-label="menu"
          onClick={handleSidebarToggle}
          className="menu-button"
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" component="div" className="navbar-title">
          LinkShare
        </Typography>

        <Box className="navbar-spacer" />

        <Box className="navbar-user-section">
          <Typography variant="body2" className="user-name">
            {authStore.user?.username || "User"}
          </Typography>
          <IconButton
            size="large"
            aria-label="account of current user"
            aria-controls="menu-appbar"
            aria-haspopup="true"
            onClick={handleMenuOpen}
            color="inherit"
          >
            <Avatar className="user-avatar">
              {authStore.user?.username?.charAt(0).toUpperCase() || "U"}
            </Avatar>
          </IconButton>
        </Box>

        <Menu
          id="menu-appbar"
          anchorEl={anchorEl}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          keepMounted
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          <MenuItem onClick={handleMenuClose}>
            <AccountCircle className="menu-icon" />
            Profile
          </MenuItem>
          <MenuItem onClick={handleMenuClose}>
            <Settings className="menu-icon" />
            Settings
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleLogout}>
            <Logout className="menu-icon" />
            Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
});

export default Navbar;
