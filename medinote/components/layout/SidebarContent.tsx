"use client";

import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Typography from "@mui/material/Typography";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import ApartmentIcon from "@mui/icons-material/Apartment";
import SidebarMenuItem from "./SidebarMenuItem";
import { MENU_GROUPS } from "./menuItems";
import { DASHBOARD_TEXT } from "@/app/dashboard/constants";

interface SidebarContentProps {
  collapsed: boolean;
  onItemClick?: () => void;
}

export default function SidebarContent({
  collapsed,
  onItemClick,
}: SidebarContentProps) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === href : pathname.startsWith(href);

  return (
    <>
      <Box
        sx={{
          height: 64,
          display: "flex",
          alignItems: "center",
          gap: 1.25,
          px: collapsed ? 0 : 2.5,
          justifyContent: collapsed ? "center" : "flex-start",
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 2.5,
            bgcolor: "primary.main",
            color: "primary.contrastText",
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
          }}
        >
          <LocalHospitalIcon fontSize="small" />
        </Box>
        {!collapsed && (
          <Typography noWrap sx={{ fontSize: 18, fontWeight: 700 }}>
            {DASHBOARD_TEXT.appName}
          </Typography>
        )}
      </Box>

      {!collapsed && (
        <Box
          sx={{
            mx: 2,
            mb: 1,
            p: 1.25,
            display: "flex",
            alignItems: "center",
            gap: 1.25,
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2.5,
          }}
        >
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: 2,
              bgcolor: "action.hover",
              color: "text.secondary",
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
          >
            <ApartmentIcon fontSize="small" />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography noWrap sx={{ fontSize: 13, fontWeight: 600 }}>
              {DASHBOARD_TEXT.clinicName}
            </Typography>
            <Typography noWrap sx={{ fontSize: 12, color: "text.secondary" }}>
              {DASHBOARD_TEXT.clinicSubtitle}
            </Typography>
          </Box>
        </Box>
      )}

      {MENU_GROUPS.map((group, index) => (
        <Box key={index}>
          {group.title &&
            (collapsed ? (
              <Divider sx={{ mx: 2, my: 1.5 }} />
            ) : (
              <Typography
                sx={{
                  px: 3,
                  mt: 2,
                  mb: 0.5,
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 0.6,
                  textTransform: "uppercase",
                  color: "text.secondary",
                }}
              >
                {group.title}
              </Typography>
            ))}

          <List sx={{ px: 1.5 }}>
            {group.items.map((item) => (
              <SidebarMenuItem
                key={item.href}
                {...item}
                active={isActive(item.href)}
                collapsed={collapsed}
                onClick={onItemClick}
              />
            ))}
          </List>
        </Box>
      ))}
    </>
  );
}
