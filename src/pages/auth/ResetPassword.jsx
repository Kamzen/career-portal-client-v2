import {
  Alert,
  Button,
  CircularProgress,
  InputLabel,
  LinearProgress,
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
  Lock as LockIcon,
  Security as SecurityIcon
} from "@mui/icons-material";
import blueLogo from "../../images/blueLogo-transparentBg.png";
import whiteLogo from "../../images/whiteLogo-bgwhite.png";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import TextFieldWrapper from "../../components/form-components/TextFieldWrapper";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import ApiQueries from "../../apiQuries";
import { gradientPrimary } from "../../theme";
import { alpha, keyframes } from "@mui/material/styles";

// Animation keyframes
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const ResetPassword = ({ currentTheme }) => {
  let { resetToken } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const [searchParams] = useSearchParams();

  const { isLoading, isError, error, data } = useQuery({
    queryKey: ["verify"],
    queryFn: async () => {
      return await ApiQueries.verifyResetToken(resetToken);
    },
    enabled: !!resetToken
  });

  const resetPasswordMutation = useMutation({
    mutationFn: async (formData) => {
      return await ApiQueries.resetPasswordUser(formData);
    },
    onSuccess: (data, formData) => {
      setTimeout(() => {
        const params = new URLSearchParams(searchParams);
        params.set("email", formData.email);
        params.set("resetToken", resetToken);
        navigate(`/login?${params.toString()}`);
      }, 3000);
    }
  });

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Stack alignItems="center" spacing={2}>
          <LinearProgress sx={{ width: 300 }} />
          <Typography variant="h6" color="primary">
            Verifying reset token...
          </Typography>
        </Stack>
      </Box>
    );
  }

  if (isError) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 3
        }}
      >
        <Container maxWidth="sm">
          <Card sx={{ p: 4, textAlign: "center", borderRadius: 4 }}>
            <CardContent>
              <LockIcon sx={{ fontSize: 64, color: "error.main", mb: 2 }} />
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, mb: 2, color: "error.main" }}
              >
                Invalid Reset Link
              </Typography>
              <Alert severity="error" sx={{ mb: 3, textAlign: "left" }}>
                {error?.response?.data?.message}
              </Alert>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                This password reset link is invalid or has expired. Please
                request a new one.
              </Typography>
              <Button
                variant="contained"
                onClick={() => navigate("/forgot-password")}
                sx={{ mr: 2 }}
              >
                Request New Link
              </Button>
              <Button variant="outlined" onClick={() => navigate("/login")}>
                Back to Login
              </Button>
            </CardContent>
          </Card>
        </Container>
      </Box>
    );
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
      {/* Centered Form */}
      <Container maxWidth="sm">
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
              {searchParams.toString() === "" && (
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
                  <SecurityIcon sx={{ color: "primary.main", fontSize: 24 }} />
                </Stack>
              )}
              {searchParams.toString() !== "" && (
                <Box
                  sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}
                >
                  <SecurityIcon sx={{ color: "primary.main", fontSize: 24 }} />
                </Box>
              )}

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
                  Reset Password
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ textAlign: "center", maxWidth: 350, lineHeight: 1.6 }}
                >
                  Create a new secure password for your account. Make sure it's
                  strong and unique.
                </Typography>
              </Stack>

              {/* Error/Success Alerts */}
              {resetPasswordMutation?.error?.response?.status === 404 && (
                <Alert
                  severity="error"
                  sx={{
                    mb: 3,
                    borderRadius: 2,
                    "& .MuiAlert-message": { fontWeight: 500 }
                  }}
                >
                  {resetPasswordMutation?.error?.response?.data?.message}
                </Alert>
              )}
              {resetPasswordMutation?.isSuccess && (
                <Alert
                  severity="success"
                  sx={{
                    mb: 3,
                    borderRadius: 2,
                    "& .MuiAlert-message": { fontWeight: 500 }
                  }}
                >
                  {resetPasswordMutation?.data.message}
                </Alert>
              )}

              {/* Form */}
              <Formik
                initialValues={{
                  email: data?.user?.email || "",
                  password: "",
                  confirmPassword: ""
                }}
                validationSchema={Yup.object().shape({
                  email: Yup.string()
                    .required("Email required")
                    .email("Please provide a valid email format"),
                  password: Yup.string()
                    .required("Password required")
                    .min(8, "At least 8 characters required for password"),
                  confirmPassword: Yup.string()
                    .required("Confirm password required")
                    .oneOf([Yup.ref("password"), null], "Passwords must match")
                })}
                enableReinitialize
                onSubmit={(values) => {
                  resetPasswordMutation.mutate(values);
                }}
              >
                {() => (
                  <Form>
                    <Stack spacing={3}>
                      {/* Email Field (Disabled) */}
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
                          label="Your email address"
                          type="email"
                          disabled
                          fullWidth
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              backgroundColor: alpha(
                                theme.palette.action.disabled,
                                0.1
                              )
                            }
                          }}
                        />
                      </Box>

                      {/* New Password */}
                      <Box>
                        <InputLabel
                          sx={{
                            mb: 1,
                            fontWeight: 600,
                            color: "text.primary"
                          }}
                        >
                          New Password
                        </InputLabel>
                        <TextFieldWrapper
                          name="password"
                          label="Enter new password"
                          type="password"
                          fullWidth
                        />
                      </Box>

                      {/* Confirm Password */}
                      <Box>
                        <InputLabel
                          sx={{
                            mb: 1,
                            fontWeight: 600,
                            color: "text.primary"
                          }}
                        >
                          Confirm Password
                        </InputLabel>
                        <TextFieldWrapper
                          name="confirmPassword"
                          label="Confirm new password"
                          type="password"
                          fullWidth
                        />
                      </Box>

                      {/* Password Requirements */}
                      <Box
                        sx={{
                          p: 3,
                          background: alpha(theme.palette.primary.main, 0.05),
                          borderRadius: 3
                        }}
                      >
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 600,
                            mb: 1,
                            color: "text.primary"
                          }}
                        >
                          Password Requirements:
                        </Typography>
                        <Stack spacing={0.5}>
                          <Typography variant="body2" color="text.secondary">
                            • At least 8 characters long
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            • Mix of uppercase and lowercase letters
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            • At least one number or special character
                          </Typography>
                        </Stack>
                      </Box>

                      {/* Submit Button */}
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        endIcon={<LockIcon />}
                        disabled={resetPasswordMutation.isLoading}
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
                        {resetPasswordMutation.isLoading ? (
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1}
                          >
                            <CircularProgress size={20} color="inherit" />
                            <Typography>Updating...</Typography>
                          </Stack>
                        ) : (
                          "Update Password"
                        )}
                      </Button>

                      <Button
                        variant="text"
                        onClick={() => navigate("/login")}
                        sx={{
                          display:
                            searchParams.toString() !== "" ? "none" : "block",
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

export default ResetPassword;
