import { createTheme, alpha } from "@mui/material";

const gradientPrimary = "linear-gradient(135deg, #163683 30%, #1ccaff 100%)";
const gradientSecondary =
  "linear-gradient(135deg, #7a5e20 0%, #bc9337 40%, #ffd88a 100%)";
const gradientInfo = "linear-gradient(135deg, #1e88e5 30%, #42a5f5 100%)";
const gradientError = "linear-gradient(135deg, #d32f2f 30%, #f44336 100%)";
const gradientWarning = "linear-gradient(135deg, #ffa000 30%, #ffb300 100%)";

export const themeDark = createTheme({
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          transition: "all 0.3s ease",
          "&:hover": {
            boxShadow: `0 0 0 2px ${alpha("#1ccaff", 0.1)}`
          },
          "&.Mui-focused": {
            boxShadow: `0 0 0 2px ${alpha("#1ccaff", 0.2)}`,
            "& .MuiOutlinedInput-notchedOutline": {
              borderRadius: 12,
              borderImage:
                "linear-gradient(135deg, #163683 30%, #1ccaff 100%) 1"
            }
          }
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          height: 49,
          borderRadius: 10
        }
      }
    }
  },
  palette: {
    mode: "dark",
    primary: {
      main: "#1ccaff"
    },
    secondary: {
      main: "#0FFFB3"
    },
    error: {
      light: "#e57373",
      main: "#f44336",
      dark: "#d32f2f",
      contrastText: "#333"
    },
    background: {
      // paper: "#444444da",
      paper: "#191919ff",
      default: "#202020ff"
    }
  },
  typography: {
    fontSize: 12,
    fontFamily: "Lucida Sans Unicode"
  }
});

export const themeLight = createTheme({
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          transition: "all 0.3s ease",
          "& .MuiOutlinedInput-notchedOutline": {
            borderWidth: 1,
            borderColor: "#163683"
          },
          "&:hover": {
            boxShadow: `0 0 0 2px ${alpha("#163683", 0.1)}`
          },
          "&.Mui-focused": {
            boxShadow: `0 0 0 2px ${alpha("#163683", 0.2)}`
          }
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          height: 49,
          borderRadius: 10
        }
      }
    }
  },
  palette: {
    mode: "light",
    primary: {
      light: "#1f2f79",
      main: "#163683",
      info: "#333",
      contrastText: "#ffffff"
    },
    secondary: {
      main: "#bc9337",
      contrastText: "#ffffff"
    }
  },
  typography: {
    fontSize: 11,
    fontFamily: "Lucida Sans Unicode"
  }
});

export {
  gradientPrimary,
  gradientSecondary,
  gradientInfo,
  gradientError,
  gradientWarning
};
