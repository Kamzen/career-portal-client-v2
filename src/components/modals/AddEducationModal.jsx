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
  LinearProgress,
  Stack,
  Tooltip,
  Typography,
  useMediaQuery,
  Card,
  CardContent,
  Avatar
} from "@mui/material";
import AlertPopup from "../AlertPopup";
import React from "react";
import { useTheme, alpha } from "@mui/material/styles";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import { Form, Formik, FieldArray } from "formik";
import * as Yup from "yup";
import SelectFieldWrapper from "../form-components/SelectFieldWrapper";
import TextFieldWrapper from "../form-components/TextFieldWrapper";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import SchoolIcon from "@mui/icons-material/School";
import { gradientPrimary } from "../../theme";

const AddEducationModal = ({ basicEducation, userId }) => {
  const [open, setOpen] = React.useState(false);
  const [openBackDrop, setOpenBackDrop] = React.useState(false);
  const closeTimerRef = React.useRef(null);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  const queryClient = useQueryClient();

  const { mutate, isSuccess, isError, data, error, isLoading } = useMutation({
    mutationFn: (formData) => {
      if (basicEducation) {
        return ApiQueries.editBasicEducation(formData);
      } else {
        return ApiQueries.addBasicEducation(formData);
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

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const grades = [
    {
      value: "Grade 9",
      label: "Grade 9"
    },
    {
      value: "Grade 10",
      label: "Grade 10"
    },
    {
      value: "Grade 11",
      label: "Grade 11"
    },
    {
      value: "Grade 12",
      label: "Grade 12(Matric)"
    }
  ];

  const provinces = [
    {
      value: "Eastern Cape",
      label: "Eastern Cape"
    },
    {
      value: "Free State",
      label: "Free State"
    },
    {
      value: "Gauteng",
      label: "Gauteng"
    },
    {
      value: "KwaZulu-Natal",
      label: "KwaZulu-Natal"
    },
    {
      value: "Limpopo",
      label: "Limpopo"
    },
    {
      value: "Mpumalanga",
      label: "Mpumalanga"
    },
    {
      value: "Northern Cape",
      label: "Northern Cape"
    },
    {
      value: "North West",
      label: "North West"
    },
    {
      value: "Western Cape",
      label: "Western Cape"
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
      {basicEducation ? (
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
          <AlertPopup open={true} message="Server Error" severity="error" />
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
                {basicEducation
                  ? "Edit Basic Education"
                  : "Add Basic Education"}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                {basicEducation
                  ? "Update your educational information"
                  : "Add your school qualifications"}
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
                  userId: userId,
                  educationId: basicEducation?.id || "",
                  grade: basicEducation?.grade || "",
                  school: basicEducation?.school || "",
                  city: basicEducation?.city || "",
                  province: basicEducation?.province || "",
                  subjects: basicEducation?.subjects || [
                    { name: "", percentage: "" },
                    { name: "", percentage: "" },
                    { name: "", percentage: "" },
                    { name: "", percentage: "" },
                    { name: "", percentage: "" },
                    { name: "", percentage: "" }
                  ]
                }}
                validationSchema={Yup.object().shape({
                  grade: Yup.string().required("Grade required"),
                  school: Yup.string().required("School name required"),
                  city: Yup.string().required("City required"),
                  province: Yup.string().required("Province number required"),
                  subjects: Yup.array()
                    .of(
                      Yup.object().shape({
                        name: Yup.string().required("Subject name required"),
                        percentage: Yup.number()
                          .required("Percentage required")
                          .min(0, "Percentage must be at least 0")
                          .max(100, "Percentage cannot exceed 100")
                      })
                    )
                    .min(6, "At least 6 subjects are required")
                })}
                onSubmit={(values) => {
                  mutate(values);
                }}
              >
                {(formik) => {
                  return (
                    <Form>
                      <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                          <Box sx={{ mb: 2 }}>
                            <InputLabel
                              sx={{
                                mb: 1,
                                fontWeight: 600,
                                color: "text.primary"
                              }}
                            >
                              Highest Grade Passed *
                            </InputLabel>
                            <SelectFieldWrapper
                              name="grade"
                              label="Select Grade"
                              options={grades}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: 2,
                                  "&:hover fieldset": {
                                    borderColor: "primary.main"
                                  }
                                }
                              }}
                            />
                          </Box>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Box sx={{ mb: 2 }}>
                            <InputLabel
                              sx={{
                                mb: 1,
                                fontWeight: 600,
                                color: "text.primary"
                              }}
                            >
                              High School Name *
                            </InputLabel>
                            <TextFieldWrapper
                              name="school"
                              label="Enter school name"
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: 2,
                                  "&:hover fieldset": {
                                    borderColor: "primary.main"
                                  }
                                }
                              }}
                            />
                          </Box>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Box sx={{ mb: 2 }}>
                            <InputLabel
                              sx={{
                                mb: 1,
                                fontWeight: 600,
                                color: "text.primary"
                              }}
                            >
                              City *
                            </InputLabel>
                            <TextFieldWrapper
                              name="city"
                              label="Enter city"
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: 2,
                                  "&:hover fieldset": {
                                    borderColor: "primary.main"
                                  }
                                }
                              }}
                            />
                          </Box>
                        </Grid>

                        <Grid item xs={12} md={6}>
                          <Box sx={{ mb: 2 }}>
                            <InputLabel
                              sx={{
                                mb: 1,
                                fontWeight: 600,
                                color: "text.primary"
                              }}
                            >
                              Province *
                            </InputLabel>
                            <SelectFieldWrapper
                              name="province"
                              label="Select province"
                              options={provinces}
                              sx={{
                                "& .MuiOutlinedInput-root": {
                                  borderRadius: 2,
                                  "&:hover fieldset": {
                                    borderColor: "primary.main"
                                  }
                                }
                              }}
                            />
                          </Box>
                        </Grid>

                        <Grid item xs={12}>
                          <Box sx={{ mb: 2 }}>
                            <InputLabel
                              sx={{
                                mb: 1,
                                fontWeight: 600,
                                color: "text.primary"
                              }}
                            >
                              Subjects & Scores *
                            </InputLabel>
                            <FieldArray name="subjects">
                              {({ push, remove }) => (
                                <Box>
                                  {formik.values.subjects.map(
                                    (subject, index) => (
                                      <Box
                                        key={index}
                                        sx={{
                                          display: "flex",
                                          gap: 2,
                                          mb: 2,
                                          alignItems: "flex-start"
                                        }}
                                      >
                                        <Box sx={{ flex: 2 }}>
                                          <TextFieldWrapper
                                            name={`subjects.${index}.name`}
                                            label="Enter Subject Name"
                                            onChange={(e) => {
                                              const capitalized = e.target.value
                                                .split(" ")
                                                .map(
                                                  (word) =>
                                                    word
                                                      .charAt(0)
                                                      .toUpperCase() +
                                                    word.slice(1).toLowerCase()
                                                )
                                                .join(" ");
                                              formik.setFieldValue(
                                                `subjects.${index}.name`,
                                                capitalized
                                              );
                                            }}
                                            sx={{
                                              "& .MuiOutlinedInput-root": {
                                                borderRadius: 2,
                                                "&:hover fieldset": {
                                                  borderColor: "primary.main"
                                                }
                                              }
                                            }}
                                          />
                                        </Box>
                                        <Box sx={{ flex: 1 }}>
                                          <TextFieldWrapper
                                            name={`subjects.${index}.percentage`}
                                            label="Score (%)"
                                            type="number"
                                            inputProps={{ min: 0, max: 100 }}
                                            sx={{
                                              "& .MuiOutlinedInput-root": {
                                                borderRadius: 2,
                                                "&:hover fieldset": {
                                                  borderColor: "primary.main"
                                                }
                                              }
                                            }}
                                          />
                                        </Box>
                                        <IconButton
                                          onClick={() => remove(index)}
                                          disabled={
                                            formik.values.subjects.length === 6
                                          }
                                          sx={{
                                            mt: 0.5,
                                            color: "error.main",
                                            "&:hover": {
                                              backgroundColor: alpha(
                                                "#d32f2f",
                                                0.1
                                              )
                                            },
                                            "&.Mui-disabled": {
                                              color: alpha("#666", 0.3)
                                            }
                                          }}
                                        >
                                          <DeleteIcon />
                                        </IconButton>
                                      </Box>
                                    )
                                  )}
                                  <Button
                                    variant="outlined"
                                    onClick={() =>
                                      push({ name: "", percentage: "" })
                                    }
                                    startIcon={<AddIcon />}
                                    sx={{
                                      borderRadius: 2,
                                      borderStyle: "dashed",
                                      borderWidth: 2,
                                      py: 1.5,
                                      "&:hover": {
                                        borderStyle: "dashed",
                                        borderWidth: 2,
                                        background: alpha("#1976d2", 0.05)
                                      }
                                    }}
                                  >
                                    Add Another Subject
                                  </Button>
                                  {typeof formik.errors.subjects ===
                                    "string" && (
                                    <Typography
                                      variant="caption"
                                      color="error"
                                      sx={{ mt: 1, ml: 1.5, display: "block" }}
                                    >
                                      {formik.errors.subjects}
                                    </Typography>
                                  )}
                                </Box>
                              )}
                            </FieldArray>
                          </Box>
                        </Grid>

                        {/* Action Buttons */}
                        <Grid item xs={12}>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "flex-end",
                              gap: 2,
                              pt: 2,
                              borderTop: `1px solid ${alpha("#ddd", 0.3)}`
                            }}
                          >
                            <Button
                              variant="outlined"
                              onClick={handleClose}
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
                              variant="contained"
                              type="submit"
                              sx={{
                                px: 4,
                                py: 1.5,
                                borderRadius: 2,
                                background: gradientPrimary,
                                boxShadow: `0 4px 12px ${alpha(
                                  "#1976d2",
                                  0.3
                                )}`,
                                "&:hover": {
                                  background: gradientPrimary,
                                  filter: "brightness(1.05)",
                                  boxShadow: `0 6px 20px ${alpha(
                                    "#1976d2",
                                    0.4
                                  )}`
                                }
                              }}
                            >
                              {basicEducation
                                ? "Update Education"
                                : "Save Education"}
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

export default AddEducationModal;
