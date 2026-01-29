import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  Box,
  IconButton,
  Typography,
  CircularProgress,
  Grid,
  Stack,
  Avatar,
  LinearProgress,
  Backdrop
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import { gradientPrimary } from "../../theme";
import RichTextEditor from "../form-components/RichTextEditor";
import TextFieldWrapper from "../form-components/TextFieldWrapper";
import SelectFieldWrapper from "../form-components/SelectFieldWrapper";
import AlertPopup from "../AlertPopup";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import { alpha } from "@mui/material/styles";

const AddEditProgrammeWindowModal = ({ programmeWindow, onSuccess }) => {
  const [open, setOpen] = useState(false);
  const [openBackDrop, setOpenBackDrop] = useState(false);

  const queryClient = useQueryClient();

  // Fetch programmes for dropdown
  const { data: programmesData } = useQuery({
    queryKey: ["programmes"],
    queryFn: () => ApiQueries.getAllProgrammes(1, 100),
    enabled: open
  });

  const programmes = programmesData?.programmes?.programmes || [];
  const programmeOptions = programmes.map((p) => ({
    value: p.id,
    label: p.title
  }));

  // Validation schema
  const validationSchema = Yup.object({
    programmeId: Yup.string().required("Programme is required"),
    programmeWindowName: Yup.string()
      .required("Programme window name is required")
      .min(10, "Programme window name must be at least 10 characters")
      .max(100, "Programme window name must not exceed 100 characters")
      .test(
        "year-first",
        "Programme window name must start with a year (e.g., '2025 Finance Bursary')",
        (value) => {
          if (!value) return false;
          // Check if the first word is a 4-digit year (2000-2099)
          const firstWord = value.trim().split(/\s+/)[0];
          return /^20\d{2}$/.test(firstWord);
        }
      )
      .test(
        "has-programme-name",
        "Programme window name must include the programme name after the year",
        (value) => {
          if (!value) return false;
          // Check for at least 2 words (Year + Programme Name)
          const words = value.trim().split(/\s+/);
          return words.length >= 2;
        }
      ),
    description: Yup.string()
      .required("Description is required")
      .test("not-empty-html", "Description is required", (value) => {
        if (!value) return false;
        const strippedValue = value.replace(/<[^>]*>/g, "").trim();
        return strippedValue.length > 0;
      }),
    openDate: Yup.date()
      .required("Open date is required")
      .nullable()
      .typeError("Please enter a valid date"),
    closeDate: Yup.date()
      .required("Close date is required")
      .nullable()
      .typeError("Please enter a valid date")
      .min(Yup.ref("openDate"), "Close date must be after open date")
  });

  // Initial values
  const initialValues = {
    programmeId: programmeWindow?.programme?.id || "",
    programmeWindowName: programmeWindow?.programmeWindowName || "",
    description: programmeWindow?.description || "",
    openDate: programmeWindow?.openDate
      ? new Date(programmeWindow.openDate).toISOString().split("T")[0]
      : "",
    closeDate: programmeWindow?.closeDate
      ? new Date(programmeWindow.closeDate).toISOString().split("T")[0]
      : ""
  };

  const { mutate, isSuccess, isError, data, error, isLoading } = useMutation({
    mutationFn: (formData) => {
      if (programmeWindow) {
        return ApiQueries.updateProgrammeWindow(programmeWindow.id, formData);
      } else {
        return ApiQueries.createProgrammeWindow(formData);
      }
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries(["programmeWindows"]);
      setOpenBackDrop(false);
      handleClose();
      if (onSuccess) onSuccess(data);
    },
    onError: (err) => {
      setOpenBackDrop(false);
      console.log(err);
    }
  });

  const handleOpen = () => setOpen(true);

  const handleClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    if (isLoading) {
      setOpenBackDrop(true);
    } else {
      setOpenBackDrop(false);
    }
  }, [isLoading]);

  return (
    <>
      {programmeWindow ? (
        <Button
          size="small"
          onClick={handleOpen}
          startIcon={<EditIcon fontSize="small" />}
          variant="outlined"
          color="warning"
        >
          Edit Window
        </Button>
      ) : (
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpen}
          sx={{
            backgroundImage: gradientPrimary,
            color: "common.white",
            "&:hover": { filter: "brightness(0.95)" }
          }}
        >
          Add Programme Window
        </Button>
      )}

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        {error && isError && (
          <AlertPopup open={true} message="Server Error" severity="error" />
        )}
        {isSuccess && data && <AlertPopup open={true} message={data.message} />}
        {/* Header */}
        <Box
          sx={{
            background: gradientPrimary,
            color: "common.white",
            p: 3,
            position: "relative"
          }}
        >
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar
              sx={{
                background: (theme) => alpha(theme.palette.common.white, 0.2),
                color: "common.white"
              }}
            >
              <EventAvailableIcon />
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h5" fontWeight={700}>
                {programmeWindow
                  ? "Edit Programme Window"
                  : "Add New Programme Window"}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                {programmeWindow
                  ? "Update programme window details"
                  : "Create a new opportunity window"}
              </Typography>
            </Box>
            <IconButton
              onClick={handleClose}
              sx={{
                color: "common.white",
                background: (theme) => alpha(theme.palette.common.white, 0.1),
                "&:hover": {
                  background: (theme) => alpha(theme.palette.common.white, 0.2)
                }
              }}
            >
              <CloseIcon />
            </IconButton>
          </Stack>

          {/* Loading Progress */}
          {isLoading && (
            <LinearProgress
              sx={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                "& .MuiLinearProgress-bar": {
                  backgroundColor: "common.white"
                }
              }}
            />
          )}
        </Box>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values) => mutate(values)}
          enableReinitialize
        >
          {({ values, setFieldValue, setFieldTouched, errors, touched }) => (
            <Form>
              <DialogContent sx={{ p: 4 }}>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <SelectFieldWrapper
                      name="programmeId"
                      label="Programme"
                      options={programmeOptions}
                      required
                      disabled={isLoading}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextFieldWrapper
                      label="Programme Window Name"
                      name="programmeWindowName"
                      placeholder="e.g., 2025 Finance Bursary Intake"
                      required
                      disabled={isLoading}
                      helperText="Example: 2025 Finance Bursary, Q1 2025 Learnership"
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <RichTextEditor
                      label="Description"
                      value={values.description}
                      onChange={(html) => {
                        setFieldValue("description", html);
                        setFieldTouched("description", true);
                      }}
                      placeholder="Enter programme window description..."
                      minHeight={200}
                      error={touched.description && !!errors.description}
                      helperText={touched.description && errors.description}
                      disabled={isLoading}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextFieldWrapper
                      label="Open Date"
                      name="openDate"
                      type="date"
                      required
                      disabled={isLoading}
                      InputLabelProps={{
                        shrink: true
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextFieldWrapper
                      label="Close Date"
                      name="closeDate"
                      type="date"
                      required
                      disabled={isLoading}
                      InputLabelProps={{
                        shrink: true
                      }}
                    />
                  </Grid>
                </Grid>
              </DialogContent>

              <DialogActions
                sx={{
                  p: 3,
                  pt: 2,
                  borderTop: `1px solid ${alpha("#ddd", 0.3)}`
                }}
              >
                <Button
                  onClick={handleClose}
                  variant="outlined"
                  disabled={isLoading}
                  sx={{
                    px: 3,
                    py: 1.5,
                    borderRadius: 2,
                    borderColor: alpha("#666", 0.3),
                    color: "text.secondary",
                    "&:hover": {
                      borderColor: "primary.main",
                      background: alpha("#f5f5f5", 0.5)
                    }
                  }}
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
                    px: 4,
                    py: 1.5,
                    borderRadius: 2,
                    background: gradientPrimary,
                    boxShadow: `0 4px 12px ${alpha("#1976d2", 0.3)}`,
                    "&:hover": {
                      background: gradientPrimary,
                      filter: "brightness(1.05)",
                      boxShadow: `0 6px 20px ${alpha("#1976d2", 0.4)}`
                    }
                  }}
                >
                  {isLoading
                    ? programmeWindow
                      ? "Updating..."
                      : "Creating..."
                    : programmeWindow
                      ? "Update Window"
                      : "Create Window"}
                </Button>
              </DialogActions>
            </Form>
          )}
        </Formik>
      </Dialog>

      <Backdrop
        sx={{
          color: "common.white",
          pointerEvents: "none",
          zIndex: (theme) => theme.zIndex.drawer + 1
        }}
        open={openBackDrop}
      >
        <CircularProgress color="primary" />
      </Backdrop>
    </>
  );
};

export default AddEditProgrammeWindowModal;
