import React from "react";
import {
  Dialog,
  Button,
  Stack,
  IconButton,
  Typography,
  CircularProgress,
  Box,
  Avatar,
  alpha,
  useMediaQuery
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { gradientPrimary } from "../../../theme";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import ApiQueries from "../../../apiQuries";
import AlertPopup from "../../AlertPopup";
import TextFieldWrapper from "../../form-components/TextFieldWrapper";

const defaultValues = { firstName: "", lastName: "", email: "" };

const validationSchema = Yup.object().shape({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required")
});

const AddEditAdminModal = ({
  open,
  onClose,
  initialValues,
  title,
  onAdminAdded,
  refetchAdmins,
  setAdminPagination
}) => {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  const mode =
    initialValues && (initialValues.id || initialValues.email) ? "edit" : "add";
  const headerTitle = title || (mode === "edit" ? "Edit Admin" : "Add Admin");
  const headerDescription = mode === "edit" ? "Update admin details" : "Create a new admin user";

  // Mutation for adding admin
  const addAdminMutation = useMutation({
    mutationFn: (payload) => ApiQueries.addAdmin(payload),
    onSuccess: (data) => {
      setTimeout(() => {
        onClose();
        refetchAdmins?.();
        setAdminPagination?.((prev) => ({ ...prev, page: 0 }));
        if (onAdminAdded) onAdminAdded();
      }, 1500);
    }
  });

  const handleSubmit = async (values) => {
    addAdminMutation.mutate(values);
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      fullWidth 
      maxWidth="sm"
      fullScreen={fullScreen}
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: 'hidden'
        }
      }}
    >
      {/* Modern Header with Gradient */}
      <Box
        sx={{
          background: gradientPrimary,
          color: 'white',
          p: 3
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <Avatar
            sx={{
              background: alpha('#fff', 0.2),
              color: 'white'
            }}
          >
            <PersonAddIcon />
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" fontWeight={700}>
              {headerTitle}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
              {headerDescription}
            </Typography>
          </Box>
          <IconButton
            onClick={onClose}
            disabled={addAdminMutation.isPending}
            sx={{
              color: 'white',
              background: alpha('#fff', 0.1),
              '&:hover': {
                background: alpha('#fff', 0.2)
              }
            }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>
      </Box>

      {/* Loading Overlay */}
      {addAdminMutation.isPending && (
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
              {mode === "edit" ? "Saving..." : "Creating..."}
            </Typography>
          </Stack>
        </Box>
      )}

      {/* Form Content */}
      <Box sx={{ p: 3 }}>

        <Formik
          initialValues={{ ...defaultValues, ...(initialValues || {}) }}
          validationSchema={validationSchema}
          onSubmit={(vals) => {
            handleSubmit(vals);
          }}
          enableReinitialize
        >
          {() => (
            <Form>
              <Stack spacing={2}>
                <TextFieldWrapper
                  name="firstName"
                  label="First Name"
                  disabled={addAdminMutation.isPending}
                />
                <TextFieldWrapper
                  name="lastName"
                  label="Last Name"
                  disabled={addAdminMutation.isPending}
                />
                <TextFieldWrapper
                  name="email"
                  label="Email"
                  type="email"
                  disabled={addAdminMutation.isPending}
                />
              </Stack>

              <Stack direction="row" spacing={2} justifyContent="flex-end" mt={3}>
                <Button
                  onClick={onClose}
                  variant="outlined"
                  disabled={addAdminMutation.isPending}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={addAdminMutation.isPending}
                  sx={{
                    minWidth: 120,
                    backgroundImage: gradientPrimary,
                    color: "common.white"
                  }}
                >
                  {addAdminMutation.isPending
                    ? mode === "edit"
                      ? "Saving..."
                      : "Creating..."
                    : mode === "edit"
                    ? "Save"
                    : "Create"}
                </Button>
              </Stack>
            </Form>
          )}
        </Formik>
      </Box>

      {/* Success Alert */}
      {addAdminMutation.isSuccess && (
        <AlertPopup
          open={addAdminMutation.isSuccess}
          message={addAdminMutation.data?.message || "Admin added successfully"}
          severity="success"
        />
      )}

      {/* Error Alert */}
      {addAdminMutation.isError && (
        <AlertPopup
          open={addAdminMutation.isError}
          message={
            addAdminMutation.error?.response?.data?.message ||
            "Failed to add admin"
          }
          severity="error"
        />
      )}
    </Dialog>
  );
};

export default AddEditAdminModal;
