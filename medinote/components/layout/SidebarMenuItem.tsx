"use client";

import Link from "next/link";
import { alpha } from "@mui/material/styles";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Tooltip from "@mui/material/Tooltip";

interface SidebarMenuItemProps {
  label: string;
  href: string;
  icon: React.ReactNode;
  active: boolean;
  collapsed: boolean;
  onClick?: () => void;
}

export default function SidebarMenuItem({
  label,
  href,
  icon,
  active,
  collapsed,
  onClick,
}: SidebarMenuItemProps) {
  return (
    <ListItem disablePadding sx={{ display: "block", mb: 0.5 }}>
      <Tooltip title={collapsed ? label : ""} placement="right">
        <ListItemButton
          component={Link}
          href={href}
          selected={active}
          onClick={onClick}
          sx={{
            minHeight: 44,
            borderRadius: 2.5,
            justifyContent: collapsed ? "center" : "flex-start",
            px: 2,
            "&.Mui-selected": {
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.1),
              color: "primary.main",
              "&:hover": {
                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.14),
              },
            },
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 0,
              mr: collapsed ? 0 : 1.5,
              justifyContent: "center",
              color: active ? "primary.main" : "text.secondary",
            }}
          >
            {icon}
          </ListItemIcon>
          {!collapsed && (
            <ListItemText
              primary={label}
              slotProps={{ primary: { sx: { fontSize: 14, fontWeight: 500 } } }}
            />
          )}
        </ListItemButton>
      </Tooltip>
    </ListItem>
  );
}
