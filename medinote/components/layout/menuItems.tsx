import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import { DASHBOARD_TEXT } from "@/app/dashboard/constants";

export const MENU_ITEMS = [
  {
    label: DASHBOARD_TEXT.menu.dashboard,
    href: "/dashboard",
    icon: <DashboardIcon />,
  },
  {
    label: DASHBOARD_TEXT.menu.patients,
    href: "/dashboard/patients",
    icon: <PeopleIcon />,
  },
];
