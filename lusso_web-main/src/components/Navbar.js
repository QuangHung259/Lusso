//components/Navbar
"use client";

import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  IconButton,
  Button,
  Stack,
  Menu,
  MenuItem,
  Avatar,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import LussoDrawerMenu from "./LussoDrawerMenu";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";

const navItems = [
  { text: "Shop", href: "/shop" },
  { text: "Collections", href: "/collections" },
];

export default function Navbar() {
  const [openDrawer, setOpenDrawer] = useState(false);
  const { user, logout } = useUser(); // ✅ chỉ cần dòng này
  const [anchorEl, setAnchorEl] = useState(null);
  const router = useRouter();

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    logout();
    handleMenuClose();
    router.push("/auth/login");
  };

  return (
    <>
      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: "white",
          color: "black",
          borderBottom: "1px solid #eee",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            minHeight: { xs: 64, md: 80 },
          }}
        >
          {/* Trái */}
          <Box sx={{ flex: 1 }}>
            <Button
              component={Link}
              href="/contact"
              sx={{
                display: { xs: "none", md: "flex" },
                color: "black",
                textTransform: "none",
                fontWeight: 400,
              }}
            >
              Contact us
            </Button>
          </Box>

          {/* Logo */}
          <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
            <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
              <Typography
                variant="h5"
                fontWeight={400}
                letterSpacing={{ xs: 8, md: 15 }}
                fontFamily="serif"
                sx={{ fontSize: { xs: "1.2rem", md: "1.5rem" } }}
              >
                LUSSO
              </Typography>
            </Link>
          </Box>

          {/* Phải */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            {/* Links desktop */}
            <Stack
              direction="row"
              spacing={2}
              sx={{ display: { xs: "none", md: "flex" }, mr: 2 }}
            >
              {navItems.map((item) => (
                <Button
                  key={item.text}
                  component={Link}
                  href={item.href}
                  sx={{
                    color: "black",
                    textTransform: "none",
                    fontWeight: 400,
                  }}
                >
                  {item.text}
                </Button>
              ))}
            </Stack>

            <IconButton color="inherit">
              <SearchIcon />
            </IconButton>

            {/* === Nếu đã đăng nhập === */}
            {user ? (
              <>
                <IconButton onClick={handleMenuOpen}>
                  <Avatar sx={{ width: 32, height: 32 }}>
                    {user.name?.charAt(0)?.toUpperCase() || "U"}
                  </Avatar>
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                >
                  <MenuItem onClick={handleMenuClose}>Tài khoản</MenuItem>
                  <MenuItem onClick={handleLogout}>Đăng xuất</MenuItem>
                </Menu>
              </>
            ) : (
              // === Nếu chưa đăng nhập ===
              <IconButton color="inherit" component={Link} href="/auth/login">
                <PersonOutlineIcon />
              </IconButton>
            )}

            <IconButton color="inherit" component={Link} href="/cart">
              <ShoppingBagOutlinedIcon />
            </IconButton>

            <IconButton
              color="inherit"
              onClick={() => setOpenDrawer(true)}
              sx={{ ml: 1 }}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <LussoDrawerMenu open={openDrawer} onClose={() => setOpenDrawer(false)} />
    </>
  );
}
