"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#0D1117", // Obsidian Graphite Slate base
      paper: "#161B22",   // Tactile Anodized Slate surface
    },
    primary: {
      main: "#D29922",    // Burnished Amber Gold signature accent
      contrastText: "#0D1117",
    },
    secondary: {
      main: "#3FB950",    // Telemetry Status Emerald
      contrastText: "#0D1117",
    },
    text: {
      primary: "#F0F3F6", // Porcelain Oyster White
      secondary: "#8B949E", // Precision Meter Technical Gray
    },
    divider: "rgba(240, 243, 246, 0.08)",
  },
  typography: {
    fontFamily: [
      "var(--font-jakarta)",
      "-apple-system",
      "BlinkMacSystemFont",
      "sans-serif",
    ].join(","),
    h1: {
      fontFamily: "var(--font-syne), sans-serif",
      fontWeight: 700,
      letterSpacing: "-0.03em",
    },
    h2: {
      fontFamily: "var(--font-syne), sans-serif",
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h3: {
      fontFamily: "var(--font-syne), sans-serif",
      fontWeight: 600,
      letterSpacing: "-0.02em",
    },
    h4: {
      fontFamily: "var(--font-syne), sans-serif",
      fontWeight: 600,
    },
    h5: {
      fontFamily: "var(--font-syne), sans-serif",
      fontWeight: 600,
    },
    h6: {
      fontFamily: "var(--font-syne), sans-serif",
      fontWeight: 600,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
      fontFamily: [
        "var(--font-jetbrains-mono)",
        "monospace",
      ].join(","),
    },
  },
  shape: {
    borderRadius: 14,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "rgba(22, 27, 34, 0.88)",
          backgroundImage: "none",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(240, 243, 246, 0.08)",
          boxShadow: "0 12px 28px -6px rgba(0, 0, 0, 0.65)",
          transition: "all 0.28s cubic-bezier(0.16, 1, 0.3, 1)",
          "&:hover": {
            borderColor: "rgba(210, 153, 34, 0.45)",
            boxShadow:
              "0 18px 36px -8px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(210, 153, 34, 0.25)",
            transform: "translateY(-2px)",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: "var(--font-jetbrains-mono), monospace",
          fontWeight: 500,
          borderRadius: 6,
          border: "1px solid rgba(240, 243, 246, 0.12)",
          backgroundColor: "rgba(13, 17, 23, 0.65)",
          color: "#F0F3F6",
          transition: "all 0.2s ease",
          "&:hover": {
            backgroundColor: "rgba(210, 153, 34, 0.15)",
            borderColor: "rgba(210, 153, 34, 0.6)",
            color: "#F0F3F6",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: "8px 20px",
          fontWeight: 600,
          fontFamily: "var(--font-jetbrains-mono), monospace",
        },
        contained: {
          boxShadow: "0 4px 15px rgba(210, 153, 34, 0.22)",
          "&:hover": {
            boxShadow: "0 6px 20px rgba(210, 153, 34, 0.38)",
          },
        },
      },
    },
  },
});
