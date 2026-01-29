import {
  Button,
  Divider,
  Grid,
  Stack,
  Typography,
  useTheme,
  Box,
  Container,
  Card,
  CardContent,
  Fade,
  IconButton
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  School as SchoolIcon,
  Work as WorkIcon,
  CheckCircle as CheckCircleIcon
} from "@mui/icons-material";
import React, { useState } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import blueLogo from "../../images/blueLogo-transparentBg.png";
import whiteLogo from "../../images/whiteLogo-bgwhite.png";
import { gradientPrimary } from "../../theme";
import { alpha, keyframes } from "@mui/material/styles";

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const RegisterUser = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const [userType, setUserType] = useState("student");

  const handleTypeChange = (type) => {
    setUserType(type);
    if (type === "student") {
      navigate("/register/student");
    } else {
      navigate("/register/employer");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <Container sx={{ px: 0 }}>
        <Fade in timeout={1000}>
          <Card
            sx={{
              width: { xs: "100%", md: 700 },
              mx: "auto",
              p: { xs: 0, md: 4 },
              borderRadius: { xs: 0, md: 4 },
              minHeight: { xs: "100vh", md: "auto" },
              display: { xs: "flex", md: "block" },
              flexDirection: { xs: "column", md: "row" },
              justifyContent: { xs: "center", md: "initial" },
              boxShadow: { xs: "none", md: "0 20px 60px rgba(0,0,0,0.1)" },
              border: {
                xs: "none",
                md: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`
              }
            }}
          >
            <CardContent sx={{ p: 0 }}>
              <Stack
                direction="row"
                justifyContent="flex-start"
                alignItems="center"
                sx={{ mb: 3 }}
              >
                <IconButton
                  onClick={() => navigate("/")}
                  sx={{
                    color: "text.secondary",
                    "&:hover": { color: "primary.main" }
                  }}
                >
                  <ArrowBackIcon />
                </IconButton>
              </Stack>
              <Stack alignItems="center" spacing={2} sx={{ mb: 4 }}>
                <Box
                  component="img"
                  src={theme.palette.mode === "dark" ? whiteLogo : blueLogo}
                  alt="FASSET Logo"
                  sx={{
                    height: 80,
                    width: 80,
                    animation: `${float} 3s ease-in-out infinite`
                  }}
                />
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 900,
                    background: gradientPrimary,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    textAlign: "center"
                  }}
                >
                  Join FASSET
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ textAlign: "center", maxWidth: 400 }}
                >
                  Create your account and unlock access to career opportunities
                </Typography>
              </Stack>

              {/* User Type Selector */}
              <Box sx={{ mb: 4 }}>
                <Typography
                  variant="h6"
                  sx={{
                    mb: 2,
                    fontWeight: 700,
                    color: "primary.main",
                    textAlign: "center"
                  }}
                >
                  I am registering as a:
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6} md={6}>
                    <Card
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        cursor: "pointer",
                        height: 120,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: `2px solid ${
                          userType === "student"
                            ? theme.palette.primary.main
                            : "transparent"
                        }`,
                        background:
                          userType === "student"
                            ? alpha(theme.palette.primary.main, 0.05)
                            : "transparent",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                          transform: "translateY(-1px)"
                        }
                      }}
                      onClick={() => handleTypeChange("student")}
                    >
                      <Stack
                        alignItems="center"
                        spacing={0.5}
                        sx={{ position: "relative", width: "100%" }}
                      >
                        <SchoolIcon
                          sx={{
                            fontSize: 32,
                            color:
                              userType === "student"
                                ? "primary.main"
                                : "text.secondary"
                          }}
                        />
                        <Typography
                          variant="subtitle1"
                          sx={{
                            fontWeight: 600,
                            color:
                              userType === "student"
                                ? "primary.main"
                                : "text.primary",
                            textAlign: "center"
                          }}
                        >
                          Student/Learner
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            color: "text.secondary",
                            textAlign: "center",
                            fontSize: "0.7rem"
                          }}
                        >
                          Start your career journey
                        </Typography>
                        {userType === "student" && (
                          <CheckCircleIcon
                            sx={{
                              color: "primary.main",
                              fontSize: 20,
                              position: "absolute",
                              top: -8,
                              right: -8
                            }}
                          />
                        )}
                      </Stack>
                    </Card>
                  </Grid>
                  <Grid item xs={6} md={6}>
                    <Card
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        cursor: "pointer",
                        height: 120,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: `2px solid ${
                          userType === "employer"
                            ? theme.palette.primary.main
                            : "transparent"
                        }`,
                        background:
                          userType === "employer"
                            ? alpha(theme.palette.primary.main, 0.05)
                            : "transparent",
                        transition: "all 0.3s ease",
                        "&:hover": {
                          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                          transform: "translateY(-1px)"
                        }
                      }}
                      onClick={() => handleTypeChange("employer")}
                    >
                      <Stack
                        alignItems="center"
                        spacing={0.5}
                        sx={{ position: "relative", width: "100%" }}
                      >
                        <WorkIcon
                          sx={{
                            fontSize: 32,
                            color:
                              userType === "employer"
                                ? "primary.main"
                                : "text.secondary"
                          }}
                        />
                        <Typography
                          variant="subtitle1"
                          sx={{
                            fontWeight: 600,
                            color:
                              userType === "employer"
                                ? "primary.main"
                                : "text.primary",
                            textAlign: "center"
                          }}
                        >
                          Employer
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            color: "text.secondary",
                            textAlign: "center",
                            fontSize: "0.7rem"
                          }}
                        >
                          Recruit skilled learners
                        </Typography>
                        {userType === "employer" && (
                          <CheckCircleIcon
                            sx={{
                              color: "primary.main",
                              fontSize: 20,
                              position: "absolute",
                              top: -8,
                              right: -8
                            }}
                          />
                        )}
                      </Stack>
                    </Card>
                  </Grid>
                </Grid>
              </Box>

              {/* Form Content via Outlet */}
              <Box>
                <Outlet context={{ userType }} />
              </Box>

              <Divider sx={{ my: 3 }}>
                <Typography variant="body2" color="text.secondary">
                  or
                </Typography>
              </Divider>
              <Button
                variant="text"
                onClick={() => navigate("/login")}
                sx={{
                  width: "100%",
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: 600,
                  color: "primary.main",
                  "&:hover": {
                    background: alpha(theme.palette.primary.main, 0.04)
                  }
                }}
              >
                Already have an account? Sign in
              </Button>
            </CardContent>
          </Card>
        </Fade>
      </Container>
    </Box>
  );
};

export default RegisterUser;
