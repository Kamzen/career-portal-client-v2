import React, { useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Box,
  Stack,
  Chip,
  Avatar,
  IconButton,
  Fade,
  useTheme,
  Alert,
  Button,
  Tab,
  Tabs,
  Badge
} from "@mui/material";
import {
  Notifications as NotificationIcon,
  School as SchoolIcon,
  Work as WorkIcon,
  Info as InfoIcon,
  CheckCircle as CheckIcon,
  Delete as DeleteIcon,
  MarkEmailRead as ReadIcon,
  Circle as UnreadIcon,
  Event as EventIcon
} from "@mui/icons-material";
import { alpha, keyframes } from "@mui/material/styles";
import { gradientPrimary } from "../theme";

// Animation keyframes
const slideIn = keyframes`
  from { transform: translateX(-20px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.02); }
  100% { transform: scale(1); }
`;

// Mock notification data
const mockNotifications = [
  {
    id: 1,
    type: "academic",
    title: "New Course Available",
    message:
      "Introduction to Data Science course is now available for enrollment. Registration closes in 5 days.",
    timestamp: "2 hours ago",
    isRead: false,
    priority: "high"
  },
  {
    id: 2,
    type: "career",
    title: "Job Opportunity Match",
    message:
      "We found 3 new job opportunities that match your skills in Software Development.",
    timestamp: "4 hours ago",
    isRead: false,
    priority: "medium"
  },
  {
    id: 3,
    type: "system",
    title: "Profile Update Required",
    message:
      "Please update your contact information to receive important announcements.",
    timestamp: "1 day ago",
    isRead: true,
    priority: "low"
  },
  {
    id: 4,
    type: "event",
    title: "Virtual Career Fair",
    message:
      "Join us for the annual virtual career fair on November 15th. Register now to secure your spot.",
    timestamp: "2 days ago",
    isRead: false,
    priority: "high"
  },
  {
    id: 5,
    type: "academic",
    title: "Assignment Reminder",
    message:
      "Your Career Development Plan assignment is due in 3 days. Submit before the deadline.",
    timestamp: "3 days ago",
    isRead: true,
    priority: "medium"
  },
  {
    id: 6,
    type: "system",
    title: "Welcome to Career Portal",
    message:
      "Welcome to your career development journey! Complete your profile to get personalized recommendations.",
    timestamp: "1 week ago",
    isRead: true,
    priority: "low"
  }
];

