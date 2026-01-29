import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  Chip,
  Button,
  IconButton,
  Avatar,
  Grid,
  Paper,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  alpha,
  CircularProgress
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import BusinessIcon from "@mui/icons-material/Business";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LanguageIcon from "@mui/icons-material/Language";
import BadgeIcon from "@mui/icons-material/Badge";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { gradientPrimary } from "../../theme";

const ViewNotificationModal = ({
  open,
  onClose,
  notification,
  onApprove,
  onReject,
  isProcessing = false
}) => {
  if (!notification) return null;

  const isEmployerRegistration =
    notification.notificationType === "EMPLOYER_REGISTRATION";
  const employerDetails = notification.employerDetails;
  const sender = notification.sender;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)"
        }
      }}
    >
      {/* Header */}
      <DialogTitle
        sx={{
          backgroundImage: gradientPrimary,
          color: "#fff",
          display: "flex",
          alignItems: "center",
          gap: 2,
          position: "relative",
          py: 3,
          background: gradientPrimary
        }}
      >
        <Avatar
          sx={{
            width: 56,
            height: 56
            // bgcolor: "rgba(255, 255, 255, 0.2)"
          }}
        >
          <NotificationsActiveIcon sx={{ fontSize: 28 }} />
        </Avatar>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {notification.title}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
            <Chip
              size="small"
              label={notification.notificationType?.replace(/_/g, " ")}
              sx={{
                // bgcolor: "rgba(255, 255, 255, 0.2)",
                color: "#fff",
                fontWeight: 600
              }}
            />
            {!notification.isRead && (
              <Chip
                size="small"
                label="Unread"
                sx={{
                  // bgcolor: "rgba(255, 193, 7, 0.9)",
                  color: "#000",
                  fontWeight: 600
                }}
              />
            )}
          </Stack>
        </Box>
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 16,
            top: 16,
            color: "#fff"
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {/* Content */}
      <DialogContent
        sx={{ p: 3, bgcolor: "background.paper", color: "text.primary" }}
      >
        <Stack spacing={3} mt={3}>
          {/* Notification Message */}
          <Card
            elevation={0}
            sx={{
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05),
              border: (theme) =>
                `1px solid ${alpha(theme.palette.primary.main, 0.1)}`
            }}
          >
            <CardContent>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <NotificationsActiveIcon color="primary" />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Message
                </Typography>
              </Stack>
              <Typography variant="body1" color="text.secondary">
                {notification.message}
              </Typography>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{ mt: 2 }}
              >
                <CalendarTodayIcon fontSize="small" color="disabled" />
                <Typography variant="caption" color="text.secondary">
                  {new Date(notification.dateCreated).toLocaleDateString(
                    "en-US",
                    {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit"
                    }
                  )}
                </Typography>
              </Stack>
            </CardContent>
          </Card>

          {/* Employer Registration Details */}
          {isEmployerRegistration && employerDetails && (
            <>
              <Divider />

              {/* Company Information */}
              <Box>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ mb: 2 }}
                >
                  <BusinessIcon color="primary" />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Company Information
                  </Typography>
                </Stack>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2
                        // bgcolor: (theme) => alpha(theme.palette.grey[100], 0.5)
                      }}
                    >
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: "block", mb: 0.5 }}
                      >
                        Company Name
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {employerDetails.companyName}
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2
                        // bgcolor: (theme) => alpha(theme.palette.grey[100], 0.5)
                      }}
                    >
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: "block", mb: 0.5 }}
                      >
                        Registration Number
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {employerDetails.registrationNumber}
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2
                        // bgcolor: (theme) => alpha(theme.palette.grey[100], 0.5)
                      }}
                    >
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: "block", mb: 0.5 }}
                      >
                        Industry
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {employerDetails.industry}
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2
                        // bgcolor: (theme) => alpha(theme.palette.grey[100], 0.5)
                      }}
                    >
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: "block", mb: 0.5 }}
                      >
                        Company Size
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {employerDetails.companySize} employees
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2
                        // bgcolor: (theme) => alpha(theme.palette.grey[100], 0.5)
                      }}
                    >
                      <Stack direction="row" spacing={1} alignItems="center">
                        <PhoneIcon fontSize="small" color="action" />
                        <Box>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: "block" }}
                          >
                            Contact Number
                          </Typography>
                          <Typography variant="body1" sx={{ fontWeight: 600 }}>
                            {employerDetails.contactNumber}
                          </Typography>
                        </Box>
                      </Stack>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2
                        // bgcolor: (theme) => alpha(theme.palette.grey[100], 0.5)
                      }}
                    >
                      <Stack direction="row" spacing={1} alignItems="center">
                        <LanguageIcon fontSize="small" color="action" />
                        <Box sx={{ overflow: "hidden" }}>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: "block" }}
                          >
                            Website
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 600,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis"
                            }}
                          >
                            <a
                              href={employerDetails.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                color: "inherit",
                                textDecoration: "none"
                              }}
                            >
                              {employerDetails.website}
                            </a>
                          </Typography>
                        </Box>
                      </Stack>
                    </Paper>
                  </Grid>
                </Grid>
              </Box>

              {/* Contact Person Information */}
              {sender && (
                <>
                  <Divider />
                  <Box>
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      sx={{ mb: 2 }}
                    >
                      <PersonIcon color="primary" />
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Contact Person
                      </Typography>
                    </Stack>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <Paper
                          elevation={0}
                          sx={{
                            p: 2
                            // bgcolor: (theme) =>
                            //   alpha(theme.palette.grey[100], 0.5)
                          }}
                        >
                          <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                          >
                            <BadgeIcon fontSize="small" color="action" />
                            <Box>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ display: "block" }}
                              >
                                Full Name
                              </Typography>
                              <Typography
                                variant="body1"
                                sx={{ fontWeight: 600 }}
                              >
                                {sender.firstName} {sender.middleName || ""}{" "}
                                {sender.lastName}
                              </Typography>
                            </Box>
                          </Stack>
                        </Paper>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Paper
                          elevation={0}
                          sx={{
                            p: 2
                            // bgcolor: (theme) =>
                            //   alpha(theme.palette.grey[100], 0.5)
                          }}
                        >
                          <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                          >
                            <EmailIcon fontSize="small" color="action" />
                            <Box sx={{ overflow: "hidden" }}>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ display: "block" }}
                              >
                                Email Address
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{
                                  fontWeight: 600,
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis"
                                }}
                              >
                                {sender.email}
                              </Typography>
                            </Box>
                          </Stack>
                        </Paper>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Paper
                          elevation={0}
                          sx={{
                            p: 2
                            // bgcolor: (theme) =>
                            //   alpha(theme.palette.grey[100], 0.5)
                          }}
                        >
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: "block", mb: 0.5 }}
                          >
                            Email Status
                          </Typography>
                          <Chip
                            size="small"
                            label={
                              sender.isEmailConfirmed
                                ? "Verified"
                                : "Unverified"
                            }
                            color={
                              sender.isEmailConfirmed ? "success" : "warning"
                            }
                            icon={
                              sender.isEmailConfirmed ? (
                                <CheckCircleOutlineIcon />
                              ) : (
                                <CancelOutlinedIcon />
                              )
                            }
                          />
                        </Paper>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Paper
                          elevation={0}
                          sx={{
                            p: 2
                            // bgcolor: (theme) =>
                            //   alpha(theme.palette.grey[100], 0.5)
                          }}
                        >
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: "block", mb: 0.5 }}
                          >
                            Account Status
                          </Typography>
                          <Chip
                            size="small"
                            label={sender.isActive ? "Active" : "Inactive"}
                            color={sender.isActive ? "success" : "default"}
                          />
                        </Paper>
                      </Grid>
                    </Grid>
                  </Box>
                </>
              )}
            </>
          )}
        </Stack>
      </DialogContent>

      {/* Actions */}
      <DialogActions
        sx={{
          p: 3,
          pt: 2,
          gap: 2
          // bgcolor: (theme) => alpha(theme.palette.grey[100], 0.3)
        }}
      >
        <Button
          onClick={onClose}
          variant="outlined"
          size="large"
          disabled={isProcessing}
        >
          Close
        </Button>
        {!notification.isRead && (
          <>
            <Button
              onClick={() => onReject(notification)}
              variant="contained"
              color="error"
              size="large"
              startIcon={
                isProcessing ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  <CancelOutlinedIcon />
                )
              }
              sx={{ minWidth: 120 }}
              disabled={isProcessing}
            >
              {isProcessing ? "Processing..." : "Reject"}
            </Button>
            <Button
              onClick={() => onApprove(notification)}
              variant="contained"
              color="success"
              size="large"
              startIcon={
                isProcessing ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  <CheckCircleOutlineIcon />
                )
              }
              sx={{ minWidth: 120 }}
              disabled={isProcessing}
            >
              {isProcessing ? "Processing..." : "Approve"}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default ViewNotificationModal;
