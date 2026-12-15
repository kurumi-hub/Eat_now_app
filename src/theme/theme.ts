"use client";

import { createTheme } from "@mui/material/styles";

const focusRing = "0 0 0 3px rgba(255, 184, 77, 0.34)";

export const appTheme = createTheme({
  cssVariables: {
    colorSchemeSelector: '[data-theme="%s"]',
  },
  defaultColorScheme: "light",
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: "#C63A14",
          dark: "#A82E0D",
          contrastText: "#FFFFFF",
        },
        secondary: {
          main: "#61534B",
          contrastText: "#FFFFFF",
        },
        background: {
          default: "#FFF8F4",
          paper: "#FFFFFF",
        },
        text: {
          primary: "#251D18",
          secondary: "#61534B",
        },
        divider: "#E6D8CF",
        success: { main: "#1B744D" },
        warning: { main: "#A36200" },
        error: { main: "#C42B2B" },
        info: { main: "#005F9D" },
      },
    },
    dark: {
      palette: {
        primary: {
          main: "#FF8A5B",
          dark: "#FF7043",
          contrastText: "#1D120C",
        },
        secondary: {
          main: "#CBBCB3",
          contrastText: "#1D120C",
        },
        background: {
          default: "#171310",
          paper: "#241E1A",
        },
        text: {
          primary: "#FFF8F4",
          secondary: "#CBBCB3",
        },
        divider: "#493C35",
        success: { main: "#58C996" },
        warning: { main: "#F5B942" },
        error: { main: "#FF8A80" },
        info: { main: "#7BC4F7" },
      },
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily:
      "var(--font-be-vietnam), 'Be Vietnam Pro', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    h1: {
      fontSize: "32px",
      lineHeight: "40px",
      fontWeight: 700,
      letterSpacing: 0,
    },
    h2: {
      fontSize: "24px",
      lineHeight: "32px",
      fontWeight: 700,
      letterSpacing: 0,
    },
    h3: {
      fontSize: "20px",
      lineHeight: "28px",
      fontWeight: 600,
      letterSpacing: 0,
    },
    body1: {
      fontSize: "16px",
      lineHeight: "24px",
      letterSpacing: 0,
    },
    body2: {
      fontSize: "14px",
      lineHeight: "22px",
      letterSpacing: 0,
    },
    button: {
      fontSize: "15px",
      lineHeight: "20px",
      fontWeight: 600,
      letterSpacing: 0,
      textTransform: "none",
    },
    caption: {
      fontSize: "12px",
      lineHeight: "16px",
      letterSpacing: 0,
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          minHeight: 44,
          borderRadius: 12,
          paddingInline: 18,
          "&:focus-visible": {
            boxShadow: focusRing,
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        fullWidth: true,
        size: "small",
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          minHeight: 44,
          borderRadius: 12,
          backgroundColor: "var(--eatnow-input-bg)",
          color: "var(--eatnow-text-primary)",
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--eatnow-primary)",
          },
          "&.Mui-focused": {
            boxShadow: focusRing,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--eatnow-primary)",
            borderWidth: 1,
          },
        },
        input: {
          color: "var(--eatnow-text-primary)",
          "&::placeholder": {
            color: "var(--eatnow-text-secondary)",
            opacity: 0.85,
          },
        },
        notchedOutline: {
          borderColor: "var(--eatnow-border-strong)",
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: "var(--eatnow-text-secondary)",
          fontSize: 13,
          lineHeight: "18px",
          fontWeight: 600,
          "&.Mui-focused": {
            color: "var(--eatnow-primary)",
          },
        },
      },
    },
    MuiInputAdornment: {
      styleOverrides: {
        root: {
          color: "var(--eatnow-text-secondary)",
          "& .MuiSvgIcon-root": {
            color: "var(--eatnow-text-secondary)",
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          minWidth: 44,
          minHeight: 44,
          color: "var(--eatnow-border-strong)",
          "&.Mui-checked": {
            color: "var(--eatnow-primary)",
          },
          "&:focus-visible": {
            borderRadius: 8,
            boxShadow: focusRing,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: "1px solid var(--eatnow-border)",
          boxShadow: "var(--eatnow-shadow-1)",
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          alignItems: "center",
        },
      },
    },
    MuiSnackbar: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 24,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          minWidth: 44,
          minHeight: 44,
          "&:focus-visible": {
            boxShadow: focusRing,
          },
        },
      },
    },
  },
});

export function createAppTheme() {
  return appTheme;
}

export default appTheme;
