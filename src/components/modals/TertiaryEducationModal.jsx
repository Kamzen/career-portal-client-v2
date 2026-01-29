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
  Tooltip,
  Typography,
  useMediaQuery,
  Card,
  CardContent,
  Avatar,
  LinearProgress
} from "@mui/material";
import React from "react";

import CloseIcon from "@mui/icons-material/Close";
import { useTheme, alpha } from "@mui/material/styles";
import { Form, Formik } from "formik";
import SelectFieldWrapper from "../form-components/SelectFieldWrapper";
import TextFieldWrapper from "../form-components/TextFieldWrapper";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import AlertPopup from "../AlertPopup";
import * as Yup from "yup";
import YearDatePicker from "../form-components/YearDatePicker";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import SchoolIcon from "@mui/icons-material/School";
import { gradientPrimary } from "../../theme";

const TertiaryEducationModal = ({ tertiaryEducation, userId }) => {
  const [open, setOpen] = React.useState(false);
  const [openBackDrop, setOpenBackDrop] = React.useState(false);
  const closeTimerRef = React.useRef(null);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const queryClient = useQueryClient();

  const { mutate, isSuccess, isError, data, error, isLoading } = useMutation({
    mutationFn: (formData) => {
      if (tertiaryEducation) {
        return ApiQueries.editTertiaryEducation(formData);
      } else {
        return ApiQueries.addTertiaryEducation(formData);
      }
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

  const qualificationLevelOptions = [
    {
      value: "National Certificate",
      label: "National Certificate"
    },
    {
      value: "National Diploma",
      label: "National Diploma"
    },
    {
      value: "National First Degree (Min 360",
      label: "National First Degree (Min 360"
    },
    {
      value: "Post-doctoral Degree",
      label: "Post-doctoral Degree"
    },
    {
      value: "Doctoral Degree",
      label: "Doctoral Degree"
    },
    {
      value: "Masters Degree",
      label: "Masters Degree"
    },
    {
      value: "Professional Qualification",
      label: "Professional Qualification"
    },
    {
      value: "Honours Degree",
      label: "Honours Degree"
    },
    {
      value: "National Higher Diploma",
      label: "National Higher Diploma"
    },
    {
      value: "National Masters Diploma",
      label: "National Masters Diploma"
    },
    {
      value: "National Higher Certificate",
      label: "National Higher Certificate"
    },
    {
      value: "Further Diploma",
      label: "Further Diploma"
    },
    {
      value: "Post Graduate Diploma",
      label: "Post Graduate Diploma"
    },
    {
      value: "Senior Certificate",
      label: "Senior Certificate"
    },
    {
      value: "Qual at Nat Sen Cert level",
      label: "Qual at Nat Sen Cert level"
    },
    {
      value: "Apprenticeship / Trade Cert",
      label: "Apprenticeship / Trade Cert"
    },
    {
      value: "Post Grad B Degree (phasing out) e.g. B Ed",
      label: "Post Grad B Degree (phasing out) e.g. B Ed"
    },
    {
      value: "Post Diploma Diploma (phasing out)",
      label: "Post Diploma Diploma (phasing out)"
    },
    {
      value: "Post-basic Diploma [mainly applies to Nursing]",
      label: "Post-basic Diploma [mainly applies to Nursing]"
    },
    {
      value: "Further Ed and Training Cert (FETC)",
      label: "Further Ed and Training Cert (FETC)"
    },
    {
      value: "National First Degree (Min 480)",
      label: "National First Degree (Min 480)"
    },
    {
      value: "Schl below SenC: (not full qualification)",
      label: "Schl below SenC: (not full qualification)"
    },
    {
      value: "Advanced Certificate",
      label: "Advanced Certificate"
    },
    {
      value: "Advanced Diploma",
      label: "Advanced Diploma"
    },
    {
      value: "Higher Certificate",
      label: "Higher Certificate"
    },
    {
      value: "Occupational Certificate",
      label: "Occupational Certificate"
    }
  ];

  const completionStatus = [
    {
      value: "In Progress",
      label: "In Progress"
    },
    {
      value: "Pending",
      label: "Pending"
    },
    {
      value: "Completed",
      label: "Completed"
    }
  ];

  const handleBackDropClose = () => {
    setOpenBackDrop(false);
  };

  React.useEffect(() => {
    if (isLoading) {
      setOpenBackDrop(true);
    } else {
      setOpenBackDrop(false);
    }
  }, [isLoading]);

  React.useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  return (
    <div>
      {tertiaryEducation ? (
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
              <SchoolIcon />
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h5" fontWeight={700}>
                {tertiaryEducation ? "Edit Qualification" : "Add Qualification"}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                {tertiaryEducation
                  ? "Update your higher education details"
                  : "Add your tertiary education qualification"}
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
                  userId: tertiaryEducation?.userId || userId || "",
                  tertiaryEducationId: tertiaryEducation?.id || "",
                  educationLevel: tertiaryEducation?.educationLevel || "",
                  fieldOfStudy: tertiaryEducation?.fieldOfStudy || "",
                  institution: tertiaryEducation?.institution || "",
                  startYear: tertiaryEducation?.startYear || "",
                  endYear: tertiaryEducation?.endYear || "",
                  status: tertiaryEducation?.status || ""
                }}
                validationSchema={Yup.object().shape({
                  educationLevel: Yup.string().required(
                    "Qualification level required"
                  ),
                  fieldOfStudy: Yup.string().required(
                    "Field of study name required"
                  ),
                  institution: Yup.string().required("Institution required"),
                  startYear: Yup.string().required("Year started required"),
                  status: Yup.string().required("Status required"),
                  endYear: Yup.string().when("status", {
                    is: "Completed",
                    then: (schema) =>
                      Yup.date().required("Year completed Required")
                  })
                })}
                onSubmit={(values) => {
                  mutate(values);
                }}
              >
                {({ values, errors }) => {
                  return (
                    <Form>
                      <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                          <InputLabel
                            sx={{
                              mb: 1.5,
                              fontWeight: 600,
                              color: "text.primary",
                              fontSize: "0.95rem"
                            }}
                          >
                            Tertiary Education Level
                          </InputLabel>
                          <SelectFieldWrapper
                            name="educationLevel"
                            label="Select Qualification Level"
                            options={qualificationLevelOptions}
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
                        <Grid item xs={12} md={6}>
                          <InputLabel
                            sx={{
                              mb: 1.5,
                              fontWeight: 600,
                              color: "text.primary",
                              fontSize: "0.95rem"
                            }}
                          >
                            Field Of Study
                          </InputLabel>
                          <TextFieldWrapper
                            name="fieldOfStudy"
                            label="Field Of Study"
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
                        <Grid item xs={12} md={6}>
                          <InputLabel
                            sx={{
                              mb: 1.5,
                              fontWeight: 600,
                              color: "text.primary",
                              fontSize: "0.95rem"
                            }}
                          >
                            Institution
                          </InputLabel>
                          <TextFieldWrapper
                            name="institution"
                            label="Institution"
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

                        <Grid item xs={12} md={6}>
                          <InputLabel
                            sx={{
                              mb: 1.5,
                              fontWeight: 600,
                              color: "text.primary",
                              fontSize: "0.95rem"
                            }}
                          >
                            Start Year
                          </InputLabel>
                          <YearDatePicker
                            name="startYear"
                            label="Year Started"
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
                        <Grid item xs={12} md={6}>
                          <InputLabel
                            sx={{
                              mb: 1.5,
                              fontWeight: 600,
                              color: "text.primary",
                              fontSize: "0.95rem"
                            }}
                          >
                            Status
                          </InputLabel>
                          <SelectFieldWrapper
                            name="status"
                            label="Status"
                            options={completionStatus}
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
                        {values.status === "Completed" && (
                          <Grid item xs={12} md={6}>
                            <InputLabel
                              sx={{
                                mb: 1.5,
                                fontWeight: 600,
                                color: "text.primary",
                                fontSize: "0.95rem"
                              }}
                            >
                              End Year
                            </InputLabel>
                            <YearDatePicker
                              name="endYear"
                              label="Year Completed"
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
                        )}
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
                              ) : tertiaryEducation ? (
                                "Update Qualification"
                              ) : (
                                "Add Qualification"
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

export default TertiaryEducationModal;
