"use client";

import { createTheme } from "@mui/material/styles";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#0A0B0D",
      paper: "#101215",
    },
    primary: {
      main: "#4C8DFF",
      contrastText: "#0A0B0D",
    },
    secondary: {
      main: "#34B27B",
      contrastText: "#0A0B0D",
    },
    text: {
      primary: "#F2F4F7",
      secondary: "#8E95A0",
    },
    divider: "#22262C",
  },
  typography: {
    fontFamily: "var(--font-geist), -apple-system, BlinkMacSystemFont, sans-serif",
    h1: {
      fontFamily: "var(--font-geist), sans-serif",
      fontWeight: 500,
      letterSpacing: "-0.03em",
    },
    h2: {
      fontFamily: "var(--font-geist), sans-serif",
      fontWeight: 500,
      letterSpacing: "-0.02em",
    },
    h3: {
      fontFamily: "var(--font-geist), sans-serif",
      fontWeight: 500,
      letterSpacing: "0",
    },
    h4: {
      fontFamily: "var(--font-geist), sans-serif",
      fontWeight: 500,
    },
    h5: {
      fontFamily: "var(--font-geist), sans-serif",
      fontWeight: 500,
    },
    h6: {
      fontFamily: "var(--font-geist), sans-serif",
      fontWeight: 500,
    },
    overline: {
      fontFamily: "var(--font-geist-mono), monospace",
      fontWeight: 400,
      fontSize: "0.75rem",
      letterSpacing: "0.01em",
      textTransform: "none",
      lineHeight: 1.4,
    },
    button: {
      textTransform: "none",
      fontWeight: 500,
      fontFamily: "var(--font-geist-mono), monospace",
    },
  },
  shape: {
    borderRadius: 0,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#101215",
          backgroundImage: "none",
          border: "1px solid #22262C",
          borderRadius: 0,
          boxShadow: "none",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: "var(--font-geist-mono), monospace",
          fontWeight: 400,
          borderRadius: 0,
          border: "1px solid #22262C",
          backgroundColor: "#101215",
          color: "#C8CDD5",
          height: "auto",
          minHeight: 28,
          maxWidth: "100%",
          transition: `border-color 150ms ${EASE}, color 150ms ${EASE}`,
        },
        label: {
          whiteSpace: "normal",
          overflowWrap: "anywhere",
          paddingTop: 4,
          paddingBottom: 4,
          paddingLeft: 10,
          paddingRight: 10,
          fontSize: "0.75rem",
          lineHeight: 1.35,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          padding: "8px 20px",
          fontWeight: 500,
          fontFamily: "var(--font-geist-mono), monospace",
          boxShadow: "none",
          transition: `background-color 150ms ${EASE}, border-color 150ms ${EASE}, color 150ms ${EASE}`,
        },
        contained: {
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          textTransform: "none",
          fontFamily: "var(--font-geist-mono), monospace",
        },
      },
    },
  },
});
