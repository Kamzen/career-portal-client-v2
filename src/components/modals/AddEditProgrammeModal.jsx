import React, { useState, useRef, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  IconButton,
  Typography,
  CircularProgress
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import { gradientPrimary } from "../../theme";
import TextFieldWrapper from "../form-components/TextFieldWrapper";
import AlertPopup from "../AlertPopup";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";

const AddEditProgrammeModal = ({ programme, buttonProps, onSuccess }) => {
  const [open, setOpen] = useState(false);
  const closeTimerRef = useRef(null);

  const queryClient = useQueryClient();

  // Validation schema
  const validationSchema = Yup.object({
    title: Yup.string().required("Programme title is required"),
    description: Yup.string().required("Description is required"),
    duration: Yup.string().required("Duration is required")
  });

  // Initial values
  const initialValues = {
    title: programme?.title || "",
    description: programme?.description || "",
    duration: programme?.duration || ""
  };

  const createMutation = useMutation({
    mutationFn: (data) => ApiQueries.createProgramme(data),
    onSuccess: () => {
      queryClient.invalidateQueries(["programmes"]);
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
      closeTimerRef.current = setTimeout(() => {
        handleClose();
        if (onSuccess) onSuccess();
      }, 1000);
    }
  });

  const updateMutation = useMutation({
    mutationFn: (data) => ApiQueries.updateProgramme(programme.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(["programmes"]);
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
      closeTimerRef.current = setTimeout(() => {
        handleClose();
        if (onSuccess) onSuccess();
      }, 1000);
    }
  });

  const isLoading = createMutation.isLoading || updateMutation.isLoading;
  const isSuccess = createMutation.isSuccess || updateMutation.isSuccess;
  const isError = createMutation.isError || updateMutation.isError;
  const data = createMutation.data || updateMutation.data;
  const error = createMutation.error || updateMutation.error;

  const handleOpen = () => setOpen(true);

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = (values) => {
    if (programme) {
      updateMutation.mutate(values);
    } else {
      createMutation.mutate(values);
    }
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  return (
    <>
      {programme ? (
        <IconButton
          size="small"
          onClick={handleOpen}
          sx={{ color: "primary.main" }}
        >
          <EditIcon fontSize="small" />
        </IconButton>
      ) : (
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpen}
          sx={{
            backgroundImage: gradientPrimary,
            color: "#fff",
            "&:hover": { filter: "brightness(0.95)" },
            ...buttonProps?.sx
          }}
          {...buttonProps}
        >
          {buttonProps?.children || "Add Programme"}
        </Button>
      )}

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        {error && isError && (
          <AlertPopup open={true} message="Server Error" severity="error" />
        )}
        {isSuccess && data && <AlertPopup open={true} message={data.message} />}
        <DialogTitle
          sx={{
            backgroundImage: gradientPrimary,
            color: "#fff",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {programme ? "Edit Programme" : "Add New Programme"}
          </Typography>
          <IconButton onClick={handleClose} sx={{ color: "#fff" }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {() => (
            <Form>
              <DialogContent sx={{ mt: 3 }}>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <TextFieldWrapper
                    label="Programme Title"
                    name="title"
                    disabled={isLoading}
                  />

                  <TextFieldWrapper
                    label="Description"
                    name="description"
                    placeholder="Enter programme description..."
                    multiline
                    rows={6}
                    disabled={isLoading}
                  />

                  <TextFieldWrapper
                    label="Duration"
                    name="duration"
                    placeholder="e.g., 12 Months"
                    disabled={isLoading}
                  />
                </Box>
              </DialogContent>

              <DialogActions sx={{ p: 2, gap: 1 }}>
                <Button
                  onClick={handleClose}
                  variant="outlined"
                  disabled={isLoading}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={isLoading}
                  startIcon={
                    isLoading ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : null
                  }
                  sx={{
                    backgroundImage: gradientPrimary,
                    color: "#fff",
                    "&:hover": { filter: "brightness(0.95)" }
                  }}
                >
                  {isLoading
                    ? programme
                      ? "Updating..."
                      : "Creating..."
                    : programme
                      ? "Update"
                      : "Create"}
                </Button>
              </DialogActions>
            </Form>
          )}
        </Formik>
      </Dialog>
    </>
  );
};

export default AddEditProgrammeModal;
