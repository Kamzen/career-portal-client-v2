import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  IconButton,
  Alert,
  CircularProgress,
  Stack
} from "@mui/material";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import CloseIcon from "@mui/icons-material/Close";
import CancelIcon from "@mui/icons-material/Cancel";
import { alpha } from "@mui/material/styles";
import TextFieldWrapper from "../form-components/TextFieldWrapper";

const RejectEmployerModal = ({
  open,
  onClose,
  onConfirm,
  isLoading,
  employer,
  employerInfo
}) => {
  const initialValues = {
    comment: ""
  };

  const validationSchema = Yup.object({
    comment: Yup.string()
      .required("Comment is required")
      .min(10, "Comment must be at least 10 characters")
  });

  const handleSubmit = (values, { resetForm }) => {
    onConfirm(values.comment);
    resetForm();
  };

  const handleClose = (resetForm) => {
    if (resetForm) {
      resetForm();
    }
    onClose();
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {({ resetForm, isValid, dirty, handleSubmit: formikHandleSubmit }) => (
        <Dialog
          open={open}
          onClose={() => handleClose(resetForm)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 2,
              maxWidth: 500
            }
          }}
        >
          <Form onSubmit={formikHandleSubmit}>
            <DialogTitle
              sx={{
                background: (theme) =>
                  `linear-gradient(135deg, ${theme.palette.error.dark}, ${theme.palette.error.main})`,
                color: "common.white",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                py: 2,
                px: 3
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2}>
                <CancelIcon sx={{ fontSize: 32 }} />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Reject Employer
                </Typography>
              </Stack>
              <IconButton
                onClick={() => handleClose(resetForm)}
                disabled={isLoading}
                sx={{
                  color: "common.white",
                  "&:hover": {
                    backgroundColor: (theme) =>
                      alpha(theme.palette.common.white, 0.1)
                  }
                }}
              >
                <CloseIcon />
              </IconButton>
            </DialogTitle>

            <DialogContent sx={{ mt: 3, pb: 2 }}>
              <Alert severity="error" sx={{ mb: 3 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  You are about to reject this employer
                </Typography>
                <Typography variant="caption">
                  The employer will be notified of the rejection and will be
                  able to reapply.
                </Typography>
              </Alert>

              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="subtitle2"
                  color="text.secondary"
                  sx={{ mb: 1, fontWeight: 600 }}
                >
                  Employer Details
                </Typography>
                <Box
                  sx={{
                    p: 2,
                    bgcolor: (theme) => alpha(theme.palette.error.main, 0.05),
                    borderRadius: 1,
                    border: 1,
                    borderColor: "error.light"
                  }}
                >
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {employerInfo?.companyName ||
                      employer?.companyName ||
                      "N/A"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    <b>Industry:</b> {employerInfo?.industry || "N/A"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    <b>Company Size:</b> {employerInfo?.companySize || "N/A"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    <b>Registration Number:</b>{" "}
                    {employerInfo?.registrationNumber || "N/A"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    <b>Contact Person:</b> {employer?.firstName}{" "}
                    {employer?.lastName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    <b>Email:</b> {employer?.email}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    <b>Phone:</b> {employerInfo?.contactNumber || "N/A"}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ mb: 3 }}>
                <TextFieldWrapper
                  name="comment"
                  label="Comment for Rejection"
                  multiline
                  rows={4}
                  placeholder="Please provide a clear comment for rejecting this employer. This will help them understand what needs to be corrected."
                  disabled={isLoading}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "&:hover fieldset": {
                        borderColor: "error.main"
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "error.main"
                      }
                    }
                  }}
                />
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ mt: 0.5, display: "block" }}
                >
                  The employer will receive this comment via email notification
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    mb: 1.5,
                    fontWeight: 600,
                    display: "flex",
                    alignItems: "center",
                    gap: 1
                  }}
                >
                  <CancelIcon fontSize="small" color="error" />
                  What happens after rejection?
                </Typography>
                <Box component="ul" sx={{ pl: 3, m: 0 }}>
                  <Typography
                    component="li"
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1 }}
                  >
                    The employer's application will be marked as "Rejected"
                  </Typography>
                  <Typography
                    component="li"
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1 }}
                  >
                    The employer will be notified with your rejection comment
                  </Typography>
                  <Typography
                    component="li"
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1 }}
                  >
                    The employer can reapply after making corrections
                  </Typography>
                  <Typography
                    component="li"
                    variant="body2"
                    color="text.secondary"
                  >
                    The employer will not have access to the portal until
                    approved
                  </Typography>
                </Box>
              </Box>

              <Alert severity="warning" sx={{ mt: 2 }}>
                <Typography variant="caption">
                  Please provide a clear and constructive comment to help the
                  employer improve their application.
                </Typography>
              </Alert>
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 3 }}>
              <Button
                onClick={() => handleClose(resetForm)}
                disabled={isLoading}
                variant="outlined"
                sx={{ minWidth: 100 }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading || !isValid}
                variant="contained"
                color="error"
                startIcon={
                  isLoading ? (
                    <CircularProgress size={20} color="inherit" />
                  ) : (
                    <CancelIcon />
                  )
                }
                sx={{ minWidth: 150 }}
              >
                {isLoading ? "Rejecting..." : "Reject Employer"}
              </Button>
            </DialogActions>
          </Form>
        </Dialog>
      )}
    </Formik>
  );
};

export default RejectEmployerModal;
