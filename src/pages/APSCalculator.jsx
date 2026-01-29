import React from "react";
import { ThemeProvider } from "@emotion/react";
import {
  Box,
  Typography,
  Stack,
  Card,
  CardContent,
  Fade,
  IconButton,
  useTheme
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  Calculate as CalculateIcon
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";
import APSCalculatorDetails from "../components/APSCalculatorDetails";
import { alpha } from "@mui/material/styles";
import { themeLight } from "../theme";

const APSCalculator = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();

  // Show back button only if coming from landing page
  const showBackButton = location.state?.from === "landing";

  return (
    <ThemeProvider theme={themeLight}>
      <Box
        sx={{
          minHeight: "100vh",
          background: { xs: "#fff", md: "#f8f9ff" },
          py: { xs: 0, md: 4 }
        }}
      >
        <Stack>
          <Fade in timeout={1000}>
            <Card
              sx={{
                borderRadius: { xs: 0, md: 4 },
                minHeight: { xs: "100vh", md: "auto" },
                boxShadow: { xs: "none", md: "0 20px 60px rgba(0,0,0,0.1)" },
                border: {
                  xs: "none",
                  md: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`
                }
              }}
            >
              <CardContent sx={{ p: { xs: 2, md: 4 } }}>
                {/* Header */}
                <Stack
                  direction="row"
                  justifyContent={showBackButton ? "space-between" : "flex-end"}
                  alignItems="center"
                  sx={{ mb: 4 }}
                >
                  {showBackButton && (
                    <IconButton
                      onClick={() => navigate("/")}
                      sx={{
                        color: "text.secondary",
                        "&:hover": { color: "primary.main" }
                      }}
                    >
                      <ArrowBackIcon />
                    </IconButton>
                  )}
                  <CalculateIcon sx={{ color: "primary.main", fontSize: 28 }} />
                </Stack>

                {/* Title Section */}
                <Stack alignItems="center" spacing={2} sx={{ mb: 4 }}>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 900,
                      color: "primary.main",
                      textAlign: "center"
                    }}
                  >
                    APS Calculator
                  </Typography>
                  <Typography
                    variant="h6"
                    color="text.secondary"
                    sx={{
                      textAlign: "center",
                      maxWidth: 600,
                      lineHeight: 1.6
                    }}
                  >
                    Calculate your Admission Point Score (APS) to see which
                    programs and universities you qualify for. Enter your
                    subject grades and get instant results.
                  </Typography>
                </Stack>

                {/* APS Calculator Component */}
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <APSCalculatorDetails />
                </Box>
              </CardContent>
            </Card>
          </Fade>
        </Stack>
      </Box>
    </ThemeProvider>
  );
};

export default APSCalculator;
