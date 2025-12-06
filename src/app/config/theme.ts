import { createTheme } from "@mui/material/styles";

// Keep this in sync with SCSS variables where reasonable
const primaryMain = "#1976d2"; // $primary-color
const primaryDark = "#115293"; // $primary-dark
const secondaryMain = "#dc004e"; // $secondary-color
const secondaryDark = "#9a0036"; // $secondary-dark

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: primaryMain,
      dark: primaryDark,
      contrastText: "#ffffff",
    },
    secondary: {
      main: secondaryMain,
      dark: secondaryDark,
      contrastText: "#ffffff",
    },
    background: {
      default: "#f5f5f5",
      paper: "#ffffff",
    },
    text: {
      primary: "#212121",
      secondary: "#757575",
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily:
      'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 500 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
        },
      },
    },
  },
});


