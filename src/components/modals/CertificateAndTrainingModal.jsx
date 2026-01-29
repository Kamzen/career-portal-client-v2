import {
  Backdrop,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  Grid,
  IconButton,
  InputLabel,
  Stack,
  TextField,
  Tooltip,
  Typography,
  useMediaQuery,
  Card,
  CardContent,
  Avatar,
  LinearProgress,
  alpha
} from "@mui/material";
import TextFieldWrapper from "../form-components/TextFieldWrapper";
import { Field, Form, Formik } from "formik";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useState, useRef } from "react";
import { useTheme } from "@mui/material/styles";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import { gradientPrimary } from "../../theme";
import YearDatePicker from "../form-components/YearDatePicker";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import * as Yup from "yup";
import AlertPopup from "../AlertPopup";

const CertificateAndTrainingModal = ({ userId, certificate, children }) => {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  const [openBackDrop, setOpenBackDrop] = useState(false);
  const closeTimerRef = useRef(null);

  const queryClient = useQueryClient();

  const { mutate, error, isError, isSuccess, data, isLoading } = useMutation({
    mutationFn: async (formData) => {
      return certificate
        ? await ApiQueries.editCertification(formData)
        : await ApiQueries.addCertification(formData);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries(["userInfo"]);
      setOpenBackDrop(false);
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
      closeTimerRef.current = setTimeout(() => {
        handleClose();
      }, 1000);
    },
    onError: (err) => {
      setOpenBackDrop(false);
    }
  });

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleBackDropClose = () => {
    setOpenBackDrop(false);
  };

  useEffect(() => {
    if (isLoading) {
      setOpenBackDrop(true);
    } else {
      setOpenBackDrop(false);
    }
  }, [isLoading]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  return (
    <div>
      {children ? (
        <div onClick={handleClickOpen}>{children}</div>
      ) : certificate ? (
        <Tooltip title="Edit">
          <IconButton
            onClick={handleClickOpen}
            sx={{
              backgroundColor: "primary.main",
              color: "#FFFFFF",
              "&:hover": {
                backgroundColor: "primary.light",
                color: "#FFFFFF",
                fontWeight: "bolder"
              }
            }}
          >
            <EditIcon />
          </IconButton>
        </Tooltip>
      ) : (
        <Tooltip title="Add">
          <IconButton
            onClick={handleClickOpen}
            color="inherit"
            sx={{
              backgroundColor: "primary.main",
              color: "#FFFFFF",
              "&:hover": {
                backgroundColor: "primary.light",
                color: "#FFFFFF",
                fontWeight: "bolder"
              }
            }}
          >
            <AddIcon />
          </IconButton>
        </Tooltip>
      )}

      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        PaperProps={{
          sx: {
            borderRadius: 3,
            overflow: "hidden"
          }
        }}
      >
        {error && isError && (
          <AlertPopup
            open={true}
            message={error?.response?.data?.message || "Internal server error"}
            severity="error"
          />
        )}
        {isSuccess && data && <AlertPopup open={true} message={data.message} />}

        {/* Modern Header with Gradient */}
        <Box
          sx={{
            background: gradientPrimary,
            color: "white",
            p: 3,
            position: "relative"
          }}
        >
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar
              sx={{
                background: alpha("#fff", 0.2),
                color: "white"
              }}
            >
              <WorkspacePremiumIcon />
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h5" fontWeight={700}>
                {certificate ? "Edit Certification" : "Add Certification"}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                {certificate
                  ? "Update your certification details"
                  : "Add a new certificate or training to your profile"}
              </Typography>
            </Box>
            <IconButton
              onClick={handleClose}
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

          {/* Loading Progress */}
          {isLoading && (
            <LinearProgress
              sx={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                "& .MuiLinearProgress-bar": {
                  backgroundColor: "white"
                }
              }}
            />
          )}
        </Box>

        <DialogContent sx={{ p: 0 }}>
          <Card sx={{ borderRadius: 0, boxShadow: "none" }}>
            <CardContent sx={{ p: 4 }}>
              <Formik
                initialValues={{
                  userId: certificate?.userId || userId || "",
                  certificateId: certificate?.id || "",
                  course: certificate?.course || "",
                  year: certificate?.year || "",
                  certificateFile: certificate?.certificateFileName || ""
                }}
                onSubmit={(values) => {
                  const formData = new FormData();
                  for (const [key, value] of Object.entries(values)) {
                    formData.append(key, value);
                  }

                  mutate(formData);
                }}
                validationSchema={Yup.object().shape({
                  course: Yup.string().required("Course required"),
                  year: Yup.string().required("Year completed required")
                })}
                enableReinitialize
              >
                {({ errors }) => {
                  // console.log(errors)
                  return (
                    <Form>
                      <Grid container spacing={3}>
                        <Grid item xs={12}>
                          <InputLabel
                            sx={{
                              mb: 1.5,
                              fontWeight: 600,
                              color: "text.primary",
                              fontSize: "0.95rem"
                            }}
                          >
                            Course/Certification Name
                          </InputLabel>
                          <TextFieldWrapper
                            name="course"
                            label="Enter the name of your certification or course"
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                borderRadius: 2,
                                "&:hover": {
                                  "& .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "primary.main"
                                  }
                                }
                              }
                            }}
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <InputLabel
                            sx={{
                              mb: 1.5,
                              fontWeight: 600,
                              color: "text.primary",
                              fontSize: "0.95rem"
                            }}
                          >
                            Year Completed
                          </InputLabel>
                          <YearDatePicker
                            name="year"
                            label="Year of completion"
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                borderRadius: 2,
                                "&:hover": {
                                  "& .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "primary.main"
                                  }
                                }
                              }
                            }}
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <InputLabel
                            sx={{
                              mb: 1.5,
                              fontWeight: 600,
                              color: "text.primary",
                              fontSize: "0.95rem"
                            }}
                          >
                            Certificate File (Optional)
                          </InputLabel>
                          <Field name="certificateFile">
                            {({ field, form, meta }) => (
                              <TextField
                                type="file"
                                label="Upload Certificate"
                                InputLabelProps={{
                                  shrink: true
                                }}
                                inputProps={{
                                  accept: ".pdf,.jpg,.jpeg,.png,.doc,.docx"
                                }}
                                error={meta.touched && meta.error}
                                helperText={
                                  meta.touched && meta.error
                                    ? meta.error
                                    : "Accepted formats: PDF, Images, Word documents"
                                }
                                fullWidth
                                sx={{
                                  "& .MuiOutlinedInput-root": {
                                    borderRadius: 2,
                                    "&:hover": {
                                      "& .MuiOutlinedInput-notchedOutline": {
                                        borderColor: "primary.main"
                                      }
                                    }
                                  }
                                }}
                                onChange={(event) => {
                                  form.setFieldValue(
                                    field.name,
                                    event.currentTarget.files[0]
                                  );
                                }}
                              />
                            )}
                          </Field>
                        </Grid>
                        <Grid item xs={12}>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "flex-end",
                              gap: 2,
                              pt: 3,
                              borderTop: "1px solid",
                              borderColor: "divider",
                              mt: 2
                            }}
                          >
                            <Button
                              variant="outlined"
                              onClick={handleClose}
                              sx={{
                                borderRadius: 2,
                                px: 4,
                                py: 1.2,
                                fontWeight: 600,
                                borderColor: alpha("#000", 0.23),
                                color: "text.secondary",
                                "&:hover": {
                                  borderColor: "primary.main",
                                  color: "primary.main",
                                  backgroundColor: alpha("#1976d2", 0.04)
                                }
                              }}
                            >
                              Cancel
                            </Button>
                            <Button
                              variant="contained"
                              type="submit"
                              disabled={isLoading}
                              sx={{
                                borderRadius: 2,
                                px: 4,
                                py: 1.2,
                                fontWeight: 700,
                                background: gradientPrimary,
                                textTransform: "none",
                                boxShadow: "0 4px 12px rgba(25, 118, 210, 0.4)",
                                "&:hover": {
                                  background: gradientPrimary,
                                  boxShadow:
                                    "0 6px 20px rgba(25, 118, 210, 0.5)",
                                  transform: "translateY(-1px)"
                                },
                                "&:disabled": {
                                  background: alpha("#000", 0.12),
                                  color: alpha("#000", 0.26)
                                }
                              }}
                            >
                              {isLoading ? (
                                <CircularProgress size={20} color="inherit" />
                              ) : certificate ? (
                                "Update Certificate"
                              ) : (
                                "Add Certificate"
                              )}
                            </Button>
                          </Box>
                        </Grid>
                        <Backdrop
                          sx={{
                            color: "#fff",
                            pointerEvents: "none",
                            zIndex: (theme) => theme.zIndex.drawer + 1,
                            borderWidth: 4,
                            borderColor: "primary.main",
                            borderStyle: "solid"
                          }}
                          open={openBackDrop}
                          onClick={handleBackDropClose}
                        >
                          <CircularProgress color="primary" />
                        </Backdrop>
                      </Grid>
                    </Form>
                  );
                }}
              </Formik>
            </CardContent>
          </Card>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CertificateAndTrainingModal;
