import {
  Alert,
  Backdrop,
  Button,
  CircularProgress,
  Divider,
  InputLabel,
  Link,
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
  Login as LoginIcon,
  ArrowBack as ArrowBackIcon,
  Security as SecurityIcon
} from "@mui/icons-material";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import React, { useEffect, useState } from "react";
import TextFieldWrapper from "../../components/form-components/TextFieldWrapper";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import blueLogo from "../../images/blueLogo-transparentBg.png";
import whiteLogo from "../../images/whiteLogo-bgwhite.png";
import FASSET_POLICY from "../../images/FASSET POPIA POLICY.pdf";
import { Capacitor } from "@capacitor/core";
import { Preferences } from "@capacitor/preferences";
import { gradientPrimary } from "../../theme";
import { alpha, keyframes } from "@mui/material/styles";

// Animation keyframes
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const LoginUser = ({ currentTheme }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [openBackDrop, setOpenBackDrop] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const theme = useTheme();

  const { mutate, error, isSuccess, isLoading, data } = useMutation({
    mutationFn: (formData) => {
      setLoginEmail(formData.email);
      const data = ApiQueries.loginUser(formData);
      return data;
    },
    onSuccess: async (data) => {
      setOpenBackDrop(false);
      console.log(data);

      // Check if register=added param exists
      const registerParam = searchParams.get("register");
      if (registerParam === "added") {
        localStorage.setItem("token", data.user.token);
        const params = new URLSearchParams(searchParams).toString();
        navigate(`/updateInfo?${params}`);
        return;
      }

      if (Capacitor.isNativePlatform()) {
        await Preferences.set({
          key: "token",
          value: data?.user?.token
        });

        // Redirect based on user type
        if (
          data?.user?.user?.userType === "admin" ||
          data?.user?.user?.userType === "employer"
        ) {
          window.location.replace("/dashboard");
        } else if (data?.user?.user?.userType === "student") {
          window.location.replace("/student-home");
        } else {
          window.location.replace("/");
        }
      } else {
        localStorage.setItem("token", data.user.token);

        // Redirect based on user type
        if (
          data?.user?.user?.userType === "admin" ||
          data?.user?.user?.userType === "employer"
        ) {
          window.location.href = `${process.env.REACT_APP_PUBLIC_URL}/dashboard`;
        } else if (data?.user?.user?.userType === "student") {
          window.location.href = `${process.env.REACT_APP_PUBLIC_URL}/student-home`;
        } else {
          window.location.href = `${process.env.REACT_APP_PUBLIC_URL}/`;
        }
      }
    },
    onError: (err) => {
      setOpenBackDrop(false);
      console.log(err);
    },
    retry: 2
  });

  const { data: info } = useQuery({
    queryKey: ["userInfo"],
    queryFn: () => {
      return ApiQueries.userInfo();
    }
  });

  const handleClose = () => {
    setOpenBackDrop(false);
  };

  useEffect(() => {
    if (isLoading) {
      setOpenBackDrop(true);
    } else {
      setOpenBackDrop(false);
    }
  }, [isLoading]);

  console.log("User Info:", info);

  if (info?.userType === "admin" || info?.userType === "employer") {
    return <Navigate to="/dashboard" />;
  } else if (info?.userType === "student") {
    return <Navigate to="/student-home" />;
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      {/* Centered Login Form */}
      <Container sx={{ px: 0 }}>
        <Fade in timeout={1000}>
          <Card
            sx={{
              width: { xs: "100%", md: 600 },
              mx: "auto",
              p: { md: 4 },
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
              {/* Back to Home Button */}
              <Stack
                direction="row"
                justifyContent="space-between"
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
                <SecurityIcon sx={{ color: "primary.main", fontSize: 24 }} />
              </Stack>

              {/* Logo and Welcome */}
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
                  Welcome Back
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ textAlign: "center", maxWidth: 300 }}
                >
                  Sign in to access your personalized career dashboard
                </Typography>
              </Stack>

              {/* Error/Success Alerts */}
              {error && (
                <Alert
                  severity="error"
                  sx={{
                    mb: 3,
                    borderRadius: 2,
                    "& .MuiAlert-message": { fontWeight: 500 }
                  }}
                >
                  {error?.response?.data?.message ||
                    "Login failed. Please try again."}
                  {error?.response?.data?.errorType ===
                    "EMAIL_NOT_VERIFIED" && (
                    <>
                      {" "}
                      <Link
                        onClick={() =>
                          navigate("/verify-email", {
                            state: {
                              email: error?.response?.data?.email || loginEmail,
                              fromLogin: true
                            }
                          })
                        }
                        sx={{
                          color: "primary.main",
                          cursor: "pointer",
                          fontWeight: 600,
                          textDecoration: "underline",
                          "&:hover": {
                            textDecoration: "none"
                          }
                        }}
                      >
                        Click here to verify
                      </Link>
                    </>
                  )}
                </Alert>
              )}
              {isSuccess && (
                <Alert
                  severity="success"
                  sx={{
                    mb: 3,
                    borderRadius: 2,
                    "& .MuiAlert-message": { fontWeight: 500 }
                  }}
                >
                  {data?.message || "Login successful! Redirecting..."}
                </Alert>
              )}

              {/* Login Form */}
              <Formik
                initialValues={{
                  email: searchParams.get("email") || "",
                  password: ""
                }}
                validationSchema={Yup.object().shape({
                  email: Yup.string()
                    .required("Email required")
                    .email("Please provide a valid email format"),
                  password: Yup.string().required("Password required")
                })}
                onSubmit={(values) => {
                  mutate(values);
                }}
              >
                {() => (
                  <Form>
                    <Stack spacing={3}>
                      <Box>
                        <InputLabel
                          sx={{ mb: 1, fontWeight: 600, color: "text.primary" }}
                        >
                          Email Address
                        </InputLabel>
                        <TextFieldWrapper
                          name="email"
                          label="Enter your email"
                          fullWidth
                        />
                      </Box>

                      <Box>
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          sx={{ mb: 1 }}
                        >
                          <InputLabel
                            sx={{ fontWeight: 600, color: "text.primary" }}
                          >
                            Password
                          </InputLabel>
                          <Link
                            component="button"
                            type="button"
                            onClick={() => navigate("/forgotPassword")}
                            sx={{
                              textDecoration: "none",
                              color: "primary.main",
                              fontWeight: 600,
                              fontSize: "0.875rem",
                              "&:hover": { textDecoration: "underline" }
                            }}
                          >
                            Forgot Password?
                          </Link>
                        </Stack>
                        <TextFieldWrapper
                          type="password"
                          name="password"
                          label="Enter your password"
                          fullWidth
                        />
                      </Box>

                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        endIcon={<LoginIcon />}
                        disabled={isLoading}
                        sx={{
                          py: 1.5,
                          borderRadius: 3,
                          fontSize: "1.1rem",
                          fontWeight: 700,
                          background: gradientPrimary,
                          boxShadow: "0 8px 32px rgba(22, 54, 131, 0.3)",
                          "&:hover": {
                            background: gradientPrimary,
                            filter: "brightness(1.05)",
                            transform: "translateY(-2px)",
                            boxShadow: "0 12px 40px rgba(22, 54, 131, 0.4)"
                          },
                          "&:disabled": {
                            background: "rgba(0,0,0,0.12)"
                          },
                          transition: "all 0.3s ease"
                        }}
                      >
                        {isLoading ? "Signing In..." : "Sign In"}
                      </Button>

                      <Divider sx={{ my: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          or
                        </Typography>
                      </Divider>

                      <Button
                        variant="text"
                        onClick={() => navigate("/register")}
                        sx={{
                          py: 1.5,
                          fontSize: "1rem",
                          fontWeight: 600,
                          color: "primary.main",
                          "&:hover": {
                            background: alpha(theme.palette.primary.main, 0.04)
                          }
                        }}
                      >
                        Don't have an account? Create one
                      </Button>

                      {/* Privacy Policy */}
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          textAlign: "center",
                          lineHeight: 1.6,
                          mt: 2
                        }}
                      >
                        By signing in, you agree to our{" "}
                        <Link
                          href={FASSET_POLICY}
                          target="_blank"
                          sx={{
                            color: "primary.main",
                            textDecoration: "none",
                            fontWeight: 600,
                            "&:hover": { textDecoration: "underline" }
                          }}
                        >
                          POPI Act Policy
                        </Link>
                        . Your data is secure and protected.
                      </Typography>
                    </Stack>
                  </Form>
                )}
              </Formik>
            </CardContent>
          </Card>
        </Fade>
      </Container>
      {/* Loading Backdrop */}
      <Backdrop
        sx={{
          color: "#fff",
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backdropFilter: "blur(4px)",
          background: alpha("#000", 0.7)
        }}
        open={openBackDrop}
        onClick={handleClose}
      >
        <Stack alignItems="center" spacing={2}>
          <CircularProgress color="primary" size={60} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Signing you in...
          </Typography>
        </Stack>
      </Backdrop>
    </Box>
  );
};

export default LoginUser;
