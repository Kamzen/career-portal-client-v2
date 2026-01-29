import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  IconButton,
  Typography,
  CircularProgress,
  FormControlLabel,
  Switch
} from "@mui/material";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import CloseIcon from "@mui/icons-material/Close";
import DescriptionIcon from "@mui/icons-material/Description";
import TextFieldWrapper from "../form-components/TextFieldWrapper";
import { gradientPrimary } from "../../theme";

const AddEditDocumentModal = ({
  open,
  onClose,
  onSave,
  document = null,
  isLoading = false
}) => {
  const initialValues = {
    documentName: document?.documentName || "",
    description: document?.description || "",
    isRequired: document?.isRequired ?? true
  };

  const validationSchema = Yup.object({
    documentName: Yup.string()
      .required("Document name is required")
      .min(3, "Document name must be at least 3 characters")
      .max(100, "Document name must not exceed 100 characters"),
    description: Yup.string().max(
      500,
      "Description must not exceed 500 characters"
    ),
    isRequired: Yup.boolean()
  });

  const handleSubmit = (values) => {
    onSave(values);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 }
      }}
    >
      <DialogTitle
        sx={{
          backgroundImage: gradientPrimary,
          color: "common.white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <DescriptionIcon />
          <Typography variant="h6" fontWeight={700}>
            {document ? "Edit Document" : "Add Document"}
          </Typography>
        </Box>
        <IconButton
          onClick={onClose}
          size="small"
          sx={{ color: "common.white" }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ values, setFieldValue }) => (
          <Form>
            <DialogContent sx={{ mt: 3 }}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                <TextFieldWrapper
                  name="documentName"
                  label="Document Name"
                  placeholder="e.g., Proof of Address, Police Clearance Certificate"
                  fullWidth
                  helperText="Enter the name of the document applicants must provide"
                />

                <TextFieldWrapper
                  name="description"
                  label="Description (Optional)"
                  placeholder="Provide additional details about this document"
                  fullWidth
                  multiline
                  rows={3}
                  helperText="Add any specific instructions or requirements for this document"
                />

                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    border: (theme) => `1px solid ${theme.palette.divider}`,
                    bgcolor: (theme) => theme.palette.action.hover
                  }}
                >
                  <FormControlLabel
                    control={
                      <Switch
                        checked={values.isRequired}
                        onChange={(e) =>
                          setFieldValue("isRequired", e.target.checked)
                        }
                        color="primary"
                      />
                    }
                    label={
                      <Box>
                        <Typography variant="body2" fontWeight={600}>
                          Required Document
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {values.isRequired
                            ? "Applicants must submit this document"
                            : "This document is optional for applicants"}
                        </Typography>
                      </Box>
                    }
                  />
                </Box>
              </Box>
            </DialogContent>

            <DialogActions sx={{ p: 2, gap: 1 }}>
              <Button onClick={onClose} variant="outlined" disabled={isLoading}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={isLoading}
                startIcon={isLoading ? <CircularProgress size={20} /> : null}
                sx={{
                  backgroundImage: gradientPrimary,
                  color: "common.white",
                  "&:hover": {
                    filter: "brightness(0.95)"
                  }
                }}
              >
                {isLoading
                  ? "Saving..."
                  : document
                    ? "Update Document"
                    : "Add Document"}
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  );
};

export default AddEditDocumentModal;
