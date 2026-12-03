"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#3F51E0",
      light: "#6B7AEE",
      dark: "#2C3AB5",
      contrastText: "#FFFFFF",
    },
    secondary: { main: "#0F766E" },
    background: { default: "#F6F7FB", paper: "#FFFFFF" },
    text: { primary: "#1E2235", secondary: "#6B7285" },
    divider: "#E7E9F1",
    success: { main: "#16A34A" },
    warning: { main: "#F59E0B" },
    error: { main: "#DC2626" },
    info: { main: "#0284C7" },
  },
  typography: {
    fontFamily: "Arial, Helvetica, sans-serif",
    h5: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          boxShadow: "none",
          "&:hover": { boxShadow: "none" },
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { borderRadius: 12, backgroundImage: "none" } },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontSize: 12,
          fontWeight: 600,
          color: "#6B7285",
          textTransform: "uppercase",
          letterSpacing: 0.4,
          backgroundColor: "#F6F7FB",
          borderBottom: "1px solid #E7E9F1",
        },
        root: { borderBottom: "1px solid #EEF0F6" },
      },
    },
  },
});

export default theme;
