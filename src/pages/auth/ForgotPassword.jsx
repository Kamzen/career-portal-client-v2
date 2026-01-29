import {
  Alert,
  Button,
  CircularProgress,
  Stack,
  Typography,
  useTheme,
  Box,
  Container,
  Card,
  CardContent,
  Fade,
  IconButton,
  InputLabel
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  Email as EmailIcon,
  Lock as LockIcon
} from "@mui/icons-material";
import React from "react";
import { useNavigate } from "react-router-dom";
import blueLogo from "../../images/blueLogo-transparentBg.png";
import whiteLogo from "../../images/whiteLogo-bgwhite.png";
import * as Yup from "yup";
import { Form, Formik } from "formik";
import TextFieldWrapper from "../../components/form-components/TextFieldWrapper";
import { useMutation } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import { gradientPrimary } from "../../theme";
import { alpha, keyframes } from "@mui/material/styles";

// Animation keyframes
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const ForgotPassword = ({ currentTheme }) => {
  const theme = useTheme();
  const navigate = useNavigate();

  const { data, mutate, error, isSuccess, isError, isLoading } = useMutation({
    mutationFn: (formData) => {
      return ApiQueries.sendResetPasswordEmail(formData);
    },
    onSuccess: (data) => {}
  });

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: { xs: 0, md: 2 }
      }}
    >
      {/* Centered Form */}
      <Container maxWidth="sm" sx={{ p: 0 }}>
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
              {/* Back Button */}
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 3 }}
              >
                <IconButton
                  onClick={() => navigate("/login")}
                  sx={{
                    color: "text.secondary",
                    "&:hover": { color: "primary.main" }
                  }}
                >
                  <ArrowBackIcon />
                </IconButton>
                <LockIcon sx={{ color: "primary.main", fontSize: 24 }} />
              </Stack>

              {/* Logo and Header */}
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
                  Forgot Password?
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ textAlign: "center", maxWidth: 350, lineHeight: 1.6 }}
                >
                  Don't worry! Enter your email address below and we'll send you
                  instructions to reset your password.
                </Typography>
              </Stack>

              {/* Error/Success Alerts */}
              {isError && (
                <Alert
                  severity="error"
                  sx={{
                    mb: 3,
                    borderRadius: 2,
                    "& .MuiAlert-message": { fontWeight: 500 }
                  }}
                >
                  {error?.response?.data?.message}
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
                  {data.message}
                </Alert>
              )}

              {/* Form */}
              <Formik
                initialValues={{
                  email: ""
                }}
                validationSchema={Yup.object().shape({
                  email: Yup.string()
                    .required("Email required")
                    .email("Please provide a valid email format")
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
                          sx={{
                            mb: 1,
                            fontWeight: 600,
                            color: "text.primary"
                          }}
                        >
                          Email Address
                        </InputLabel>
                        <TextFieldWrapper
                          name="email"
                          label="Enter your email address"
                          type="email"
                          fullWidth
                        />
                      </Box>

                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        endIcon={<EmailIcon />}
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
                        {isLoading ? (
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1}
                          >
                            <CircularProgress size={20} color="inherit" />
                            <Typography>Sending...</Typography>
                          </Stack>
                        ) : (
                          "Send Reset Email"
                        )}
                      </Button>

                      <Button
                        variant="text"
                        onClick={() => navigate("/login")}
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
                        Back to Sign In
                      </Button>

                      {/* Help Text */}
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          textAlign: "center",
                          lineHeight: 1.6,
                          mt: 2
                        }}
                      >
                        Remember your password?{" "}
                        <Button
                          variant="text"
                          onClick={() => navigate("/login")}
                          sx={{
                            p: 0,
                            minWidth: "auto",
                            color: "primary.main",
                            fontWeight: 600,
                            textDecoration: "underline",
                            "&:hover": { textDecoration: "none" }
                          }}
                        >
                          Sign in here
                        </Button>
                      </Typography>
                    </Stack>
                  </Form>
                )}
              </Formik>
            </CardContent>
          </Card>
        </Fade>
      </Container>
    </Box>
  );
};

export default ForgotPassword;
