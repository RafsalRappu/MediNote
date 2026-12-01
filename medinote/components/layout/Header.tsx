"use client";

import { useRouter } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import AppIconButton from "@/components/UI/AppIconButton";
import { DASHBOARD_TEXT } from "@/app/dashboard/constants";
import { useLogout } from "@/lib/hooks/useAuth";

interface HeaderProps {
  sidebarWidth: number;
  onMobileToggle: () => void;
  onCollapseToggle: () => void;
}

export default function Header({
  sidebarWidth,
  onMobileToggle,
  onCollapseToggle,
}: HeaderProps) {
  const router = useRouter();

  const logoutMutation = useLogout();

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSettled: () => {
        router.push("/login");
        router.refresh();
      },
    });
  };

  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        width: { xs: "100%", md: `calc(100% - ${sidebarWidth}px)` },
        ml: { md: `${sidebarWidth}px` },
        transition: "width 0.25s, margin 0.25s",
      }}
    >
      <Toolbar>
        {/* Mobile: opens the drawer */}
        <AppIconButton
          edge="start"
          aria-label={DASHBOARD_TEXT.header.toggleMenu}
          onClick={onMobileToggle}
          sx={{ mr: 1, display: { md: "none" } }}
        >
          <MenuIcon />
        </AppIconButton>

        {/* Desktop: collapses / expands the sidebar */}
        <AppIconButton
          edge="start"
          aria-label={DASHBOARD_TEXT.header.toggleMenu}
          onClick={onCollapseToggle}
          sx={{ mr: 1, display: { xs: "none", md: "inline-flex" } }}
        >
          <MenuIcon />
        </AppIconButton>

        <Typography variant="h6" noWrap sx={{ fontWeight: 600 }}>
          {DASHBOARD_TEXT.appName}
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <AppIconButton
          tooltip={DASHBOARD_TEXT.header.logout}
          onClick={handleLogout}
        >
          <LogoutIcon />
        </AppIconButton>
      </Toolbar>
    </AppBar>
  );
}
