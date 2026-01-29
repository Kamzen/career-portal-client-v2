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
  AppRegistration as AppRegistrationIcon,
  Person as PersonIcon,
  Badge as BadgeIcon,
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

const RegisterStudent = () => {
  const navigate = useNavigate();
  const [openBackDrop, setOpenBackDrop] = useState(false);
  const theme = useTheme();

  const { mutate, isLoading, error, isSuccess, data } = useMutation({
    mutationFn: (formData) => {
      const data = ApiQueries.registerUser(formData);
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

  const yesNoOptions = [
    { value: "Yes", label: "Yes" },
    { value: "No", label: "No" }
  ];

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
    <Box>
      {/* Error/Success Alerts */}
      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {error?.response?.data?.message ||
            error?.message ||
            "An error occurred during registration. Please try again."}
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
          email: "",
          password: "",
          identificationNumber: "",
          firstName: "",
          lastName: "",
          mobileNumber: "",
          confirmPassword: "",
          userType: "student",
          rsaId: "Yes",
          passportNumber: "",
          termsAccepted: false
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
            .oneOf([Yup.ref("password"), null], "Passwords must match"),
          firstName: Yup.string().required("First name required"),
          lastName: Yup.string().required("Last name required"),
          rsaId: Yup.string().required("Please select"),
          identificationNumber: Yup.string().when("rsaId", {
            is: "Yes",
            then: () =>
              Yup.string()
                .required("ID number required")
                .test(
                  "rsaId",
                  "Please provide valid Identification Number",
                  function (num) {
                    let idNumber = num?.toString();
                    var correct = true;
                    if (idNumber?.length !== 13 || !!isNaN(parseFloat(num))) {
                      correct = false;
                    }
                    var tempDate = new Date(
                      idNumber?.substring(0, 2),
                      idNumber?.substring(2, 4) - 1,
                      idNumber?.substring(4, 6)
                    );
                    if (tempDate instanceof Date) {
                      correct = true;
                    } else {
                      correct = false;
                    }
                    var tempTotal = 0;
                    var checkSum = 0;
                    var multiplier = 1;

                    for (var i = 0; i < 13; ++i) {
                      tempTotal = parseInt(idNumber?.charAt(i)) * multiplier;
                      if (tempTotal > 9) {
                        tempTotal =
                          parseInt(tempTotal.toString().charAt(0)) +
                          parseInt(tempTotal.toString().charAt(1));
                      }
                      checkSum = checkSum + tempTotal;
                      multiplier = multiplier % 2 === 0 ? 1 : 2;
                    }
                    if (checkSum % 10 !== 0) {
                      correct = false;
                    }
                    return correct;
                  }
                )
          }),
          passportNumber: Yup.string().when("rsaId", {
            is: "No",
            then: () => Yup.string().required("Passport number required")
          }),
          termsAccepted: Yup.boolean()
            .oneOf([true], "You must accept the terms and conditions")
            .required("You must accept the terms and conditions")
        })}
        onSubmit={(values) => {
          mutate(values);
        }}
      >
        {({ values, errors, touched, setFieldValue }) => (
          <Form>
            <Stack spacing={{ xs: 2.5, sm: 3 }}>
              {/* Personal Information */}
              <Box>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ mb: 2 }}
                >
                  <PersonIcon sx={{ color: "primary.main" }} />
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: "text.primary",
                      fontSize: { xs: "1.1rem", sm: "1.25rem" }
                    }}
                  >
                    Personal Information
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
                </Grid>
              </Box>

              {/* Identification */}
              <Box>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ mb: 2 }}
                >
                  <BadgeIcon sx={{ color: "primary.main" }} />
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: "text.primary",
                      fontSize: { xs: "1.1rem", sm: "1.25rem" }
                    }}
                  >
                    Identification
                  </Typography>
                </Stack>
                <Grid container spacing={{ xs: 2, sm: 3 }}>
                  <Grid item xs={12} md={6}>
                    <SelectFieldWrapper
                      name="rsaId"
                      label="Do you have RSA ID number?"
                      options={yesNoOptions}
                    />
                  </Grid>
                  {values.rsaId === "Yes" ? (
                    <Grid item xs={12} md={6}>
                      <TextFieldWrapper
                        name="identificationNumber"
                        label="ID Number"
                        fullWidth
                      />
                    </Grid>
                  ) : values.rsaId === "No" ? (
                    <Grid item xs={12} md={6}>
                      <TextFieldWrapper
                        name="passportNumber"
                        label="Passport Number"
                        fullWidth
                      />
                    </Grid>
                  ) : null}
                </Grid>
              </Box>

              {/* Account Information */}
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
                <Grid container spacing={{ xs: 2, sm: 3 }}>
                  <Grid item xs={12} md={6}>
                    <TextFieldWrapper
                      name="email"
                      label="Email Address"
                      type="email"
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextFieldWrapper
                      type="password"
                      name="password"
                      label="Password"
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextFieldWrapper
                      type="password"
                      name="confirmPassword"
                      label="Confirm Password"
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
              </Stack>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="contained"
                size="large"
                endIcon={<AppRegistrationIcon />}
                disabled={isLoading}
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
                {isLoading ? "Creating Account..." : "Create Student Account"}
              </Button>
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

export default RegisterStudent;