const NotificationPage = () => {
  const theme = useTheme();
  const [notifications, setNotifications] = useState(mockNotifications);
  const [tabValue, setTabValue] = useState(0);

  const getNotificationIcon = (type) => {
    switch (type) {
      case "academic":
        return <SchoolIcon sx={{ color: "#4caf50" }} />;
      case "career":
        return <WorkIcon sx={{ color: "#2196f3" }} />;
      case "event":
        return <EventIcon sx={{ color: "#ff9800" }} />;
      default:
        return <InfoIcon sx={{ color: "#9c27b0" }} />;
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case "academic":
        return "#4caf50";
      case "career":
        return "#2196f3";
      case "event":
        return "#ff9800";
      default:
        return "#9c27b0";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "#f44336";
      case "medium":
        return "#ff9800";
      default:
        return "#4caf50";
    }
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const deleteNotification = (id) => {
    setNotifications((prev) =>
      prev.filter((notification) => notification.id !== id)
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({ ...notification, isRead: true }))
    );
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const filteredNotifications = notifications.filter((notification) => {
    if (tabValue === 0) return true; // All
    if (tabValue === 1) return !notification.isRead; // Unread
    if (tabValue === 2) return notification.isRead; // Read
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Fade in timeout={800}>
        <Box>
          {/* Header */}
          <Box sx={{ mb: 4, textAlign: "center" }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 900,
                background: gradientPrimary,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                mb: 1,
                animation: `${slideIn} 0.8s ease-out`
              }}
            >
              Notifications 🔔
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ animation: `${slideIn} 0.8s ease-out 0.2s both` }}
            >
              Stay updated with your career journey
            </Typography>
          </Box>

          {/* Summary Cards */}
          <Box sx={{ mb: 4 }}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Card
                sx={{
                  flex: 1,
                  background: `linear-gradient(135deg, ${alpha(
                    "#4caf50",
                    0.1
                  )} 0%, ${alpha("#4caf50", 0.05)} 100%)`,
                  border: `1px solid ${alpha("#4caf50", 0.2)}`
                }}
              >
                <CardContent sx={{ textAlign: "center", py: 2 }}>
                  <Typography variant="h4" fontWeight={700} color="#4caf50">
                    {notifications.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Notifications
                  </Typography>
                </CardContent>
              </Card>

              <Card
                sx={{
                  flex: 1,
                  background: `linear-gradient(135deg, ${alpha(
                    "#f44336",
                    0.1
                  )} 0%, ${alpha("#f44336", 0.05)} 100%)`,
                  border: `1px solid ${alpha("#f44336", 0.2)}`
                }}
              >
                <CardContent sx={{ textAlign: "center", py: 2 }}>
                  <Typography variant="h4" fontWeight={700} color="#f44336">
                    {unreadCount}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Unread
                  </Typography>
                </CardContent>
              </Card>

              <Card
                sx={{
                  flex: 1,
                  background: `linear-gradient(135deg, ${alpha(
                    "#2196f3",
                    0.1
                  )} 0%, ${alpha("#2196f3", 0.05)} 100%)`,
                  border: `1px solid ${alpha("#2196f3", 0.2)}`
                }}
              >
                <CardContent sx={{ textAlign: "center", py: 2 }}>
                  <Typography variant="h4" fontWeight={700} color="#2196f3">
                    {notifications.filter((n) => n.priority === "high").length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    High Priority
                  </Typography>
                </CardContent>
              </Card>
            </Stack>
          </Box>

          {/* Action Buttons */}
          {unreadCount > 0 && (
            <Box sx={{ mb: 3, textAlign: "center" }}>
              <Button
                variant="contained"
                startIcon={<ReadIcon />}
                onClick={markAllAsRead}
                sx={{
                  background: gradientPrimary,
                  color: "white",
                  px: 3,
                  py: 1,
                  borderRadius: 3,
                  "&:hover": {
                    background: gradientPrimary,
                    transform: "translateY(-1px)"
                  }
                }}
              >
                Mark All as Read
              </Button>
            </Box>
          )}

          {/* Tabs */}
          <Card sx={{ mb: 3, borderRadius: 3 }}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              centered
              sx={{
                "& .MuiTab-root": {
                  textTransform: "none",
                  fontWeight: 600,
                  minWidth: 120
                }
              }}
            >
              <Tab
                label={
                  <Badge
                    badgeContent={notifications.length}
                    color="primary"
                    max={99}
                  >
                    All
                  </Badge>
                }
              />
              <Tab
                label={
                  <Badge badgeContent={unreadCount} color="error" max={99}>
                    Unread
                  </Badge>
                }
              />
              <Tab label="Read" />
            </Tabs>
          </Card>

          {/* Notifications List */}
          {filteredNotifications.length === 0 ? (
            <Card sx={{ borderRadius: 4, textAlign: "center", py: 6 }}>
              <NotificationIcon
                sx={{ fontSize: 60, color: "text.secondary", mb: 2 }}
              />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No notifications found
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {tabValue === 1
                  ? "All caught up! No unread notifications."
                  : "Check back later for updates."}
              </Typography>
            </Card>
          ) : (
            <Stack spacing={2}>
              {filteredNotifications.map((notification, index) => (
                <Fade in timeout={600 + index * 100} key={notification.id}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      border: notification.isRead
                        ? `1px solid ${alpha(theme.palette.divider, 0.3)}`
                        : `1px solid ${alpha(
                            getNotificationColor(notification.type),
                            0.3
                          )}`,
                      background: notification.isRead
                        ? "transparent"
                        : `linear-gradient(135deg, ${alpha(
                            getNotificationColor(notification.type),
                            0.05
                          )} 0%, ${alpha(
                            getNotificationColor(notification.type),
                            0.02
                          )} 100%)`,
                      position: "relative",
                      overflow: "visible",
                      animation: notification.isRead
                        ? "none"
                        : `${pulse} 2s ease-in-out infinite`,
                      "&:hover": {
                        transform: "translateY(-2px)",
                        boxShadow: theme.shadows[8]
                      },
                      transition: "all 0.3s ease"
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Stack
                        direction="row"
                        spacing={2}
                        alignItems="flex-start"
                      >
                        {/* Icon */}
                        <Avatar
                          sx={{
                            width: 48,
                            height: 48,
                            background: `linear-gradient(135deg, ${alpha(
                              getNotificationColor(notification.type),
                              0.1
                            )} 0%, ${alpha(
                              getNotificationColor(notification.type),
                              0.2
                            )} 100%)`,
                            border: `2px solid ${alpha(
                              getNotificationColor(notification.type),
                              0.3
                            )}`
                          }}
                        >
                          {getNotificationIcon(notification.type)}
                        </Avatar>

                        {/* Content */}
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Stack
                            direction="row"
                            alignItems="flex-start"
                            justifyContent="space-between"
                            sx={{ mb: 1 }}
                          >
                            <Typography
                              variant="h6"
                              fontWeight={notification.isRead ? 500 : 700}
                              sx={{
                                color: notification.isRead
                                  ? "text.secondary"
                                  : "text.primary",
                                display: "flex",
                                alignItems: "center",
                                gap: 1
                              }}
                            >
                              {!notification.isRead && (
                                <UnreadIcon
                                  sx={{
                                    fontSize: 8,
                                    color: getNotificationColor(
                                      notification.type
                                    )
                                  }}
                                />
                              )}
                              {notification.title}
                            </Typography>

                            <Stack direction="row" spacing={1}>
                              <Chip
                                label={notification.priority}
                                size="small"
                                sx={{
                                  background: alpha(
                                    getPriorityColor(notification.priority),
                                    0.1
                                  ),
                                  color: getPriorityColor(
                                    notification.priority
                                  ),
                                  fontWeight: 600,
                                  textTransform: "uppercase",
                                  fontSize: "0.7rem"
                                }}
                              />
                              {!notification.isRead && (
                                <IconButton
                                  size="small"
                                  onClick={() => markAsRead(notification.id)}
                                  sx={{
                                    background: alpha("#4caf50", 0.1),
                                    "&:hover": {
                                      background: alpha("#4caf50", 0.2)
                                    }
                                  }}
                                >
                                  <CheckIcon
                                    sx={{ fontSize: 16, color: "#4caf50" }}
                                  />
                                </IconButton>
                              )}
                              <IconButton
                                size="small"
                                onClick={() =>
                                  deleteNotification(notification.id)
                                }
                                sx={{
                                  background: alpha("#f44336", 0.1),
                                  "&:hover": {
                                    background: alpha("#f44336", 0.2)
                                  }
                                }}
                              >
                                <DeleteIcon
                                  sx={{ fontSize: 16, color: "#f44336" }}
                                />
                              </IconButton>
                            </Stack>
                          </Stack>

                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mb: 2, lineHeight: 1.6 }}
                          >
                            {notification.message}
                          </Typography>

                          <Typography variant="caption" color="text.secondary">
                            {notification.timestamp}
                          </Typography>
                        </Box>
                      </Stack>
                    </CardContent>
                  </Card>
                </Fade>
              ))}
            </Stack>
          )}

          {/* Footer Info */}
          <Box sx={{ mt: 4, textAlign: "center" }}>
            <Alert
              severity="info"
              sx={{
                borderRadius: 3,
                background: alpha("#2196f3", 0.05),
                "& .MuiAlert-icon": { color: "#2196f3" }
              }}
            >
              <Typography variant="body2">
                💡 <strong>Tip:</strong> Enable push notifications in your
                browser settings to receive real-time updates about your career
                journey.
              </Typography>
            </Alert>
          </Box>
        </Box>
      </Fade>
    </Container>
  );
};

export default NotificationPage;
