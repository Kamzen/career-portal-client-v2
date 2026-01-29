import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import {
  Alert,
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
import CloseIcon from "@mui/icons-material/Close";
import LocationAutoComplete from "../LocationAutoComplete";
import ApiQueries from "../../apiQuries";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import AlertPopup from "../AlertPopup";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import PlaceIcon from "@mui/icons-material/Place";
import { alpha } from "@mui/material/styles";
import { gradientPrimary } from "../../theme";

export default function EditAddressInforModal({ studentAddress }) {
  const [addressInfor, setAddressInfor] = React.useState(null);

  const [open, setOpen] = React.useState(false);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  const [openBackDrop, setOpenBackDrop] = React.useState(false);
  const closeTimerRef = React.useRef(null);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const queryClient = useQueryClient();

  const { mutate, isLoading, error, data, isSuccess } = useMutation({
    mutationFn: (formData) => {
      if (studentAddress) {
        return ApiQueries.editAddress(formData);
      } else {
        return ApiQueries.addAddress(formData);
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
      {!studentAddress ? (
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
          <AddIcon />
        </IconButton>
      ) : (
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
      >
        {isSuccess && <AlertPopup open={true} message={data.message} />}
        {error && (
          <AlertPopup
            open={true}
            message={error?.response?.data?.message || "Server Error"}
            severity="error"
          />
        )}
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
              <PlaceIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h5" fontWeight={700} sx={{ mb: 0.5 }}>
                {studentAddress
                  ? "Edit Address Information"
                  : "Add Address Information"}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                {studentAddress
                  ? "Update your current address details"
                  : "Add your address information for program placement"}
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
          {error && (
            <Alert
              severity="error"
              color="error"
              sx={{
                mt: 2,
                background: alpha("#fff", 0.2),
                color: "white",
                "& .MuiAlert-icon": {
                  color: "white"
                }
              }}
            >
              {error.response.data.message}
            </Alert>
          )}
        </DialogTitle>

        <DialogContent sx={{ p: 4, mt: 2 }}>
          <Formik
            initialValues={{
              id: studentAddress?.id,
              streetNumber:
                addressInfor?.streetNumber ||
                studentAddress?.streetNumber ||
                "",
              streetName:
                addressInfor?.streetName || studentAddress?.streetName || "",
              suburb: addressInfor?.suburb || studentAddress?.suburb || "",
              manicipality:
                addressInfor?.manicipality ||
                studentAddress?.manicipality ||
                "",
              city: addressInfor?.city || studentAddress?.city || "",
              province:
                addressInfor?.province || studentAddress?.province || "",
              country: addressInfor?.country || studentAddress?.country || "",
              postalCode:
                addressInfor?.postalCode || studentAddress?.postalCode || ""
            }}
            validationSchema={Yup.object().shape({
              manicipality: Yup.string().required("Municipality is required"),
              city: Yup.string().required("City is required"),
              province: Yup.string().required("Province is required"),
              country: Yup.string().required("Country is required"),
              postalCode: Yup.string().required("Postal Code is required")
            })}
            enableReinitialize={true}
            onSubmit={(values) => {
              mutate(values);
            }}
          >
            {(formik) => {
              return (
                <Form>
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
                        Search Location
                      </Typography>
                      <LocationAutoComplete setAddressInfor={setAddressInfor} />
                    </Grid>

                    <Grid item xs={12}>
                      <Typography
                        variant="h6"
                        fontWeight={600}
                        sx={{ mb: 2, mt: 2 }}
                      >
                        Address Details
                      </Typography>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <TextFieldWrapper
                        name="streetNumber"
                        label="Street Number"
                        sx={{ mt: 1 }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextFieldWrapper
                        name="streetName"
                        label="Street Name"
                        sx={{ mt: 1 }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextFieldWrapper
                        name="suburb"
                        label="Suburb"
                        sx={{ mt: 1 }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextFieldWrapper
                        name="manicipality"
                        label="Municipality"
                        sx={{ mt: 1 }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextFieldWrapper
                        name="city"
                        label="City"
                        sx={{ mt: 1 }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextFieldWrapper
                        name="province"
                        label="Province"
                        sx={{ mt: 1 }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextFieldWrapper
                        name="country"
                        label="Country"
                        sx={{ mt: 1 }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextFieldWrapper
                        name="postalCode"
                        label="Postal Code"
                        sx={{ mt: 1 }}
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
                        {isLoading
                          ? "Saving..."
                          : studentAddress
                            ? "Update Address"
                            : "Save Address"}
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
