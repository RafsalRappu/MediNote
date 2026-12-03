"use client";

import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import SidebarContent from "./SidebarContent";
import { DASHBOARD_TEXT } from "@/app/dashboard/constants";

export const DRAWER_WIDTH = 260;
export const COLLAPSED_WIDTH = 76;

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onMobileClose: () => void;
  onCollapseToggle: () => void;
}

export default function Sidebar({
  collapsed,
  mobileOpen,
  onMobileClose,
  onCollapseToggle,
}: SidebarProps) {
  const width = collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH;

  return (
    <>
      {/* Mobile / tablet: slide-in drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            boxSizing: "border-box",
          },
        }}
      >
        <SidebarContent collapsed={false} onItemClick={onMobileClose} />
      </Drawer>

      {/* Desktop: collapsible sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          width,
          flexShrink: 0,
          transition: "width 0.25s",
          "& .MuiDrawer-paper": {
            width,
            boxSizing: "border-box",
            overflowX: "hidden",
            transition: "width 0.25s",
            borderRight: "1px solid",
            borderColor: "divider",
          },
        }}
      >
        <SidebarContent collapsed={collapsed} />
      </Drawer>

      {/* Collapse button on the sidebar edge (desktop only) */}
      <IconButton
        size="small"
        aria-label={DASHBOARD_TEXT.header.toggleMenu}
        onClick={onCollapseToggle}
        sx={{
          display: { xs: "none", md: "inline-flex" },
          position: "fixed",
          top: 22,
          left: width - 14,
          width: 28,
          height: 28,
          zIndex: (theme) => theme.zIndex.drawer + 2,
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          transition: "left 0.25s",
          "&:hover": { bgcolor: "background.paper" },
        }}
      >
        <ChevronLeftIcon
          fontSize="small"
          sx={{
            transform: collapsed ? "rotate(180deg)" : "none",
            transition: "transform 0.25s",
          }}
        />
      </IconButton>
    </>
  );
}
