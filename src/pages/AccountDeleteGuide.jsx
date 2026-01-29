import {
  Box,
  Container,
  Card,
  CardContent,
  Stack,
  Typography,
  useTheme,
  Avatar,
  Paper,
  Stepper,
  Step,
  StepLabel,
  StepContent
} from "@mui/material";
import React from "react";
import {
  DeleteForever as DeleteIcon,
  Info as InfoIcon,
  Security as SecurityIcon,
  ContactSupport as ContactIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Shield as ShieldIcon
} from "@mui/icons-material";
import { alpha } from "@mui/material/styles";
import whiteLogo from "../images/whiteLogo-bgwhite.png";

const AccountDeleteGuide = () => {
  const theme = useTheme();

  const steps = [
    {
      label: "Open the App",
      description:
        "Log in to the FASSET Atang Legacy app using your username and password."
    },
    {
      label: "Navigate to Profile",
      description:
        'The "Profile" page loads next; click the red "Delete Account" button at the bottom of the page.'
    },
    {
      label: "Confirm Deletion",
      description:
        'A popup appears requesting you to confirm deletion of your profile. Enter your password in the provided field. Then click "Delete" link.'
    },
    {
      label: "Account Deleted",
      description:
        "You are re-directed to the login page again. Your profile has been deleted."
    }
  ];

  const retentionPolicies = [
    {
      icon: <ShieldIcon />,
      title: "Legal Compliance",
      description:
        "We may retain certain data to comply with applicable laws and regulations."
    },
    {
      icon: <SecurityIcon />,
      title: "Security & Fraud Prevention",
      description:
        "Account-related data may be kept to detect and prevent fraud or abuse."
    }
  ];

  const contactInfo = [
    {
      icon: <EmailIcon />,
      label: "Email",
      value: "fassetcallcentre@fasset.org.za"
    },
    {
      icon: <PhoneIcon />,
      label: "Phone",
      value: "087 821 2680 (South African dialing code)"
    },
    {
      icon: <LocationIcon />,
      label: "Address",
      value:
        "FASSET, 1st Floor, 296 Kent Avenue, Ferndale, Randburg, South Africa, 2194"
    }
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        py: 4,
        mt: 8
      }}
    >
      <Container maxWidth="lg">
        {/* Header Section */}
        <Card
          sx={{
            mb: 4,
            borderRadius: 4,
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            color: "white",
            overflow: "hidden",
            position: "relative"
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: -50,
              right: -50,
              width: 200,
              height: 200,
              borderRadius: "50%",
              bgcolor: alpha("#fff", 0.1)
            }}
          />
          <CardContent sx={{ p: 4, position: "relative", zIndex: 1 }}>
            <Stack alignItems="center" spacing={3}>
              <Avatar
                sx={{
                  width: 120,
                  height: 120,
                  bgcolor: alpha("#fff", 0.2),
                  border: `4px solid ${alpha("#fff", 0.3)}`
                }}
              >
                <img
                  src={whiteLogo}
                  alt="FASSET Logo"
                  style={{ width: "80%", height: "80%", objectFit: "contain" }}
                />
              </Avatar>
              <Box textAlign="center">
                <Typography
                  variant="h3"
                  fontWeight={800}
                  gutterBottom
                  sx={{
                    textShadow: "0 2px 10px rgba(0,0,0,0.1)"
                  }}
                >
                  Account Deletion Guide
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    opacity: 0.95,
                    maxWidth: 600,
                    mx: "auto"
                  }}
                >
                  Your privacy matters. Learn how to permanently delete your
                  account and understand our data retention policies.
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        {/* Introduction Section */}
        <Card
          sx={{
            mb: 4,
            borderRadius: 4,
            border: `1px solid ${alpha(theme.palette.divider, 0.1)}`
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={3}>
              <Avatar
                sx={{
                  bgcolor: alpha(theme.palette.info.main, 0.1),
                  color: "info.main"
                }}
              >
                <InfoIcon />
              </Avatar>
              <Typography variant="h5" fontWeight={700}>
                Introduction
              </Typography>
            </Stack>
            <Typography variant="body1" color="text.secondary" lineHeight={1.8}>
              Welcome to FASSET Atang Legacy App, operated by the Finance and
              Accounting Services Sector Education and Training Authority ("we,"
              "our," or "us"). We are committed to protecting your privacy and
              providing transparency on how your data is handled. This page
              outlines the steps users must take to request account deletion,
              the types of data that will be deleted, and any retention policies
              we follow.
            </Typography>
          </CardContent>
        </Card>

        {/* Deletion Steps */}
        <Card
          sx={{
            mb: 4,
            borderRadius: 4,
            border: `1px solid ${alpha(theme.palette.divider, 0.1)}`
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={4}>
              <Avatar
                sx={{
                  bgcolor: alpha(theme.palette.error.main, 0.1),
                  color: "error.main"
                }}
              >
                <DeleteIcon />
              </Avatar>
              <Box>
                <Typography variant="h5" fontWeight={700}>
                  How to Request Account Deletion
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Follow these simple steps to delete your account
                </Typography>
              </Box>
            </Stack>

            <Stepper orientation="vertical">
              {steps.map((step, index) => (
                <Step key={index} active>
                  <StepLabel
                    StepIconProps={{
                      sx: {
                        color: theme.palette.primary.main,
                        "&.Mui-active": {
                          color: theme.palette.primary.main
                        }
                      }
                    }}
                  >
                    <Typography variant="subtitle1" fontWeight={600}>
                      {step.label}
                    </Typography>
                  </StepLabel>
                  <StepContent>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2,
                        mb: 2,
                        bgcolor: alpha(theme.palette.primary.main, 0.02),
                        border: `1px solid ${alpha(
                          theme.palette.primary.main,
                          0.1
                        )}`
                      }}
                    >
                      <Typography color="text.secondary">
                        {step.description}
                      </Typography>
                    </Paper>
                  </StepContent>
                </Step>
              ))}
            </Stepper>
          </CardContent>
        </Card>

        {/* Data Retention Policy */}
        <Card
          sx={{
            mb: 4,
            borderRadius: 4,
            border: `1px solid ${alpha(theme.palette.divider, 0.1)}`
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={3}>
              <Avatar
                sx={{
                  bgcolor: alpha(theme.palette.warning.main, 0.1),
                  color: "warning.main"
                }}
              >
                <SecurityIcon />
              </Avatar>
              <Box>
                <Typography variant="h5" fontWeight={700}>
                  Data Deletion and Retention Policy
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Understanding what happens to your data
                </Typography>
              </Box>
            </Stack>

            <Stack spacing={2}>
              {retentionPolicies.map((policy, index) => (
                <Paper
                  key={index}
                  elevation={0}
                  sx={{
                    p: 3,
                    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                    borderRadius: 3,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      boxShadow: `0 4px 20px ${alpha("#000", 0.08)}`,
                      transform: "translateY(-2px)"
                    }
                  }}
                >
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Avatar
                      sx={{
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: "primary.main",
                        width: 48,
                        height: 48
                      }}
                    >
                      {policy.icon}
                    </Avatar>
                    <Box flex={1}>
                      <Typography variant="h6" fontWeight={600} gutterBottom>
                        {policy.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {policy.description}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card
          sx={{
            mb: 4,
            borderRadius: 4,
            border: `1px solid ${alpha(theme.palette.divider, 0.1)}`
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={3}>
              <Avatar
                sx={{
                  bgcolor: alpha(theme.palette.success.main, 0.1),
                  color: "success.main"
                }}
              >
                <ContactIcon />
              </Avatar>
              <Box>
                <Typography variant="h5" fontWeight={700}>
                  Contact Information
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Need help? Reach out to our support team
                </Typography>
              </Box>
            </Stack>

            <Typography
              variant="body1"
              color="text.secondary"
              mb={3}
              lineHeight={1.8}
            >
              For any questions regarding account deletion, please contact our
              support team:
            </Typography>

            <Stack spacing={2}>
              {contactInfo.map((info, index) => (
                <Paper
                  key={index}
                  elevation={0}
                  sx={{
                    p: 3,
                    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                    borderRadius: 3,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      bgcolor: alpha(theme.palette.primary.main, 0.02),
                      borderColor: theme.palette.primary.main
                    }
                  }}
                >
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar
                      sx={{
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: "primary.main"
                      }}
                    >
                      {info.icon}
                    </Avatar>
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        display="block"
                      >
                        {info.label}
                      </Typography>
                      <Typography variant="body1" fontWeight={600}>
                        {info.value}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </CardContent>
        </Card>

        {/* Footer Message */}
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 4,
            bgcolor: alpha(theme.palette.primary.main, 0.02),
            border: `2px solid ${alpha(theme.palette.primary.main, 0.1)}`,
            textAlign: "center"
          }}
        >
          <Typography variant="body1" color="text.secondary" lineHeight={1.8}>
            We are dedicated to ensuring a seamless and transparent account
            deletion process for our users. Thank you for using the FASSET Atang
            Legacy app.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default AccountDeleteGuide;
