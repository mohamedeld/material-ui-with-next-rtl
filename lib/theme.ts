"use client";
import { createTheme } from "@mui/material/styles";
import { arSA, enUS } from "@mui/material/locale";

export const getTheme = (direction: "ltr" | "rtl") => {
  return createTheme(
    {
      direction,
      palette: {
        primary: {
          main: "#1976d2",
          light: "#42a5f5",
          dark: "#1565c0",
        },
        secondary: {
          main: "#dc004e",
          light: "#ff5983",
          dark: "#9a0036",
        },
        background: {
          default: "#f5f5f5",
          paper: "#ffffff",
        },
      },
      typography: {
        fontFamily: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ].join(","),
        h1: {
          fontWeight: 700,
          fontSize: "3.5rem",
        },
        h2: {
          fontWeight: 600,
          fontSize: "2.5rem",
        },
        h3: {
          fontWeight: 600,
          fontSize: "2rem",
        },
      },
      components: {
        MuiButton: {
          styleOverrides: {
            root: {
              borderRadius: 8,
              textTransform: "none",
              fontWeight: 600,
            },
          },
        },
        MuiAppBar: {
          styleOverrides: {
            root: {
              backgroundColor: "white",
              color: "black",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            },
          },
        },
      },
    },
    direction === "rtl" ? arSA : enUS
  );
};
