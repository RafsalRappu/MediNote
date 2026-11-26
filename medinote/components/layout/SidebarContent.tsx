"use client";

import { usePathname } from "next/navigation";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import SidebarMenuItem from "./SidebarMenuItem";
import { MENU_ITEMS } from "./menuItems";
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
      <Toolbar
        sx={{ justifyContent: collapsed ? "center" : "flex-start", px: 2 }}
      >
        <Typography
          variant="h6"
          noWrap
          sx={{ fontWeight: 700, color: "primary.main" }}
        >
          {collapsed ? "M" : DASHBOARD_TEXT.appName}
        </Typography>
      </Toolbar>

      <List sx={{ px: 1 }}>
        {MENU_ITEMS.map((item) => (
          <SidebarMenuItem
            key={item.href}
            {...item}
            active={isActive(item.href)}
            collapsed={collapsed}
            onClick={onItemClick}
          />
        ))}
      </List>
    </>
  );
}
