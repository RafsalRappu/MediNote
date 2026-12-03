export const DASHBOARD_TEXT = {
  appName: "MediNote",
  clinicName: "MediNote Clinic",
  clinicSubtitle: "Main branch",
  menu: {
    dashboard: "Dashboard",
    clinicGroup: "Clinic",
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
