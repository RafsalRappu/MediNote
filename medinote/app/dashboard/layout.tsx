"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Header from "@/components/layout/Header";
import Sidebar, {
  DRAWER_WIDTH,
  COLLAPSED_WIDTH,
} from "@/components/layout/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarWidth = collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH;

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Header
        sidebarWidth={sidebarWidth}
        onMobileToggle={() => setMobileOpen((open) => !open)}
        onCollapseToggle={() => setCollapsed((c) => !c)}
      />
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <Box
        component="main"
        sx={{ flexGrow: 1, minWidth: 0, p: { xs: 2, md: 3 } }}
      >
        <Toolbar /> {/* spacer so content starts below the fixed header */}
        {children}
      </Box>
    </Box>
  );
}
