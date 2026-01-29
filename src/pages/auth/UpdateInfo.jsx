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
  Grid,
  Divider,
  Backdrop
} from "@mui/material";
import {
  Business as BusinessIcon,
  Person as PersonIcon,
  Save as SaveIcon
} from "@mui/icons-material";
import blueLogo from "../../images/blueLogo-transparentBg.png";
import whiteLogo from "../../images/whiteLogo-bgwhite.png";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import TextFieldWrapper from "../../components/form-components/TextFieldWrapper";
import SelectFieldWrapper from "../../components/form-components/SelectFieldWrapper";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate, useSearchParams } from "react-router-dom";
import ApiQueries from "../../apiQuries";
import { gradientPrimary } from "../../theme";
import { alpha, keyframes } from "@mui/material/styles";

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const UpdateInfo = ({ currentTheme }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const [searchParams] = useSearchParams();
  const resetToken = searchParams.get("resetToken");

  const { isLoading, isError, error } = useQuery({
    queryKey: ["verifyResetToken", resetToken],
    queryFn: async () => {
      return await ApiQueries.verifyResetToken(resetToken);
    },
    enabled: !!resetToken
  });

  const updateInfoMutation = useMutation({
    mutationFn: async (formData) => {
      return await ApiQueries.updateEmployer(formData);
    },
    onSuccess: (data) => {
      setTimeout(() => {
        // Navigate based on user type from response
        const userType = data?.employer?.userType;

        if (userType === "admin" || userType === "employer") {
          window.location.href = "/dashboard";
        } else if (userType === "student") {
          window.location.href = "/student-home";
        } else {
          window.location.href = "/";
        }
      }, 2000);
    }
  });

  const companySizes = [
    { value: "Small", label: "Small" },
    { value: "Medium", label: "Medium" },
    { value: "Large", label: "Large" },
    { value: "Enterprise", label: "Enterprise" }
  ];
  const industries = [
    { value: "Technology", label: "Technology / Information Technology" },
    { value: "Finance", label: "Finance / Financial Services" },
    { value: "Healthcare", label: "Healthcare" },
    { value: "Manufacturing", label: "Manufacturing" },
    { value: "Retail", label: "Retail / Consumer Goods" },
    { value: "Education", label: "Education" },
    { value: "Construction", label: "Construction" },
    { value: "Real Estate", label: "Real Estate" },
    { value: "Energy", label: "Energy / Utilities" },
    { value: "Telecommunications", label: "Telecommunications" },
    { value: "Transportation", label: "Transportation / Logistics" },
    { value: "Agriculture", label: "Agriculture" },
    { value: "Mining", label: "Mining / Metals" },
    { value: "Chemicals", label: "Chemicals" },
    { value: "Pharmaceuticals", label: "Pharmaceuticals" },
    { value: "Insurance", label: "Insurance" },
    {
      value: "Professional Services",
      label: "Professional Services / Consulting"
    },
    { value: "Media", label: "Media / Entertainment" },
    { value: "Hospitality", label: "Hospitality / Tourism" },
    { value: "Food and Beverage", label: "Food & Beverage" },
    { value: "Automotive", label: "Automotive" },
    { value: "Aerospace", label: "Aerospace & Defense" },
    { value: "Other", label: "Other" }
  ];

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
            Verifying authentication...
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
              <BusinessIcon sx={{ fontSize: 64, color: "error.main", mb: 2 }} />
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, mb: 2, color: "error.main" }}
              >
                Invalid Authentication
              </Typography>
              <Alert severity="error" sx={{ mb: 3, textAlign: "left" }}>
                {error?.response?.data?.message}
              </Alert>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                This authentication link is invalid or has expired. Please log
                in again.
              </Typography>
              <Button variant="contained" onClick={() => navigate("/login")}>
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
        justifyContent: "center",
        py: 4
      }}
    >
      <Container maxWidth="md">
        <Fade in timeout={1000}>
          <Card
            sx={{
              width: "100%",
              p: { xs: 2, md: 4 },
              borderRadius: { xs: 0, md: 4 },
              minHeight: { xs: "auto" },
              boxShadow: { xs: "none", md: "0 20px 60px rgba(0,0,0,0.1)" },
              border: {
                xs: "none",
                md: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`
              }
            }}
          >
            <CardContent sx={{ p: 0 }}>
              {/* Save Icon */}
              <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 4 }}>
                <SaveIcon sx={{ color: "primary.main", fontSize: 24 }} />
              </Box>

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
                  Update Information
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ textAlign: "center", maxWidth: 400, lineHeight: 1.6 }}
                >
                  Update your company and personal information
                </Typography>
              </Stack>

              {/* Alerts */}
              {updateInfoMutation?.error?.response?.status && (
                <Alert
                  severity="error"
                  sx={{
                    mb: 3,
                    borderRadius: 2,
                    "& .MuiAlert-message": { fontWeight: 500 }
                  }}
                >
                  {updateInfoMutation?.error?.response?.data?.message}
                </Alert>
              )}
              {updateInfoMutation?.isSuccess && (
                <Alert
                  severity="success"
                  sx={{
                    mb: 3,
                    borderRadius: 2,
                    "& .MuiAlert-message": { fontWeight: 500 }
                  }}
                >
                  {updateInfoMutation?.data?.message ||
                    "Information updated successfully"}
                </Alert>
              )}

              {/* Form */}
              <Formik
                initialValues={{
                  id: "",
                  firstName: "",
                  lastName: "",
                  email: searchParams.get("email") || "",
                  companyName: "",
                  companyRegistration: "",
                  industry: "",
                  companySize: "",
                  contactNumber: "",
                  website: ""
                }}
                validationSchema={Yup.object().shape({
                  firstName: Yup.string().required("First name is required"),
                  lastName: Yup.string().required("Last name is required"),
                  email: Yup.string()
                    .required("Email is required")
                    .email("Invalid email format"),
                  companyName: Yup.string().required(
                    "Company name is required"
                  ),
                  companyRegistration: Yup.string().required(
                    "Company registration is required"
                  ),
                  industry: Yup.string().required("Industry is required"),
                  companySize: Yup.string().required(
                    "Company size is required"
                  ),
                  contactNumber: Yup.string().required(
                    "Contact number is required"
                  ),
                  website: Yup.string()
                    .url("Invalid website URL")
                    .required("Website is required")
                })}
                onSubmit={(values) => {
                  updateInfoMutation.mutate(values);
                }}
              >
                {({ errors, values }) => (
                  <Form>
                    <Stack spacing={4}>
                      {/* Personal Information Section */}
                      <Box>
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={1}
                          sx={{ mb: 2 }}
                        >
                          <PersonIcon color="primary" />
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 700, color: "text.primary" }}
                          >
                            Personal Information
                          </Typography>
                        </Stack>
                        <Divider sx={{ mb: 3 }} />

                        <Grid container spacing={3}>
                          <Grid item xs={12} sm={6}>
                            <InputLabel
                              sx={{
                                mb: 1,
                                fontWeight: 600,
                                color: "text.primary"
                              }}
                            >
                              First Name
                            </InputLabel>
                            <TextFieldWrapper
                              name="firstName"
                              label="Your first name"
                              fullWidth
                            />
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <InputLabel
                              sx={{
                                mb: 1,
                                fontWeight: 600,
                                color: "text.primary"
                              }}
                            >
                              Last Name
                            </InputLabel>
                            <TextFieldWrapper
                              name="lastName"
                              label="Your last name"
                              fullWidth
                            />
                          </Grid>

                          <Grid item xs={12}>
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
                          </Grid>
                        </Grid>
                      </Box>

                      <Divider />

                      {/* Company Information Section */}
                      <Box>
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={1}
                          sx={{ mb: 2 }}
                        >
                          <BusinessIcon color="primary" />
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 700, color: "text.primary" }}
                          >
                            Company Information
                          </Typography>
                        </Stack>
                        <Divider sx={{ mb: 3 }} />

                        <Grid container spacing={3}>
                          <Grid item xs={12}>
                            <InputLabel
                              sx={{
                                mb: 1,
                                fontWeight: 600,
                                color: "text.primary"
                              }}
                            >
                              Company Name
                            </InputLabel>
                            <TextFieldWrapper
                              name="companyName"
                              label="Enter company name"
                              fullWidth
                            />
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <InputLabel
                              sx={{
                                mb: 1,
                                fontWeight: 600,
                                color: "text.primary"
                              }}
                            >
                              Company Registration
                            </InputLabel>
                            <TextFieldWrapper
                              name="companyRegistration"
                              label="Registration number"
                              fullWidth
                            />
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <InputLabel
                              sx={{
                                mb: 1,
                                fontWeight: 600,
                                color: "text.primary"
                              }}
                            >
                              Industry
                            </InputLabel>
                            <SelectFieldWrapper
                              name="industry"
                              label="Select industry"
                              options={industries}
                              fullWidth
                            />
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <InputLabel
                              sx={{
                                mb: 1,
                                fontWeight: 600,
                                color: "text.primary"
                              }}
                            >
                              Company Size
                            </InputLabel>
                            <SelectFieldWrapper
                              name="companySize"
                              label="Select company size"
                              options={companySizes}
                              fullWidth
                            />
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <InputLabel
                              sx={{
                                mb: 1,
                                fontWeight: 600,
                                color: "text.primary"
                              }}
                            >
                              Contact Number
                            </InputLabel>
                            <TextFieldWrapper
                              name="contactNumber"
                              label="Contact number"
                              fullWidth
                            />
                          </Grid>

                          <Grid item xs={12}>
                            <InputLabel
                              sx={{
                                mb: 1,
                                fontWeight: 600,
                                color: "text.primary"
                              }}
                            >
                              Website
                            </InputLabel>
                            <TextFieldWrapper
                              name="website"
                              label="https://example.com"
                              type="url"
                              fullWidth
                            />
                          </Grid>
                        </Grid>
                      </Box>

                      {/* Submit Buttons */}
                      <Stack
                        direction="row"
                        spacing={2}
                        sx={{ mt: 4 }}
                        justifyContent="end"
                        alignItems="center"
                      >
                        <Button
                          variant="contained"
                          type="submit"
                          sx={{
                            borderRadius: 2,
                            px: 4,
                            py: 1.5,
                            background: gradientPrimary,
                            color: "#fff",
                            "&:hover": {
                              background: gradientPrimary,
                              filter: "brightness(1.05)"
                            },
                            "&:disabled": {
                              background: "rgba(0,0,0,0.12)"
                            }
                          }}
                          disabled={updateInfoMutation.isLoading}
                          startIcon={<SaveIcon />}
                        >
                          {updateInfoMutation.isLoading
                            ? "Updating..."
                            : "Save Changes"}
                        </Button>
                      </Stack>
                    </Stack>
                  </Form>
                )}
              </Formik>

              {updateInfoMutation.isLoading && (
                <Backdrop
                  sx={{
                    color: "#fff",
                    pointerEvents: "none",
                    zIndex: (theme) => theme.zIndex.drawer + 1,
                    borderRadius: 4
                  }}
                  open={updateInfoMutation.isLoading}
                >
                  <CircularProgress color="inherit" />
                </Backdrop>
              )}
            </CardContent>
          </Card>
        </Fade>
      </Container>
    </Box>
  );
};

export default UpdateInfo;
