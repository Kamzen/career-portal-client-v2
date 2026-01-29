import {
  Alert,
  Backdrop,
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
  TextField,
  Link,
  alpha
} from "@mui/material";
import {
  MarkEmailRead as MarkEmailReadIcon,
  Send as SendIcon
} from "@mui/icons-material";
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import { gradientPrimary } from "../../theme";
import { keyframes } from "@mui/material/styles";

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const VerifyEmail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [openBackDrop, setOpenBackDrop] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);

  const email = location.state?.email || "";
  const fromLogin = location.state?.fromLogin || false;

  // Set initial state based on where the user came from
  const [resendTimer, setResendTimer] = useState(fromLogin ? 0 : 60);
  const [canResend, setCanResend] = useState(fromLogin);
  const [showCodeSentMessage, setShowCodeSentMessage] = useState(!fromLogin);

  // Timer for resend button
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  // Redirect if no email in state
  useEffect(() => {
    if (!email) {
      navigate("/register");
    }
  }, [email, navigate]);

  const {
    mutate: verifyCode,
    isLoading,
    error,
    isSuccess,
    data
  } = useMutation({
    mutationFn: (verificationCode) => {
      const data = ApiQueries.verifyEmail({
        email,
        verificationCode: verificationCode
      });
      return data;
    },
    onSuccess: (data) => {
      setOpenBackDrop(false);
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    },
    onError: (error) => {
      setOpenBackDrop(false);
      console.log(error);
    }
  });

  const { mutate: resendCode, isLoading: isResending } = useMutation({
    mutationFn: () => {
      const data = ApiQueries.resendVerificationCode({ email });
      return data;
    },
    onSuccess: () => {
      setResendTimer(60);
      setCanResend(false);
      setShowCodeSentMessage(true);
      setResendSuccess(true);
      setTimeout(() => setResendSuccess(false), 5000);
    },
    onError: (error) => {
      setOpenBackDrop(false);
      console.log(error);
    }
  });

  const handleCodeChange = (index, value) => {
    // Only allow numbers
    if (!/^\d*$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      document.getElementById(`code-input-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === "Backspace" && !code[index] && index > 0) {
      document.getElementById(`code-input-${index - 1}`)?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newCode = pastedData.split("").concat(Array(6).fill("")).slice(0, 6);
    setCode(newCode);

    // Focus last filled input
    const lastFilledIndex = Math.min(pastedData.length, 5);
    document.getElementById(`code-input-${lastFilledIndex}`)?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const verificationCode = code.join("");
    if (verificationCode.length === 6) {
      setOpenBackDrop(true);
      verifyCode(verificationCode);
    }
  };

  const handleResend = () => {
    if (canResend) {
      resendCode();
    }
  };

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

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: { xs: 0, md: 2 },
        background: `linear-gradient(135deg, ${alpha(
          theme.palette.primary.main,
          0.05
        )} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`
      }}
    >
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
              {/* Logo and Welcome */}
              <Stack alignItems="center" spacing={2} sx={{ mb: 4 }}>
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: alpha(theme.palette.primary.main, 0.1),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    animation: `${float} 3s ease-in-out infinite`
                  }}
                >
                  <MarkEmailReadIcon
                    sx={{
                      fontSize: 40,
                      color: "primary.main"
                    }}
                  />
                </Box>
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
                  Verify Your Email
                </Typography>
                {showCodeSentMessage && (
                  <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{
                      textAlign: "center",
                      maxWidth: 400,
                      lineHeight: 1.6
                    }}
                  >
                    We've sent a 6-digit verification code to{" "}
                    <strong>{email}</strong>
                  </Typography>
                )}
              </Stack>

              {/* Error/Success Alerts */}
              {error && (
                <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                  {error?.response?.data?.message ||
                    "Invalid verification code. Please try again."}
                </Alert>
              )}
              {isSuccess && (
                <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
                  {data?.message ||
                    "Email verified successfully! Redirecting to login..."}
                </Alert>
              )}
              {resendSuccess && (
                <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
                  Verification code has been resent to your email!
                </Alert>
              )}

              {/* Verification Form */}
              <form onSubmit={handleSubmit}>
                <Stack spacing={3}>
                  {/* Code Input */}
                  <Box>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 2, textAlign: "center", fontWeight: 500 }}
                    >
                      Enter Verification Code
                    </Typography>
                    <Stack
                      direction="row"
                      spacing={{ xs: 1, sm: 2 }}
                      justifyContent="center"
                    >
                      {code.map((digit, index) => (
                        <TextField
                          key={index}
                          id={`code-input-${index}`}
                          value={digit}
                          onChange={(e) =>
                            handleCodeChange(index, e.target.value)
                          }
                          onKeyDown={(e) => handleKeyDown(index, e)}
                          onPaste={handlePaste}
                          inputProps={{
                            maxLength: 1,
                            style: {
                              textAlign: "center",
                              fontSize: "1.5rem",
                              fontWeight: 700,
                              padding: "12px 0"
                            }
                          }}
                          sx={{
                            width: { xs: 45, sm: 56 },
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 2,
                              "&.Mui-focused fieldset": {
                                borderColor: "primary.main",
                                borderWidth: 2
                              }
                            }
                          }}
                        />
                      ))}
                    </Stack>
                  </Box>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={code.join("").length !== 6 || isLoading}
                    sx={{
                      py: 1.5,
                      borderRadius: 3,
                      fontSize: { xs: "1rem", sm: "1.1rem" },
                      fontWeight: 700,
                      background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                      boxShadow: "0 8px 32px rgba(22, 54, 131, 0.3)",
                      "&:hover": {
                        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                        filter: "brightness(1.05)",
                        transform: "translateY(-2px)",
                        boxShadow: "0 12px 40px rgba(22, 54, 131, 0.4)"
                      },
                      "&:disabled": { background: "rgba(0,0,0,0.12)" },
                      transition: "all 0.3s ease"
                    }}
                  >
                    {isLoading ? "Verifying..." : "Verify Email"}
                  </Button>

                  {/* Resend Code */}
                  <Box sx={{ textAlign: "center" }}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 1 }}
                    >
                      Didn't receive the code?
                    </Typography>
                    {canResend ? (
                      <Button
                        onClick={handleResend}
                        disabled={isResending}
                        startIcon={<SendIcon />}
                        sx={{
                          fontWeight: 600,
                          color: "primary.main",
                          "&:hover": {
                            background: alpha(theme.palette.primary.main, 0.04)
                          }
                        }}
                      >
                        {isResending ? "Sending..." : "Resend Code"}
                      </Button>
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        Resend code in{" "}
                        <span
                          style={{
                            fontWeight: 600,
                            color: theme.palette.primary.main
                          }}
                        >
                          {resendTimer}s
                        </span>
                      </Typography>
                    )}
                  </Box>

                  {/* Back to Login */}
                  <Box sx={{ textAlign: "center", pt: 2 }}>
                    <Link
                      onClick={() => navigate("/login")}
                      sx={{
                        color: "text.secondary",
                        textDecoration: "none",
                        cursor: "pointer",
                        fontSize: "0.875rem",
                        "&:hover": {
                          color: "primary.main",
                          textDecoration: "underline"
                        }
                      }}
                    >
                      Back to Login
                    </Link>
                  </Box>
                </Stack>
              </form>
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
            Verifying your email...
          </Typography>
        </Stack>
      </Backdrop>
    </Box>
  );
};

export default VerifyEmail;
