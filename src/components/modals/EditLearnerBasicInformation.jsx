import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import {
  Backdrop,
  Box,
  CircularProgress,
  Grid,
  IconButton,
  LinearProgress,
  Stack,
  Typography,
  Avatar
} from "@mui/material";
import { Form, Formik } from "formik";
import TextFieldWrapper from "../form-components/TextFieldWrapper";
import SelectFieldWrapper from "../form-components/SelectFieldWrapper";
import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";
import PersonIcon from "@mui/icons-material/Person";

import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import AlertPopup from "../AlertPopup";
import { alpha } from "@mui/material/styles";
import { gradientPrimary } from "../../theme";

export default function EditLearnerBasicInformation({ userInfo }) {
  const [open, setOpen] = React.useState(false);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  const [openBackDrop, setOpenBackDrop] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const queryClient = useQueryClient();

  const { mutate, isSuccess, error, isLoading, data, isError } = useMutation({
    mutationFn: (formData) => {
      return ApiQueries.editBasicInformation(formData);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries(["userInfo"]);
      setOpenBackDrop(false);
      setOpen(false);
    },
    onError: (err) => {
      setOpenBackDrop(false);
      console.log(err);
    }
  });

  const careerStatusOptions = [
    {
      value: "I obtained a matric certificate",
      label: "I obtained a matric certificate"
    },
    {
      value: "I obtained a matric certificate with university exemption",
      label: "I obtained a matric certificate with university exemption"
    },
    {
      value: "I am currently registered at a tertiary institution",
      label: "I am currently registered at a tertiary institution"
    },
    {
      value: "I have no formal employment",
      label: "I have no formal employment"
    },
    {
      value: "I currently have a part-time job / internship",
      label: "I currently have a part-time job / internship"
    },
    {
      value: "I currently have a full-time, salaried job",
      label: "I currently have a full-time, salaried job"
    }
  ];

  const raceOptions = [
    {
      value: "Black",
      label: "Black"
    },
    {
      value: "White",
      label: "White"
    },
    {
      value: "Coloured",
      label: "Coloured"
    },
    {
      value: "Indian",
      label: "Indian"
    }
  ];

  const yesNoOptions = [
    {
      value: "Yes",
      label: "Yes"
    },
    {
      value: "No",
      label: "No"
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

  return (
    <div>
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
      {error && (
        <AlertPopup
          open={true}
          message={error.response.data.message}
          severity="error"
        />
      )}
      {isSuccess && !isError && data && (
        <AlertPopup open={true} message={data.message} />
      )}
      {isError && (
        <AlertPopup open={true} message="Server Error" severity="error" />
      )}
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            background: `linear-gradient(135deg, ${alpha(
              "#fff",
              0.95
            )} 0%, ${alpha("#f8f9fa", 0.95)} 100%)`,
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
        <DialogTitle
          sx={{
            p: 4,
            pb: 2,
            background: gradientPrimary,
            color: "white",
            position: "relative"
          }}
        >
          <IconButton
            onClick={handleClose}
            sx={{
              position: "absolute",
              right: 16,
              top: 16,
              color: "white",
              "&:hover": {
                background: alpha("#fff", 0.1)
              }
            }}
          >
            <CloseIcon />
          </IconButton>

          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar
              sx={{
                width: 56,
                height: 56,
                background: alpha("#fff", 0.2),
                color: "white"
              }}
            >
              <PersonIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h5" fontWeight={700} sx={{ mb: 0.5 }}>
                Edit Basic Information
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Update your personal details and profile information
              </Typography>
            </Box>
          </Stack>
          {isLoading && (
            <LinearProgress
              sx={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                background: alpha("#fff", 0.2),
                "& .MuiLinearProgress-bar": {
                  background: "#fff"
                }
              }}
            />
          )}
        </DialogTitle>

        <DialogContent sx={{ p: 4, mt: 2 }}>
          <Formik
            initialValues={{
              id: userInfo?.id || "",
              firstName: userInfo?.firstName || "",
              middleName: userInfo?.middleName || "",
              lastName: userInfo?.lastName || "",
              identificationNumber:
                userInfo?.studentInformation?.identificationNumber || "",
              rsaId: userInfo?.studentInformation?.rsaId || "",
              passportNumber:
                userInfo?.studentInformation?.passportNumber || "",
              disbility: userInfo?.studentInformation?.disbility || "",
              careerStatus: userInfo?.studentInformation?.careerStatus || "",
              mobileNumber: userInfo?.studentInformation?.mobileNumber || "",
              race: userInfo?.studentInformation?.race || ""
            }}
            validationSchema={Yup.object().shape({
              firstName: Yup.string().required("FirstName required"),
              lastName: Yup.string().required("LastName required"),
              careerStatus: Yup.string().required("Career status required"),
              mobileNumber: Yup.string().required("Mobile number required"),
              race: Yup.string().required("Race is required"),
              disbility: Yup.string().required("Disability status is required"),
              rsaId: Yup.string().required("Please select"),
              identificationNumber: Yup.string().when("rsaId", {
                is: "Yes",
                then: () =>
                  Yup.string()
                    .required("ID number required")
                    .test(
                      "rsaId",
                      "Please provide valid Identification Number",
                      function (num) {
                        let idNumber = num?.toString();
                        var correct = true;
                        if (
                          idNumber?.length !== 13 ||
                          !!isNaN(parseFloat(num))
                        ) {
                          correct = false;
                        }
                        var tempDate = new Date(
                          idNumber?.substring(0, 2),
                          idNumber?.substring(2, 4) - 1,
                          idNumber?.substring(4, 6)
                        );
                        if (tempDate instanceof Date) {
                          correct = true;
                        } else {
                          correct = false;
                        }
                        var tempTotal = 0;
                        var checkSum = 0;
                        var multiplier = 1;

                        for (var i = 0; i < 13; ++i) {
                          tempTotal =
                            parseInt(idNumber?.charAt(i)) * multiplier;
                          if (tempTotal > 9) {
                            tempTotal =
                              parseInt(tempTotal.toString().charAt(0)) +
                              parseInt(tempTotal.toString().charAt(1));
                          }
                          checkSum = checkSum + tempTotal;
                          multiplier = multiplier % 2 === 0 ? 1 : 2;
                        }
                        if (checkSum % 10 !== 0) {
                          correct = false;
                        }
                        if (correct) {
                          return true;
                        } else {
                          return false;
                        }
                      }
                    )
              }),
              passportNumber: Yup.string().when("rsaId", {
                is: "No",
                then: () => Yup.string().required("Passport number required")
              })
            })}
            onSubmit={(values) => {
              mutate(values);
            }}
          >
            {({ errors, values }) => {
              return (
                <Form>
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <TextFieldWrapper
                        name="firstName"
                        label="First Name"
                        sx={{ mt: 1 }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextFieldWrapper
                        name="middleName"
                        label="Middle Name (Optional)"
                        sx={{ mt: 1 }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextFieldWrapper
                        name="lastName"
                        label="Last Name"
                        sx={{ mt: 1 }}
                      />
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <SelectFieldWrapper
                        name="rsaId"
                        label="Do you have RSA ID number?"
                        options={yesNoOptions}
                      />
                    </Grid>

                    {values.rsaId === "Yes" ? (
                      <Grid item xs={12}>
                        <TextFieldWrapper
                          name="identificationNumber"
                          label="Identification Number"
                        />
                      </Grid>
                    ) : values.rsaId === "No" ? (
                      <Grid item xs={12}>
                        <TextFieldWrapper
                          name="passportNumber"
                          label="Passport Number"
                        />
                      </Grid>
                    ) : null}

                    <Grid item xs={12} md={6}>
                      <SelectFieldWrapper
                        name="disbility"
                        label="Disability Status"
                        options={[
                          {
                            value: "None",
                            label: "None"
                          },
                          {
                            value: "Disabled",
                            label: "Disabled"
                          }
                        ]}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <SelectFieldWrapper
                        name="careerStatus"
                        label="Career Status"
                        options={careerStatusOptions}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <SelectFieldWrapper
                        name="race"
                        label="Race"
                        options={raceOptions}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextFieldWrapper
                        name="mobileNumber"
                        label="Mobile Number"
                        type="number"
                      />
                    </Grid>
                  </Grid>

                  <DialogActions sx={{ p: 0, mt: 4, justifyContent: "end" }}>
                    <Stack direction="row" spacing={2}>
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
                          background: gradientPrimary,
                          "&:hover": {
                            background: gradientPrimary,
                            filter: "brightness(1.05)"
                          }
                        }}
                        disabled={isLoading}
                      >
                        {isLoading ? "Updating..." : "Update Information"}
                      </Button>
                    </Stack>
                  </DialogActions>

                  <Backdrop
                    sx={{
                      color: "#fff",
                      pointerEvents: "none",
                      zIndex: (theme) => theme.zIndex.drawer + 1,
                      borderRadius: 4
                    }}
                    open={openBackDrop}
                    onClick={handleBackDropClose}
                  >
                    <CircularProgress color="inherit" />
                  </Backdrop>
                </Form>
              );
            }}
          </Formik>
        </DialogContent>
      </Dialog>
    </div>
  );
}
