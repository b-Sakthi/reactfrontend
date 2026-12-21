import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#b18a43",
      dark: "#967334",
      light: "#c9a562",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#302a28",
      dark: "#1f1b1a",
      light: "#4a413e",
      contrastText: "#fff6ef",
    },
    background: {
      default: "#fff6ef",
      paper: "#f7ece2",
    },
    text: {
      primary: "#302a28",
      secondary: "rgba(48, 42, 40, 0.8)",
    },
    error: {
      main: "#a63a3a",
    },
    divider: "rgba(48, 42, 40, 0.08)",
  },
  typography: {
    fontFamily:
      '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontSize: "clamp(2rem, 4vw, 3.25rem)",
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: "-0.02em",
      color: "#302a28",
    },
    h2: {
      fontSize: "clamp(1.5rem, 2.5vw, 2.25rem)",
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: "-0.015em",
      color: "#302a28",
    },
    h3: {
      fontSize: "1.25rem",
      fontWeight: 700,
      lineHeight: 1.2,
      color: "#302a28",
    },
    h4: {
      fontWeight: 700,
      lineHeight: 1.2,
      color: "#302a28",
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.65,
      color: "rgba(48, 42, 40, 0.8)",
    },
    body2: {
      fontSize: "0.9375rem",
      lineHeight: 1.6,
      color: "rgba(48, 42, 40, 0.8)",
    },
    button: {
      fontFamily:
        '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      fontWeight: 600,
      fontSize: "0.9375rem",
      lineHeight: 1.25,
      textTransform: "none",
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#fff6ef",
          color: "#302a28",
          fontFamily:
            '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          overflowX: "clip",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "rgba(255, 246, 239, 0.94)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          color: "#302a28",
          borderBottom: "1px solid rgba(48, 42, 40, 0.08)",
          boxShadow: "none",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: "12px",
          padding: "15px 28px",
          fontSize: "0.9375rem",
          fontWeight: 600,
          lineHeight: 1.25,
          textTransform: "none",
          border: "1.5px solid transparent",
          transition:
            "background-color 0.25s cubic-bezier(0.22, 1, 0.36, 1), color 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
          "&:hover": {
            transform: "translateY(-2px)",
          },
          "&:active": {
            transform: "translateY(0)",
          },
        },
        containedPrimary: {
          backgroundColor: "#b18a43",
          color: "#ffffff",
          boxShadow: "0 4px 16px rgba(177, 138, 67, 0.28)",
          "&:hover": {
            backgroundColor: "#967334",
            color: "#ffffff",
            boxShadow:
              "0 0 22px rgba(177, 138, 67, 0.52), 0 8px 24px rgba(177, 138, 67, 0.38)",
          },
        },
        outlinedSecondary: {
          backgroundColor: "#fff6ef",
          color: "#302a28",
          border: "1.5px solid rgba(177, 138, 67, 0.65)",
          boxShadow:
            "0 0 14px rgba(177, 138, 67, 0.28), inset 0 0 8px rgba(201, 165, 98, 0.14)",
          "&:hover": {
            backgroundColor: "#b18a43",
            color: "#ffffff",
            border: "1.5px solid #c9a562",
            boxShadow:
              "0 0 24px rgba(177, 138, 67, 0.58), 0 6px 20px rgba(201, 165, 98, 0.36)",
          },
        },
        outlinedPrimary: {
          backgroundColor: "#fff6ef",
          color: "#302a28",
          border: "1.5px solid rgba(177, 138, 67, 0.65)",
          boxShadow:
            "0 0 14px rgba(177, 138, 67, 0.28), inset 0 0 8px rgba(201, 165, 98, 0.14)",
          "&:hover": {
            backgroundColor: "#b18a43",
            color: "#ffffff",
            border: "1.5px solid #c9a562",
            boxShadow:
              "0 0 24px rgba(177, 138, 67, 0.58), 0 6px 20px rgba(201, 165, 98, 0.36)",
          },
        },
        sizeSmall: {
          padding: "10px 18px",
          fontSize: "0.875rem",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#f7ece2",
          border: "1px solid rgba(48, 42, 40, 0.1)",
          borderRadius: "18px",
          boxShadow: "none",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          transition:
            "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.35s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 14px 36px rgba(48, 42, 40, 0.1)",
            borderColor: "rgba(177, 138, 67, 0.32)",
          },
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: "1.75rem",
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          gap: "0.75rem",
          "&:last-child": {
            paddingBottom: "1.75rem",
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#fff6ef",
          borderRadius: "8px",
          fontSize: "0.9375rem",
          color: "#302a28",
          transition:
            "border-color 0.25s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(48, 42, 40, 0.1)",
            borderWidth: "1.5px",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(177, 138, 67, 0.5)",
          },
          "&.Mui-focused": {
            backgroundColor: "#ffffff",
            boxShadow: "0 0 0 3px rgba(177, 138, 67, 0.16)",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#b18a43",
            borderWidth: "1.5px",
          },
          "&.Mui-error .MuiOutlinedInput-notchedOutline": {
            borderColor: "#a63a3a",
          },
        },
        input: {
          padding: "0.75rem 0.95rem",
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        select: {
          padding: "0.75rem 0.95rem",
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          backgroundColor: "#f7ece2",
          border: "1px solid rgba(48, 42, 40, 0.1)",
          borderRadius: "18px !important",
          boxShadow: "none",
          marginBottom: "1rem",
          "&::before": {
            display: "none",
          },
          "&:hover": {
            borderColor: "rgba(177, 138, 67, 0.35)",
            boxShadow: "0 10px 30px rgba(48, 42, 40, 0.06)",
          },
          "&.Mui-expanded": {
            backgroundColor: "#ffffff",
            borderColor: "#b18a43",
            boxShadow: "0 10px 30px rgba(48, 42, 40, 0.06)",
            margin: "0 0 1rem 0",
          },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          padding: "0.5rem 1.5rem",
          fontWeight: 700,
          fontSize: "1.0625rem",
          color: "#302a28",
        },
        content: {
          margin: "0.85rem 0",
        },
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: {
          padding: "0 1.5rem 1.35rem",
          color: "rgba(48, 42, 40, 0.8)",
        },
      },
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          border: "1px solid rgba(48, 42, 40, 0.1)",
          borderRadius: "18px",
          backgroundColor: "#ffffff",
          boxShadow: "0 10px 30px rgba(48, 42, 40, 0.06)",
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: "1rem 1.25rem",
          borderBottom: "1px solid rgba(48, 42, 40, 0.08)",
          fontSize: "0.9375rem",
          color: "#302a28",
        },
        head: {
          fontSize: "0.8125rem",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          color: "#302a28",
          backgroundColor: "#f7ece2",
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          transition: "background-color 0.25s ease",
          "&:last-child td": {
            borderBottom: "none",
          },
          "& tbody &:hover, &.MuiTableRow-hover:hover": {
            backgroundColor: "rgba(247, 236, 226, 0.45)",
          },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#f7ece2",
          color: "#302a28",
          borderLeft: "1px solid rgba(48, 42, 40, 0.1)",
        },
      },
    },
  },
});

export default theme;
