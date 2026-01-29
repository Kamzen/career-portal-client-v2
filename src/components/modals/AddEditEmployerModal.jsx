import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import {
  Box,
  CircularProgress,
  Grid,
  IconButton,
  Stack,
  Typography,
  Avatar
} from "@mui/material";
import { Form, Formik } from "formik";
import TextFieldWrapper from "../form-components/TextFieldWrapper";
import CloseIcon from "@mui/icons-material/Close";
import BusinessIcon from "@mui/icons-material/Business";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import AlertPopup from "../AlertPopup";
import { alpha } from "@mui/material/styles";
import { gradientPrimary } from "../../theme";

export default function AddEditEmployerModal({
  open,
  onClose,
  initialValues,
  refetchEmployers,
  setEmployerUserPagination,
  onSuccess
}) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  const handleClose = () => {
    onClose?.();
  };

  const queryClient = useQueryClient();

  const { mutate, isSuccess, error, isLoading, data, isError } = useMutation({
    mutationFn: (formData) => {
      if (initialValues?.id) {
        // Update existing employer
        return ApiQueries.updateEmployer(formData);
      } else {
        // Create new employer
        return ApiQueries.createEmployer(formData);
      }
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries(["employers"]);
      setTimeout(() => {
        onClose?.();
        refetchEmployers?.();
        setEmployerUserPagination?.((prev) => ({ ...prev, page: 0 }));
        if (onSuccess) {
          onSuccess(data);
        }
      }, 1500);
    },
    onError: (err) => {
      console.log(err);
    }
  });

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullScreen={fullScreen}
      fullWidth
      maxWidth="sm"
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
      {/* Loading Overlay */}
      {isLoading && (
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(0, 0, 0, 0.3)",
            borderRadius: "4px",
            zIndex: 1000
          }}
        >
          <Stack alignItems="center" spacing={2}>
            <CircularProgress />
            <Typography variant="body2" color="text.secondary">
              {initialValues?.id ? "Updating..." : "Creating..."}
            </Typography>
          </Stack>
        </Box>
      )}

      {/* Header */}
      <Box
        sx={{
          background: gradientPrimary,
          color: "white",
          p: 3
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <Avatar
            sx={{
              background: alpha("#fff", 0.2),
              color: "white"
            }}
          >
            <BusinessIcon />
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" fontWeight={700}>
              {initialValues?.id ? "Edit Employer" : "Add New Employer"}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              {initialValues?.id
                ? "Update employer information and details"
                : "Create a new employer profile with company details"}
            </Typography>
          </Box>
          <IconButton
            onClick={handleClose}
            disabled={isLoading}
            sx={{
              color: "white",
              background: alpha("#fff", 0.1),
              "&:hover": {
                background: alpha("#fff", 0.2)
              }
            }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>
      </Box>

      {/* Form Content */}
      <Box sx={{ p: 4, pt: 6,}}>
        <Formik
          initialValues={{
            employerId: initialValues?.id || "",
            email: initialValues?.email || ""
          }}
          validationSchema={Yup.object().shape({
            email: Yup.string()
              .email("Invalid email format")
              .required("Email is required")
          })}
          onSubmit={(values) => {
            mutate(values);
          }}
          enableReinitialize
        >
          {({ errors, values }) => {
            return (
              <Form>
                <Stack spacing={3}>
                  {/* Contact Information Section */}
                  <Box>
                    <Grid container spacing={3}>
                      <Grid item xs={12}>
                        <TextFieldWrapper
                          name="email"
                          label="Employer Email Address"
                          type="email"
                          disabled={isLoading}
                        />
                      </Grid>
                    </Grid>
                  </Box>
                </Stack>

                <Stack
                  direction="row"
                  spacing={2}
                  justifyContent="flex-end"
                  sx={{ mt: 4 }}
                >
                  <Button
                    variant="outlined"
                    onClick={handleClose}
                    sx={{
                      borderRadius: 2,
                      px: 4,
                      py: 1.5,
                      minWidth: 120
                    }}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="contained"
                    type="submit"
                    sx={{
                      borderRadius: 2,
                      px: 4,
                      py: 1.5,
                      minWidth: 160,
                      color: "#fff",
                      background: gradientPrimary,
                      "&:hover": {
                        background: gradientPrimary,
                        filter: "brightness(1.05)"
                      }
                    }}
                    disabled={isLoading}
                  >
                    {isLoading
                      ? initialValues?.id
                        ? "Updating..."
                        : "Creating..."
                      : initialValues?.id
                      ? "Update Employer"
                      : "Create Employer"}
                  </Button>
                </Stack>
              </Form>
            );
          }}
        </Formik>
      </Box>

      {/* Success Alert */}
      {isSuccess && !isError && data && (
        <AlertPopup
          open={true}
          message={
            data.message ||
            `Employer ${initialValues?.id ? "updated" : "created"} successfully`
          }
          severity="success"
        />
      )}

      {/* Error Alert */}
      {isError && error && (
        <AlertPopup
          open={true}
          message={error.response?.data?.message || "An error occurred"}
          severity="error"
        />
      )}
    </Dialog>
  );
}
