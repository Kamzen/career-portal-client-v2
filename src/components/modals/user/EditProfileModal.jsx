import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  IconButton,
  Avatar,
  Stack,
  Typography,
  useMediaQuery,
  Grid
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { alpha } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import PersonIcon from "@mui/icons-material/Person";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import TextFieldWrapper from "../../form-components/TextFieldWrapper";
import SelectFieldWrapper from "../../form-components/SelectFieldWrapper";
import { gradientPrimary } from "../../../theme";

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

const companySizes = [
  { value: "Small", label: "Small" },
  { value: "Medium", label: "Medium" },
  { value: "Large", label: "Large" },
  { value: "Enterprise", label: "Enterprise" }
];

const validationSchema = Yup.object({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  companyName: Yup.string().when("userType", {
    is: (val) => val === "employer" || val === "admin",
    then: (schema) => schema.required("Company name is required"),
    otherwise: (schema) => schema.notRequired()
  }),
  contactNumber: Yup.string(),
  industry: Yup.string(),
  companySize: Yup.string(),
  website: Yup.string().url("Invalid URL format")
});

const EditProfileModal = ({ open, onClose, initialValues, onSubmit }) => {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  const handleSubmit = (values, { setSubmitting }) => {
    onSubmit(values);
    setSubmitting(false);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      fullScreen={fullScreen}
      PaperProps={{
        sx: {
          borderRadius: 4,
          backdropFilter: "blur(20px)"
        }
      }}
      sx={{
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
        paddingLeft: "env(safe-area-inset-left)",
        paddingRight: "env(safe-area-inset-right)"
      }}
    >
      <DialogTitle
        sx={{
          p: 4,
          pb: 2,
          background: gradientPrimary,
          color: "white",
          position: "relative"
        }}
      >
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 16,
            top: 16,
            color: "white",
            "&:hover": {
              background: alpha("#fff", 0.1)
            }
          }}
        >
          <CloseIcon />
        </IconButton>

        <Stack direction="row" alignItems="center" spacing={2}>
          <Avatar
            sx={{
              width: 56,
              height: 56,
              background: alpha("#fff", 0.2),
              color: "white"
            }}
          >
            <PersonIcon sx={{ fontSize: 28 }} />
          </Avatar>
          <Box>
            <Typography variant="h5" fontWeight={700} sx={{ mb: 0.5 }}>
              Edit Profile
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Update your personal and professional information
            </Typography>
          </Box>
        </Stack>
      </DialogTitle>

      <Formik
        initialValues={{
          firstName: initialValues?.firstName || "",
          lastName: initialValues?.lastName || "",
          email: initialValues?.email || "",
          companyName: initialValues?.employerInformation?.companyName || "",
          contactNumber:
            initialValues?.employerInformation?.contactNumber || "",
          industry: initialValues?.employerInformation?.industry || "",
          companySize: initialValues?.employerInformation?.companySize || "",
          website: initialValues?.employerInformation?.website || ""
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ isSubmitting }) => (
          <Form>
            <DialogContent dividers>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {/* Personal Information */}
                <Box>
                  <Box sx={{ mb: 2, fontWeight: 600 }}>
                    Personal Information
                  </Box>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextFieldWrapper name="firstName" label="First Name" />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextFieldWrapper name="lastName" label="Last Name" />
                    </Grid>
                    <Grid item xs={12}>
                      <TextFieldWrapper
                        name="email"
                        label="Email"
                        type="email"
                      />
                    </Grid>
                  </Grid>
                </Box>

                {/* Company Information */}
                {(initialValues?.userType === "employer" ||
                  initialValues?.userType === "admin") && (
                  <Box>
                    <Box sx={{ mb: 2, fontWeight: 600 }}>
                      Company Information
                    </Box>
                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <TextFieldWrapper
                          name="companyName"
                          label="Company Name"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextFieldWrapper
                          name="contactNumber"
                          label="Contact Number"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <SelectFieldWrapper
                          name="industry"
                          label="Select Industry"
                          options={industries}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <SelectFieldWrapper
                          name="companySize"
                          label="Select Company Size"
                          options={companySizes}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextFieldWrapper name="website" label="Website" />
                      </Grid>
                    </Grid>
                  </Box>
                )}
              </Box>
            </DialogContent>

            <DialogActions sx={{ p: 2.5 }}>
              <Button onClick={onClose} variant="outlined">
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={isSubmitting}
                sx={{
                  backgroundImage: gradientPrimary,
                  color: "#fff",
                  "&:hover": { filter: "brightness(0.95)" }
                }}
              >
                Save Changes
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  );
};

export default EditProfileModal;
