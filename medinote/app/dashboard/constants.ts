export const DASHBOARD_TEXT = {
  appName: "MediNote",
  menu: {
    dashboard: "Dashboard",
    patients: "Patients",
  },
  header: {
    toggleMenu: "Toggle menu",
    logout: "Logout",
  },
  pages: {
    dashboard: {
      title: "Dashboard",
      cards: ["Total patients", "Visits today", "Pending"],
    },
    patients: {
      title: "Patient list",
    },
  },
} as const;
