import type { ReactNode } from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import { DASHBOARD_TEXT } from "@/app/dashboard/constants";

export interface MenuItem {
  label: string;
  href: string;
  icon: ReactNode;
}

export interface MenuGroup {
  title: string;
  items: MenuItem[];
}

export const MENU_GROUPS: MenuGroup[] = [
  {
    title: "",
    items: [
      {
        label: DASHBOARD_TEXT.menu.dashboard,
        href: "/dashboard",
        icon: <DashboardIcon />,
      },
    ],
  },
  {
    title: DASHBOARD_TEXT.menu.clinicGroup,
    items: [
      {
        label: DASHBOARD_TEXT.menu.patients,
        href: "/dashboard/patients",
        icon: <PeopleIcon />,
      },
    ],
  },
];

export const MENU_ITEMS: MenuItem[] = MENU_GROUPS.flatMap(
  (group) => group.items,
);
