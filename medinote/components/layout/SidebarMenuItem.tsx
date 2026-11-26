"use client";

import Link from "next/link";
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
            minHeight: 48,
            borderRadius: 2,
            justifyContent: collapsed ? "center" : "flex-start",
            px: 2,
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 0,
              mr: collapsed ? 0 : 2,
              justifyContent: "center",
              color: active ? "primary.main" : "inherit",
            }}
          >
            {icon}
          </ListItemIcon>
          {!collapsed && <ListItemText primary={label} />}
        </ListItemButton>
      </Tooltip>
    </ListItem>
  );
}
