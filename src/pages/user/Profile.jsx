import React, { useState } from "react";
import {
  Box,
  Stack,
  Typography,
  Paper,
  Avatar,
  Chip,
  Grid,
  Button,
  Divider,
  Card,
  CardContent,
  CircularProgress,
  IconButton,
  Tooltip,
  Backdrop
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { gradientPrimary } from "../../theme";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import EditIcon from "@mui/icons-material/Edit";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import { useQuery, useMutation } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import { useNavigate } from "react-router-dom";
import EditProfileModal from "../../components/modals/user/EditProfileModal";
import AlertPopup from "../../components/AlertPopup";

const Profile = () => {
  const navigate = useNavigate();
  const [editModalOpen, setEditModalOpen] = useState(false);

  const {
    data: userResponse,
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ["userProfile"],
    queryFn: ApiQueries.userInfo,
    staleTime: 5 * 60 * 1000
  });

  const updateProfileMutation = useMutation({
    mutationFn: (payload) => ApiQueries.updateUserProfile(payload),
    onSuccess: () => {
      setEditModalOpen(false);
      refetch();
    }
  });

  const handleEditProfile = () => {
    setEditModalOpen(true);
  };

  const handleProfileUpdate = (values) => {
    updateProfileMutation.mutate(values);
  };

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh"
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error || !userResponse) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography color="error">
          Failed to load profile information. Please try again.
        </Typography>
      </Box>
    );
  }

  const currentUser = userResponse;
  const fullName = `${currentUser.firstName || ""} ${
    currentUser.lastName || ""
  }`;

  // Map approval history from API response
  const approvalHistory = (currentUser.approvals || []).map((approval) => ({
    id: approval.id,
    status: approval.status,
    user: approval.approver
      ? `${approval.approver.firstName} ${approval.approver.lastName}`
      : "System",
    date: approval.approvedAt
      ? new Date(approval.approvedAt).toLocaleDateString()
      : new Date(approval.dateCreated).toLocaleDateString(),
    comment: approval.comments || "No comments provided."
  }));

  // Map programme windows from API response
  const windows = (currentUser.programmeWindows || []).map((window) => ({
    id: window.id,
    name:
      window.programmeWindowName ||
      window.title ||
      window.programme?.title ||
      window.programme?.programmeName ||
      "Untitled Programme",
    status: window.status || "active",
    open: window.openDate
      ? new Date(window.openDate).toLocaleDateString()
      : "-",
    close: window.closeDate
      ? new Date(window.closeDate).toLocaleDateString()
      : "-",
    applicants: window.numberOfPositions || 0,
    openDate: window.openDate,
    closeDate: window.closeDate
  }));

  // Use statistics from API if available, otherwise calculate manually
  const stats = currentUser.statistics || {};
  const totalWindows = stats.totalWindows ?? windows.length;
  const openWindows =
    stats.openWindows ??
    (() => {
      const now = new Date();
      return windows.filter((w) => {
        if (!w.openDate || !w.closeDate) return false;
        const openDate = new Date(w.openDate);
        const closeDate = new Date(w.closeDate);
        return openDate <= now && closeDate >= now;
      }).length;
    })();
  const totalApplicants =
    stats.totalApplicants ?? windows.reduce((sum, w) => sum + w.applicants, 0);
  const joinedDate = stats.joinedDate || currentUser.dateCreated;

  // Stats
  const statCards = [
    {
      label: "Total Windows",
      value: totalWindows,
      icon: AssignmentOutlinedIcon
    },
    {
      label: "Open Windows",
      value: openWindows,
      icon: TrendingUpIcon
    },
    {
      label: "Total Applicants",
      value: totalApplicants,
      icon: PeopleOutlineIcon
    },
    {
      label: "Member Since",
      value: new Date(joinedDate).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric"
      }),
      icon: CalendarTodayOutlinedIcon
    }
  ];
  const latestWindows = windows.slice(0, 3);
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 6 }}>
      {/* Header Section */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${alpha(
            "#1976d2",
            0.1
          )} 0%, ${alpha("#9c27b0", 0.1)} 100%)`,
          pt: 4,
          pb: 8,
          position: "relative",
          overflow: "hidden"
        }}
      >
        {/* Decorative circles */}
        <Box
          sx={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: (theme) => alpha(theme.palette.primary.main, 0.05),
            zIndex: 0
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: -150,
            left: -150,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: (theme) => alpha(theme.palette.secondary.main, 0.05),
            zIndex: 0
          }}
        />
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            maxWidth: 1200,
            mx: "auto",
            px: 2
          }}
        >
          <Paper
            elevation={3}
            sx={{
              p: 4,
              borderRadius: 3,
              background: (theme) => theme.palette.background.paper,
              border: (theme) =>
                `1px solid ${alpha(theme.palette.primary.main, 0.1)}`
            }}
          >
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={3}
              alignItems={{ xs: "flex-start", md: "center" }}
            >
              <Avatar
                sx={{
                  width: 120,
                  height: 120,
                  backgroundImage: gradientPrimary,
                  color: "#fff",
                  boxShadow: 4,
                  fontSize: 48
                }}
              >
                {currentUser.firstName.charAt(0)}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  spacing={1}
                  sx={{ mb: 1 }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 900,
                      background: gradientPrimary,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      fontSize: { xs: "2rem", md: "3rem" }
                    }}
                  >
                    {fullName}
                  </Typography>
                  <Tooltip title="Edit Profile">
                    <IconButton
                      onClick={handleEditProfile}
                      sx={{
                        backgroundImage: gradientPrimary,
                        color: "#fff",
                        "&:hover": {
                          opacity: 0.9
                        }
                      }}
                      size="small"
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Stack>
                <Stack
                  direction="row"
                  spacing={2}
                  flexWrap="wrap"
                  sx={{ mb: 2 }}
                >
                  <Chip
                    label={currentUser.userType || "user"}
                    color="primary"
                    variant="outlined"
                  />
                  <Chip
                    label={currentUser.status || "active"}
                    color={currentUser.isActive ? "success" : "default"}
                    variant="outlined"
                  />
                </Stack>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  <strong>Email:</strong> {currentUser.email}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Phone:</strong>{" "}
                  {currentUser.employerInformation?.contactNumber || "N/A"}
                </Typography>
                {currentUser.employerInformation && (
                  <Typography variant="body2" color="text.secondary">
                    <strong>Company:</strong>{" "}
                    {currentUser.employerInformation.companyName}
                  </Typography>
                )}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  <strong>Joined:</strong>{" "}
                  {new Date(currentUser.dateCreated).toLocaleDateString(
                    "en-US",
                    {
                      month: "long",
                      year: "numeric"
                    }
                  )}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Box>
      </Box>

      {/* Stats Section */}
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          mt: -4,
          position: "relative",
          zIndex: 2,
          px: 2
        }}
      >
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {statCards.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: "100%",
                  background: (theme) =>
                    `linear-gradient(135deg, ${alpha(
                      theme.palette.primary.main,
                      0.05
                    )} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
                  border: (theme) =>
                    `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                  transition: "all 0.3s",
                  "&:hover": { transform: "translateY(-4px)", boxShadow: 6 }
                }}
              >
                <CardContent>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 2,
                        backgroundImage: gradientPrimary,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff"
                      }}
                    >
                      <stat.icon fontSize="large" />
                    </Box>
                    <Box>
                      <Typography
                        variant="h4"
                        sx={{ fontWeight: 800, mb: 0.5 }}
                      >
                        {stat.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {stat.label}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Info & Latest Windows */}
        <Grid container spacing={3}>
          {/* Company Info */}
          <Grid item xs={12} md={4}>
            <Paper
              sx={{
                p: 3,
                height: "100%",
                borderRadius: 2,
                border: (theme) => `1px solid ${theme.palette.divider}`
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Company Info
              </Typography>
              <Divider sx={{ mb: 2 }} />
              {currentUser.employerInformation ? (
                <>
                  <Typography variant="body1" sx={{ fontWeight: 700 }}>
                    {currentUser.employerInformation.companyName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Industry:{" "}
                    {currentUser.employerInformation.industry || "N/A"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Size: {currentUser.employerInformation.companySize || "N/A"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Reg No:{" "}
                    {currentUser.employerInformation.registrationNumber ||
                      "N/A"}
                  </Typography>
                  {currentUser.employerInformation.website && (
                    <Typography variant="body2" color="text.secondary">
                      Website:{" "}
                      <a
                        href={currentUser.employerInformation.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {currentUser.employerInformation.website}
                      </a>
                    </Typography>
                  )}
                </>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No company information available.
                </Typography>
              )}
            </Paper>
          </Grid>

          {/* Latest Programme Windows */}
          <Grid item xs={12} md={8}>
            <Paper
              sx={{
                p: 3,
                borderRadius: 2,
                border: (theme) => `1px solid ${theme.palette.divider}`
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Latest Programme Windows
                </Typography>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => navigate("/programme-window")}
                >
                  See All
                </Button>
              </Stack>
              <Divider sx={{ mb: 2 }} />
              <Stack spacing={2}>
                {latestWindows.map((w) => (
                  <Card
                    key={w.id}
                    variant="outlined"
                    sx={{
                      transition: "all 0.2s",
                      "&:hover": { boxShadow: 3, transform: "translateX(4px)" }
                    }}
                  >
                    <CardContent>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        spacing={2}
                      >
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: 700 }}>
                            {w.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Open: {w.open} - Close: {w.close}
                          </Typography>
                        </Box>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Chip
                            label={w.status}
                            color={
                              w.status === "active" || w.status === "approved"
                                ? "success"
                                : w.status === "rejected"
                                ? "error"
                                : "warning"
                            }
                            size="small"
                          />
                          <Typography variant="body2">
                            Positions: {w.applicants}
                          </Typography>
                        </Stack>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
                {latestWindows.length === 0 && (
                  <Box sx={{ textAlign: "center", py: 6 }}>
                    <Typography color="text.secondary" sx={{ mb: 2 }}>
                      No programme windows found.
                    </Typography>
                  </Box>
                )}
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {/* Approval History */}
        <Box sx={{ mt: 4 }}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              border: (theme) => `1px solid ${theme.palette.divider}`
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Approval History
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Stack spacing={2}>
              {approvalHistory.map((h) => (
                <Card
                  key={h.id}
                  variant="outlined"
                  sx={{
                    borderLeft: `6px solid ${
                      h.status === "approved"
                        ? "#2e7d32"
                        : h.status === "rejected"
                        ? "#d32f2f"
                        : "#ed6c02"
                    }`
                    // background:
                    //   h.status === "approved"
                    //     ? "#e8f5e9"
                    //     : h.status === "rejected"
                    //     ? "#ffebee"
                    //     : "#fffde7"
                  }}
                >
                  <CardContent>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Chip
                        label={h.status}
                        color={
                          h.status === "approved"
                            ? "success"
                            : h.status === "rejected"
                            ? "error"
                            : "warning"
                        }
                        size="small"
                      />
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {h.user}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {h.date}
                      </Typography>
                    </Stack>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.5 }}
                    >
                      {h.comment}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
              {approvalHistory.length === 0 && (
                <Box sx={{ textAlign: "center", py: 6 }}>
                  <Typography color="text.secondary">
                    No approval history found.
                  </Typography>
                </Box>
              )}
            </Stack>
          </Paper>
        </Box>
      </Box>

      {/* Edit Profile Modal */}
      <EditProfileModal
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        initialValues={currentUser}
        onSubmit={handleProfileUpdate}
      />

      {/* Loading Backdrop */}
      <Backdrop
        sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.modal + 1 }}
        open={updateProfileMutation.isLoading}
      >
        <CircularProgress color="inherit" />
      </Backdrop>

      {/* Success Alert */}
      {updateProfileMutation.isSuccess && updateProfileMutation.data && (
        <AlertPopup
          open={true}
          message={
            updateProfileMutation.data.message || "Profile updated successfully"
          }
          severity="success"
        />
      )}

      {/* Error Alert */}
      {updateProfileMutation.isError && (
        <AlertPopup
          open={true}
          message={
            updateProfileMutation.error?.response?.data?.message ||
            "Failed to update profile. Please try again."
          }
          severity="error"
        />
      )}
    </Box>
  );
};

export default Profile;
