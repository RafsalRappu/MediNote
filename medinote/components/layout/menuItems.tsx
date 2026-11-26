import DashboardIcon from "@mui/icons-material/Dashboard";
import DescriptionIcon from "@mui/icons-material/Description";
import SettingsIcon from "@mui/icons-material/Settings";
import { DASHBOARD_TEXT } from "@/app/dashboard/constants";

export const MENU_ITEMS = [
  {
    label: DASHBOARD_TEXT.menu.dashboard,
    href: "/dashboard",
    icon: <DashboardIcon />,
  },
  {
    label: DASHBOARD_TEXT.menu.notes,
    href: "/dashboard/notes",
    icon: <DescriptionIcon />,
  },
  {
    label: DASHBOARD_TEXT.menu.settings,
    href: "/dashboard/settings",
    icon: <SettingsIcon />,
  },
];
