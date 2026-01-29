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
  useTheme,
  Card,
  CardContent,
  Avatar,
  LinearProgress,
  alpha
} from "@mui/material";
import React, { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { Form, Formik } from "formik";
import TextFieldWrapper from "../form-components/TextFieldWrapper";
import SelectFieldWrapper from "../form-components/SelectFieldWrapper";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import * as Yup from "yup";
import AlertPopup from "../AlertPopup";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import WorkIcon from "@mui/icons-material/Work";
import { gradientPrimary } from "../../theme";

const ProfessionalsSkillsModal = ({ skill, userId }) => {
  const [open, setOpen] = useState(false);
  const [openBackDrop, setOpenBackDrop] = React.useState(false);
  const closeTimerRef = React.useRef(null);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  const queryClient = useQueryClient();

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const { mutate, error, isError, isSuccess, data, isLoading } = useMutation({
    mutationFn: (formData) => {
      return ApiQueries.addProfessionalSkill(formData);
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
      {skill ? (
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
              <WorkIcon />
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h5" fontWeight={700}>
                {skill ? "Edit Professional Skill" : "Add Professional Skill"}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                {skill
                  ? "Update your skill and proficiency level"
                  : "Add a new skill to your profile"}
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
                  userId: userId || "",
                  skill: "",
                  skillLevel: ""
                }}
                validationSchema={Yup.object().shape({
                  skill: Yup.string().required("Please enter skill"),
                  skillLevel: Yup.string().required("Please select skill level")
                })}
                onSubmit={(values, formik) => {
                  mutate(values);
                }}
              >
                {(formik) => {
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
                            Skill Name
                          </InputLabel>
                          <TextFieldWrapper
                            name="skill"
                            label="Enter your skill (e.g., JavaScript, Leadership, etc.)"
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
                            Proficiency Level
                          </InputLabel>
                          <SelectFieldWrapper
                            name="skillLevel"
                            label="Select your skill level"
                            options={[
                              {
                                value: "Beginner",
                                label: "Beginner - Just getting started"
                              },
                              {
                                value: "Intermediate",
                                label: "Intermediate - Comfortable and capable"
                              },
                              {
                                value: "Expert",
                                label: "Expert - Highly skilled and experienced"
                              }
                            ]}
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
                              ) : skill ? (
                                "Update Skill"
                              ) : (
                                "Add Skill"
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

export default ProfessionalsSkillsModal;
