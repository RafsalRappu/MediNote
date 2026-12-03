"use client";

import { usePathname, useRouter } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import AppIconButton from "@/components/UI/AppIconButton";
import { DASHBOARD_TEXT } from "@/app/dashboard/constants";
import { useLogout, useMe } from "@/lib/hooks/useAuth";
import { MENU_ITEMS } from "./menuItems";

interface HeaderProps {
  sidebarWidth: number;
  onMobileToggle: () => void;
}

export default function Header({ sidebarWidth, onMobileToggle }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const logoutMutation = useLogout();
  const { data: me } = useMe();

  const current = MENU_ITEMS.find((item) =>
    item.href === "/dashboard"
      ? pathname === item.href
      : pathname.startsWith(item.href),
  );
  const title = current?.label ?? DASHBOARD_TEXT.appName;

  const email = me?.email ?? "";
  const initial = email ? email[0].toUpperCase() : "?";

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
      elevation={0}
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        borderBottom: "1px solid",
        borderColor: "divider",
        width: { xs: "100%", md: `calc(100% - ${sidebarWidth}px)` },
        ml: { md: `${sidebarWidth}px` },
        transition: "width 0.25s, margin 0.25s",
      }}
    >
      <Toolbar>
        <AppIconButton
          edge="start"
          aria-label={DASHBOARD_TEXT.header.toggleMenu}
          onClick={onMobileToggle}
          sx={{ mr: 1, display: { md: "none" } }}
        >
          <MenuIcon />
        </AppIconButton>

        <Typography variant="h6" noWrap sx={{ fontWeight: 600 }}>
          {title}
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mr: 1 }}>
          <Avatar
            sx={{
              width: 36,
              height: 36,
              bgcolor: "primary.main",
              fontSize: 15,
            }}
          >
            {initial}
          </Avatar>
          <Box
            sx={{
              display: { xs: "none", sm: "block" },
              lineHeight: 1.2,
              maxWidth: 200,
            }}
          >
            <Typography noWrap sx={{ fontSize: 13, fontWeight: 600 }}>
              {email}
            </Typography>
            <Typography
              sx={{
                fontSize: 12,
                color: "text.secondary",
                textTransform: "capitalize",
              }}
            >
              {me?.role}
            </Typography>
          </Box>
        </Box>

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
