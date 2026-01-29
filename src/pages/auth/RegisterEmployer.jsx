import {
  Alert,
  Backdrop,
  Button,
  CircularProgress,
  Divider,
  Grid,
  Stack,
  Typography,
  useTheme,
  Box,
  Link,
  alpha
} from "@mui/material";
import {
  Business as BusinessIcon,
  Lock as LockIcon
} from "@mui/icons-material";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import React, { useEffect, useState } from "react";
import TextFieldWrapper from "../../components/form-components/TextFieldWrapper";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import SelectFieldWrapper from "../../components/form-components/SelectFieldWrapper";
import FASSET_POLICY from "../../images/FASSET POPIA POLICY.pdf";

const RegisterEmployer = () => {
  const navigate = useNavigate();
  const [openBackDrop, setOpenBackDrop] = useState(false);
  const theme = useTheme();

  const { mutate, isLoading, error, isSuccess, data } = useMutation({
    mutationFn: (formData) => {
      const data = ApiQueries.registerEmployer(formData);
      return data;
    },
    onSuccess: (data, variables) => {
      setOpenBackDrop(false);
      setTimeout(() => {
        // Navigate to verification page with email
        navigate("/verify-email", { state: { email: variables.email } });
      }, 2000);
    },
    onError: (error) => {
      setOpenBackDrop(false);
      console.log(error);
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

  const industryOptions = [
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

  const companySizeOptions = [
    { value: "Small", label: "Small" },
    { value: "Medium", label: "Medium" },
    { value: "Large", label: "Large" },
    { value: "Enterprise", label: "Enterprise" }
  ];

  return (
    <Box>
      {/* Error/Success Alerts */}
      {error?.response?.status === 409 && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {error?.response?.data?.message}
        </Alert>
      )}
      {isSuccess && (
        <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
          {data.message}
        </Alert>
      )}

      {/* Registration Form */}
      <Formik
        initialValues={{
          userType: "employer",
          companyName: "",
          registrationNumber: "",
          industry: "",
          companySize: "",
          contactNumber: "",
          website: "",
          firstName: "",
          lastName: "",
          email: "",
          password: "",
          confirmPassword: "",
          termsAccepted: false
        }}
        validationSchema={Yup.object({
          companyName: Yup.string().required("Company name is required"),
          registrationNumber: Yup.string().required(
            "Registration number is required"
          ),
          industry: Yup.string().required("Industry is required"),
          companySize: Yup.string().required("Company size is required"),
          contactNumber: Yup.string()
            .matches(
              /^[0-9]{10}$/,
              "Please provide a valid 10-digit phone number"
            )
            .required("Contact number is required"),
          website: Yup.string()
            .url("Please provide a valid URL (e.g., https://example.com)")
            .nullable(),
          firstName: Yup.string().required("First name is required"),
          lastName: Yup.string().required("Last name is required"),
          email: Yup.string()
            .email("Invalid email address")
            .required("Email is required"),
          password: Yup.string()
            .min(8, "Password must be at least 8 characters")
            .required("Password is required"),
          confirmPassword: Yup.string()
            .oneOf([Yup.ref("password"), null], "Passwords must match")
            .required("Please confirm your password"),
          termsAccepted: Yup.boolean()
            .oneOf([true], "You must accept the terms and conditions")
            .required("You must accept the terms and conditions")
        })}
        onSubmit={(values, { setSubmitting }) => {
          mutate(values);
          setSubmitting(false);
        }}
      >
        {({ values, errors, touched, setFieldValue, isSubmitting }) => (
          <Form>
            <Stack spacing={{ xs: 3, sm: 4 }}>
              {/* Company Information Section */}
              <Box>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ mb: 2 }}
                >
                  <BusinessIcon sx={{ color: "primary.main" }} />
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: "text.primary",
                      fontSize: { xs: "1.1rem", sm: "1.25rem" }
                    }}
                  >
                    Company Information
                  </Typography>
                </Stack>
                <Grid container spacing={{ xs: 2, sm: 2 }}>
                  <Grid item xs={12} md={6}>
                    <TextFieldWrapper
                      name="companyName"
                      label="Company Name"
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextFieldWrapper
                      name="registrationNumber"
                      label="Registration Number"
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <SelectFieldWrapper
                      name="industry"
                      label="Industry"
                      options={industryOptions}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <SelectFieldWrapper
                      name="companySize"
                      label="Company Size"
                      options={companySizeOptions}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextFieldWrapper
                      name="contactNumber"
                      label="Contact Number"
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextFieldWrapper
                      name="website"
                      label="Website (Optional)"
                      fullWidth
                    />
                  </Grid>
                </Grid>
              </Box>

              <Divider />

              {/* Account Information Section */}
              <Box>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ mb: 2 }}
                >
                  <LockIcon sx={{ color: "primary.main" }} />
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: "text.primary",
                      fontSize: { xs: "1.1rem", sm: "1.25rem" }
                    }}
                  >
                    Account Information
                  </Typography>
                </Stack>
                <Grid container spacing={{ xs: 2, sm: 2 }}>
                  <Grid item xs={12} md={6}>
                    <TextFieldWrapper
                      name="firstName"
                      label="First Name"
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextFieldWrapper
                      name="lastName"
                      label="Last Name"
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextFieldWrapper
                      name="email"
                      label="Email Address"
                      type="email"
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextFieldWrapper
                      name="password"
                      label="Password"
                      type="password"
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextFieldWrapper
                      name="confirmPassword"
                      label="Confirm Password"
                      type="password"
                      fullWidth
                    />
                  </Grid>
                </Grid>
              </Box>

              <Divider />

              {/* Terms and Conditions */}
              <Stack spacing={2}>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="flex-start"
                  sx={{
                    flexDirection: { xs: "row", sm: "row" },
                    gap: { xs: 1, sm: 1 }
                  }}
                >
                  <input
                    type="checkbox"
                    id="termsAccepted"
                    checked={values.termsAccepted}
                    onChange={(e) =>
                      setFieldValue("termsAccepted", e.target.checked)
                    }
                    style={{
                      marginTop: 4,
                      minWidth: 16,
                      minHeight: 16,
                      cursor: "pointer"
                    }}
                  />
                  <label htmlFor="termsAccepted" style={{ cursor: "pointer" }}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        fontSize: { xs: "0.875rem", sm: "0.875rem" },
                        lineHeight: 1.5
                      }}
                    >
                      I agree to the{" "}
                      <Link
                        href={FASSET_POLICY}
                        target="_blank"
                        rel="noopener"
                        sx={{
                          color: "primary.main",
                          textDecoration: "none",
                          fontWeight: 500,
                          "&:hover": { textDecoration: "underline" }
                        }}
                      >
                        terms and conditions
                      </Link>
                      , including the processing of my personal information in
                      accordance with the Protection of Personal Information Act
                      (POPIA).
                    </Typography>
                  </label>
                </Stack>
                {errors.termsAccepted && touched.termsAccepted && (
                  <Typography
                    variant="caption"
                    color="error"
                    sx={{
                      fontSize: { xs: "0.75rem", sm: "0.75rem" },
                      ml: 3
                    }}
                  >
                    {errors.termsAccepted}
                  </Typography>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  disabled={isSubmitting || isLoading}
                  sx={{
                    py: { xs: 1.5, sm: 1.5 },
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
                  {isLoading
                    ? "Creating Account..."
                    : "Create Employer Account"}
                </Button>
              </Stack>
            </Stack>
          </Form>
        )}
      </Formik>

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
            Creating your account...
          </Typography>
        </Stack>
      </Backdrop>
    </Box>
  );
};

export default RegisterEmployer;
