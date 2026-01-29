import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Stack,
  Avatar,
  Chip,
  Button,
  CircularProgress,
  Alert,
  Snackbar
} from "@mui/material";
import NotificationsActiveRoundedIcon from "@mui/icons-material/NotificationsActiveRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import HourglassBottomRoundedIcon from "@mui/icons-material/HourglassBottomRounded";
import CalendarTodayRoundedIcon from "@mui/icons-material/CalendarTodayRounded";
import { gradientPrimary } from "../../theme";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import ViewNotificationModal from "../../components/modals/ViewNotificationModal";

const StatusIcon = ({ isRead }) => {
  if (isRead) return <CheckCircleRoundedIcon color="success" />;
  return <HourglassBottomRoundedIcon color="warning" />;
};

const Notifications = () => {
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const queryClient = useQueryClient();

  const {
    data: notifications,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ["approvalNotifications"],
    queryFn: ApiQueries.getApprovalNotifications
  });

  const handleOpenModal = (notification) => {
    setSelectedNotification(notification);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedNotification(null);
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleApprove = async (notification) => {
    if (isProcessing) return;

    try {
      setIsProcessing(true);

      // Get the employer ID from the notification
      const employerId = notification.senderId;

      // Call the approve API
      await ApiQueries.approveEmployer(employerId, {
        approvalStatus: "approved",
        comments: "Welcome to FASSET Career Portal!"
      });

      // Show success message
      setSnackbar({
        open: true,
        message: "Employer approved successfully!",
        severity: "success"
      });

      // Close modal
      handleCloseModal();

      // Refetch notifications to update the list
      queryClient.invalidateQueries(["approvalNotifications"]);
    } catch (error) {
      console.error("Error approving notification:", error);
      setSnackbar({
        open: true,
        message:
          error?.response?.data?.message ||
          "Failed to approve employer. Please try again.",
        severity: "error"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReject = async (notification) => {
    if (isProcessing) return;

    try {
      setIsProcessing(true);

      // Get the employer ID from the notification
      const employerId = notification.senderId;

      // Call the reject API
      await ApiQueries.approveEmployer(employerId, {
        approvalStatus: "rejected",
        comments:
          "Your registration does not meet our requirements at this time."
      });

      // Show success message
      setSnackbar({
        open: true,
        message: "Employer registration rejected.",
        severity: "info"
      });

      // Close modal
      handleCloseModal();

      // Refetch notifications to update the list
      queryClient.invalidateQueries(["approvalNotifications"]);
    } catch (error) {
      console.error("Error rejecting notification:", error);
      setSnackbar({
        open: true,
        message:
          error?.response?.data?.message ||
          "Failed to reject employer. Please try again.",
        severity: "error"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (isLoading) {
    return (
      <Box
        sx={{
          mt: 6,
          px: { xs: 2, md: 4 },
          display: "flex",
          justifyContent: "center",
          py: 8
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>
          Notificationsssss
        </Typography>
        <Alert severity="error">
          Failed to load notifications:{" "}
          {error?.response?.data?.message || error?.message || "Unknown error"}
        </Alert>
      </Box>
    );
  }

  // Combine notifications from both employerRegistrations and programmeWindowApprovals
  // Note: API returns " notifications" with a space
  const notificationsData =
    notifications?.[" notifications"] || notifications?.notifications;
  const employerNotifications =
    notificationsData?.employerRegistrations?.notifications || [];
  const programmeNotifications =
    notificationsData?.programmeWindowApprovals?.notifications || [];
  const notificationData = [
    ...employerNotifications,
    ...programmeNotifications
  ];

  const totalPending = notificationsData?.totalPendingApprovals || 0;

  return (
    <Box sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>
          Notifications
        </Typography>
        {totalPending > 0 && (
          <Chip
            label={`${totalPending} Pending`}
            color="warning"
            size="small"
          />
        )}
      </Stack>

      {notificationData.length === 0 ? (
        <Paper sx={{ p: 4, mt: 3, textAlign: "center" }}>
          <NotificationsActiveRoundedIcon
            sx={{ fontSize: 64, color: "text.secondary", mb: 2 }}
          />
          <Typography variant="h6" color="text.secondary">
            No notifications yet
          </Typography>
        </Paper>
      ) : (
        <Stack spacing={1.5} sx={{ mt: 1 }}>
          {notificationData.map((n) => (
            <Paper
              key={n.id}
              sx={{
                p: 2,
                display: "flex",
                alignItems: "flex-start",
                gap: 2,
                boxShadow: 1,
                bgcolor: (t) => t.palette.background.paper,
                border: (t) => `1px solid ${t.palette.divider}`
              }}
            >
              <Avatar sx={{ backgroundImage: gradientPrimary, color: "#fff" }}>
                <StatusIcon isRead={n.isRead} />
              </Avatar>
              <Box sx={{ flexGrow: 1 }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography sx={{ fontWeight: 700 }}>{n.title}</Typography>
                  <Chip
                    size="small"
                    label={
                      n.notificationType?.replace(/_/g, " ") || "Notification"
                    }
                  />
                  {!n.isRead && (
                    <Chip
                      size="small"
                      label="Unread"
                      color="warning"
                      sx={{ ml: 1 }}
                    />
                  )}
                </Stack>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  {n.message}
                </Typography>
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ mt: 1 }}
                >
                  <CalendarTodayRoundedIcon fontSize="small" color="disabled" />
                  <Typography variant="caption" color="text.secondary">
                    {new Date(n.dateCreated).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </Typography>
                </Stack>
              </Box>
              {!n.isRead && (
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => handleOpenModal(n)}
                >
                  Review
                </Button>
              )}
            </Paper>
          ))}
        </Stack>
      )}

      {/* Notification Detail Modal */}
      <ViewNotificationModal
        open={openModal}
        onClose={handleCloseModal}
        notification={selectedNotification}
        onApprove={handleApprove}
        onReject={handleReject}
        isProcessing={isProcessing}
      />

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Notifications;
