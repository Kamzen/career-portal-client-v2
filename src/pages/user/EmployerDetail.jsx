import React, { useState } from "react";
import {
  Box,
  Container,
  Paper,
  Stack,
  Typography,
  Chip,
  Avatar,
  Button,
  Grid,
  Card,
  CardContent,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  CircularProgress,
  Pagination
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";
import BlockIcon from "@mui/icons-material/Block";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { gradientPrimary } from "../../theme";
import ApiQueries from "../../apiQuries";
import AlertPopup from "../../components/AlertPopup";
import ApproveEmployerModal from "../../components/modals/ApproveEmployerModal";
import RejectEmployerModal from "../../components/modals/RejectEmployerModal";
import DeactivateEmployerModal from "../../components/modals/DeactivateEmployerModal";

const EmployerDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [approveModalOpen, setApproveModalOpen] = useState(false);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [deactivateModalOpen, setDeactivateModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(5);

  const {
    data: employerData,
    isLoading,
    error
  } = useQuery({
    queryKey: ["employer", id],
    queryFn: async () => {
      const response = await ApiQueries.getEmployerById(id);
      return response;
    }
  });

  // Fetch programme windows separately with pagination
  const { data: programmeWindowsData, isLoading: isLoadingWindows } = useQuery({
    queryKey: ["programmeWindows", id, page, pageSize],
    queryFn: async () => {
      const response = await ApiQueries.getProgrammeWindowsByEmployer(
        id,
        page,
        pageSize
      );
      return response;
    },
    enabled: !!id
  });

  const programmeWindows =
    programmeWindowsData?.programmeWindows?.programmeWindows || [];
  const paginationInfo =
    programmeWindowsData?.programmeWindows?.pagination || {};

  // Use pagination info from API response
  const totalWindows = paginationInfo.total || 0;
  const totalPages = paginationInfo.totalPages || 1;
  // API already returns paginated data, so use it directly
  const paginatedWindows = programmeWindows;

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  // Helper function to get the current approval status from the last approval history entry
  const getApprovalStatus = (approvalHistory) => {
    if (!approvalHistory || approvalHistory.length === 0) {
      return { status: "pending", label: "Pending", color: "warning" };
    }
    const lastApproval = approvalHistory[approvalHistory.length - 1];
    const status = lastApproval.approvalStatus;

    if (status === "approved") {
      return { status, label: "Approved", color: "success" };
    } else if (status === "published") {
      return { status, label: "Published", color: "success" };
    } else if (status === "rejected") {
      return { status, label: "Rejected", color: "error" };
    }
    return {
      status,
      label: status.charAt(0).toUpperCase() + status.slice(1),
      color: "warning"
    };
  };

  // Approve employer mutation
  const approveEmployerMutation = useMutation({
    mutationFn: () =>
      ApiQueries.approveEmployer(id, { approvalStatus: "approved" }),
    onSuccess: () => {
      queryClient.invalidateQueries(["employer", id]);
    }
  });

  // Reject employer mutation
  const rejectEmployerMutation = useMutation({
    mutationFn: (comment) => ApiQueries.rejectEmployer(id, comment),
    onSuccess: () => {
      queryClient.invalidateQueries(["employer", id]);
      setRejectModalOpen(false);
    }
  });

  // Deactivate employer mutation
  const deactivateEmployerMutation = useMutation({
    mutationFn: () => ApiQueries.deactivateUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["employer", id]);
    }
  });

  // Activate employer mutation
  const activateEmployerMutation = useMutation({
    mutationFn: () => ApiQueries.activateUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["employer", id]);
    }
  });

  if (isLoading || isLoadingWindows) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "80vh"
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  const employer = employerData?.employer;

  if (error || !employer) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography color="error">Failed to load employer details.</Typography>
      </Container>
    );
  }

  const employerInfo = employer.employerInformation || {};
  const statistics = employer.statistics || {};
  const approvalInfo = employer.approvals?.[0];
  console.log(approvalInfo);
  const memberSince = new Date(
    employer.dateCreated || new Date()
  ).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  });

  const stats = [
    {
      label: "Total Windows",
      value: statistics.totalWindows || programmeWindows.length || 0,
      icon: AssignmentOutlinedIcon
    },
    {
      label: "Open Windows",
      value:
        statistics.totalOpenWindows ||
        programmeWindows.filter((p) => p.approvalStatus === "approved")
          .length ||
        0,
      icon: TrendingUpIcon
    },
    {
      label: "Total Applicants",
      value: statistics.totalApplicants || 0,
      icon: PeopleOutlineIcon
    },
    {
      label: "Member Since",
      value: memberSince,
      icon: CalendarTodayOutlinedIcon
    }
  ];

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

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <IconButton
            onClick={() => navigate(-1)}
            sx={{
              mb: 3,
              bgcolor: "background.paper",
              boxShadow: 2,
              "&:hover": {
                bgcolor: "background.paper",
                transform: "translateX(-4px)"
              },
              transition: "all 0.3s"
            }}
          >
            <ArrowBackIcon />
          </IconButton>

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
                <BusinessOutlinedIcon fontSize="inherit" />
              </Avatar>

              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 900,
                    mb: 1,
                    background: gradientPrimary,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    fontSize: { xs: "2rem", md: "3rem" }
                  }}
                >
                  {employerInfo.companyName || "N/A"}
                </Typography>

                <Stack
                  direction="row"
                  spacing={2}
                  flexWrap="wrap"
                  sx={{ mb: 2 }}
                >
                  <Chip
                    icon={<WorkOutlineRoundedIcon />}
                    label={employerInfo.industry || "N/A"}
                    color="primary"
                    variant="outlined"
                  />
                  <Chip
                    icon={<PeopleOutlineIcon />}
                    label={`${employerInfo.companySize || "N/A"} employees`}
                    variant="outlined"
                  />
                  {approvalInfo && (
                    <Chip
                      label={
                        approvalInfo.approvalStatus === "approved"
                          ? "Approved"
                          : approvalInfo.approvalStatus === "rejected"
                          ? "Rejected"
                          : "Pending"
                      }
                      color={
                        approvalInfo.approvalStatus === "approved"
                          ? "success"
                          : approvalInfo.approvalStatus === "rejected"
                          ? "error"
                          : "warning"
                      }
                    />
                  )}
                  {employer.status === "deactivated" && (
                    <Chip label="Deactivated" color="error" variant="filled" />
                  )}
                </Stack>

                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  <strong>Contact Person:</strong> {employer.firstName}{" "}
                  {employer.lastName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Reg Number:</strong>{" "}
                  {employerInfo.registrationNumber || "N/A"}
                </Typography>

                {approvalInfo &&
                  approvalInfo.approvalStatus === "approved" &&
                  approvalInfo.approver && (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 1 }}
                    >
                      <strong>Approved by:</strong>{" "}
                      {approvalInfo.approver.firstName}{" "}
                      {approvalInfo.approver.lastName} on{" "}
                      {new Date(approvalInfo.approvedAt).toLocaleDateString(
                        "en-US",
                        { month: "long", day: "numeric", year: "numeric" }
                      )}{" "}
                      at{" "}
                      {new Date(approvalInfo.approvedAt).toLocaleTimeString(
                        "en-US",
                        { hour: "2-digit", minute: "2-digit" }
                      )}
                    </Typography>
                  )}

                {approvalInfo &&
                  approvalInfo.approvalStatus === "rejected" &&
                  approvalInfo.approver && (
                    <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                      <strong>Rejected by:</strong>{" "}
                      {approvalInfo.approver.firstName}{" "}
                      {approvalInfo.approver.lastName} on{" "}
                      {new Date(approvalInfo.approvedAt).toLocaleDateString(
                        "en-US",
                        { month: "long", day: "numeric", year: "numeric" }
                      )}{" "}
                      at{" "}
                      {new Date(approvalInfo.approvedAt).toLocaleTimeString(
                        "en-US",
                        { hour: "2-digit", minute: "2-digit" }
                      )}
                      {approvalInfo.comments && (
                        <>
                          <br />
                          <strong>Reason:</strong> {approvalInfo.comments}
                        </>
                      )}
                    </Typography>
                  )}

                {/* Action Buttons */}
                <Stack
                  direction="row"
                  spacing={2}
                  flexWrap="wrap"
                  sx={{ mt: 3 }}
                >
                  {/* Show both buttons if no approvals, show only Approve if rejected */}
                  {Array.isArray(employer.approvals) &&
                    employer.approvals.length === 0 && (
                      <>
                        <Button
                          variant="contained"
                          color="success"
                          startIcon={
                            approveEmployerMutation.isLoading ? (
                              <CircularProgress size={20} color="inherit" />
                            ) : (
                              <CheckCircleOutlineIcon />
                            )
                          }
                          disabled={approveEmployerMutation.isLoading}
                          onClick={() => setApproveModalOpen(true)}
                          sx={{ minWidth: 120 }}
                        >
                          {approveEmployerMutation.isLoading
                            ? "Approving..."
                            : "Approve"}
                        </Button>

                        <Button
                          variant="contained"
                          color="error"
                          startIcon={
                            rejectEmployerMutation.isLoading ? (
                              <CircularProgress size={20} color="inherit" />
                            ) : (
                              <CancelIcon />
                            )
                          }
                          disabled={rejectEmployerMutation.isLoading}
                          onClick={() => setRejectModalOpen(true)}
                          sx={{ minWidth: 120 }}
                        >
                          {rejectEmployerMutation.isLoading
                            ? "Rejecting..."
                            : "Reject"}
                        </Button>
                      </>
                    )}

                  {/* Show Approve button if latest approval is rejected */}
                  {approvalInfo?.approvalStatus === "rejected" && (
                    <Button
                      variant="contained"
                      color="success"
                      startIcon={
                        approveEmployerMutation.isLoading ? (
                          <CircularProgress size={20} color="inherit" />
                        ) : (
                          <CheckCircleOutlineIcon />
                        )
                      }
                      disabled={approveEmployerMutation.isLoading}
                      onClick={() => setApproveModalOpen(true)}
                      sx={{ minWidth: 120 }}
                    >
                      {approveEmployerMutation.isLoading
                        ? "Approving..."
                        : "Approve"}
                    </Button>
                  )}

                  {/* Deactivate button - show only if active and approved */}
                  {employer.status === "active" &&
                    approvalInfo?.approvalStatus === "approved" && (
                      <Button
                        variant="contained"
                        color="warning"
                        startIcon={
                          deactivateEmployerMutation.isLoading ? (
                            <CircularProgress size={20} color="inherit" />
                          ) : (
                            <BlockIcon />
                          )
                        }
                        disabled={deactivateEmployerMutation.isLoading}
                        onClick={() => setDeactivateModalOpen(true)}
                        sx={{ minWidth: 120 }}
                      >
                        {deactivateEmployerMutation.isLoading
                          ? "Deactivating..."
                          : "Deactivate"}
                      </Button>
                    )}

                  {/* Activate button - show only if deactivated and approved */}
                  {employer.status === "deactivated" &&
                    approvalInfo?.approvalStatus === "approved" && (
                      <Button
                        variant="contained"
                        color="success"
                        startIcon={
                          activateEmployerMutation.isLoading ? (
                            <CircularProgress size={20} color="inherit" />
                          ) : (
                            <CheckCircleIcon />
                          )
                        }
                        disabled={activateEmployerMutation.isLoading}
                        onClick={() => activateEmployerMutation.mutate()}
                        sx={{ minWidth: 120 }}
                      >
                        {activateEmployerMutation.isLoading
                          ? "Activating..."
                          : "Activate"}
                      </Button>
                    )}
                </Stack>
              </Box>
            </Stack>
          </Paper>
        </Container>
      </Box>

      {/* Stats Section */}
      <Container maxWidth="lg" sx={{ mt: -4, position: "relative", zIndex: 2 }}>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat, index) => (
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
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: 6
                  }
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
                      <Typography variant="h4" sx={{ fontWeight: 800 }}>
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

        {/* Contact Information & Programmes */}
        <Grid container spacing={3}>
          {/* Contact Information */}
          <Grid item xs={12} md={4}>
            <Paper
              sx={{
                p: 3,
                height: "100%",
                borderRadius: 2,
                border: (theme) => `1px solid ${theme.palette.divider}`
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                Contact Information
              </Typography>
              <Divider sx={{ mb: 3 }} />

              <List>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <EmailOutlinedIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Email"
                    secondary={employer.email}
                    primaryTypographyProps={{
                      variant: "body2",
                      color: "text.secondary"
                    }}
                    secondaryTypographyProps={{
                      variant: "body1",
                      sx: { wordBreak: "break-word" }
                    }}
                  />
                </ListItem>

                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <PhoneOutlinedIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Phone"
                    secondary={employerInfo.contactNumber || "N/A"}
                    primaryTypographyProps={{
                      variant: "body2",
                      color: "text.secondary"
                    }}
                    secondaryTypographyProps={{ variant: "body1" }}
                  />
                </ListItem>

                {employerInfo.website && (
                  <ListItem sx={{ px: 0 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <LanguageOutlinedIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText
                      primary="Website"
                      secondary={
                        <a
                          href={employerInfo.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "inherit", textDecoration: "none" }}
                        >
                          {employerInfo.website}
                        </a>
                      }
                      primaryTypographyProps={{
                        variant: "body2",
                        color: "text.secondary"
                      }}
                      secondaryTypographyProps={{
                        variant: "body1",
                        sx: { wordBreak: "break-word" }
                      }}
                    />
                  </ListItem>
                )}

                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <LocationOnOutlinedIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Location"
                    secondary="South Africa"
                    primaryTypographyProps={{
                      variant: "body2",
                      color: "text.secondary"
                    }}
                    secondaryTypographyProps={{ variant: "body1" }}
                  />
                </ListItem>
              </List>
            </Paper>
          </Grid>

          {/* Posted Programmes */}
          <Grid item xs={12} md={8}>
            <Paper
              sx={{
                p: 3,
                borderRadius: 2,
                border: (theme) => `1px solid ${theme.palette.divider}`
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                Posted Programmes ({totalWindows})
              </Typography>
              <Divider sx={{ mb: 3 }} />

              <Stack spacing={2}>
                {paginatedWindows.map((programmeWindow) => (
                  <Card
                    key={programmeWindow.id}
                    variant="outlined"
                    sx={{
                      transition: "all 0.2s",
                      "&:hover": {
                        boxShadow: 3,
                        transform: "translateX(4px)"
                      }
                    }}
                  >
                    <CardContent>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="flex-start"
                        spacing={2}
                      >
                        <Box sx={{ flex: 1 }}>
                          <Typography
                            variant="h6"
                            sx={{ fontWeight: 700, mb: 1 }}
                          >
                            {programmeWindow.programmeWindowName}
                          </Typography>
                          {programmeWindow.description && (
                            <Box
                              sx={{
                                mb: 1,
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                "& p": {
                                  margin: 0,
                                  marginBottom: "0.5em",
                                  display: "inline"
                                },
                                "& p:last-child": { marginBottom: 0 },
                                "& ul, & ol": {
                                  marginTop: "0.5em",
                                  marginBottom: "0.5em",
                                  paddingLeft: "1.5em"
                                },
                                "& h1, & h2, & h3, & h4, & h5, & h6": {
                                  marginTop: "0.5em",
                                  marginBottom: "0.5em",
                                  fontWeight: 600,
                                  display: "inline"
                                },
                                "& a": {
                                  color: "primary.main",
                                  textDecoration: "none",
                                  "&:hover": { textDecoration: "underline" }
                                },
                                "& img": {
                                  maxWidth: "100%",
                                  height: "auto",
                                  borderRadius: 1
                                },
                                fontSize: "0.875rem",
                                color: "text.secondary",
                                lineHeight: 1.6
                              }}
                              dangerouslySetInnerHTML={{
                                __html: programmeWindow.description
                              }}
                            />
                          )}
                          <Stack
                            direction="row"
                            spacing={1}
                            flexWrap="wrap"
                            sx={{ mb: 1 }}
                          >
                            {programmeWindow.programme && (
                              <Chip
                                label={programmeWindow.programme.title}
                                size="small"
                                color="primary"
                                variant="outlined"
                              />
                            )}
                            <Chip
                              label={
                                getApprovalStatus(
                                  programmeWindow.approvalHistory
                                ).label
                              }
                              size="small"
                              color={
                                getApprovalStatus(
                                  programmeWindow.approvalHistory
                                ).color
                              }
                            />
                            {programmeWindow.programme?.duration && (
                              <Chip
                                label={`Duration: ${programmeWindow.programme.duration}`}
                                size="small"
                              />
                            )}
                            <Chip
                              label={`Applications: ${
                                programmeWindow.applicationsCount || 0
                              }`}
                              size="small"
                              color="info"
                              variant="outlined"
                            />
                          </Stack>
                          <Typography variant="body2" color="text.secondary">
                            Open:{" "}
                            {new Date(
                              programmeWindow.openDate
                            ).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric"
                            })}{" "}
                            - Close:{" "}
                            {new Date(
                              programmeWindow.closeDate
                            ).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric"
                            })}
                          </Typography>
                        </Box>
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() =>
                            navigate(`/programme-window/${programmeWindow.id}`)
                          }
                          sx={{
                            minWidth: 100,
                            whiteSpace: "nowrap"
                          }}
                        >
                          View Details
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}

                {paginatedWindows.length === 0 && (
                  <Box sx={{ textAlign: "center", py: 6 }}>
                    <Typography color="text.secondary" sx={{ mb: 2 }}>
                      No programmes posted yet.
                    </Typography>
                  </Box>
                )}
              </Stack>

              {/* Pagination */}
              {totalPages > 1 && (
                <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                  <Pagination
                    count={totalPages}
                    page={page}
                    onChange={handlePageChange}
                    color="primary"
                    size="large"
                    showFirstButton
                    showLastButton
                  />
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Approve Employer Modal */}

      <ApproveEmployerModal
        open={approveModalOpen}
        onClose={() => setApproveModalOpen(false)}
        onConfirm={() => {
          approveEmployerMutation.mutate();
          setApproveModalOpen(false);
        }}
        isLoading={approveEmployerMutation.isLoading}
        employer={employer}
        employerInfo={employerInfo}
      />

      {/* Reject Employer Modal */}
      <RejectEmployerModal
        open={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        onConfirm={(comment) => rejectEmployerMutation.mutate(comment)}
        isLoading={rejectEmployerMutation.isLoading}
        employer={employer}
        employerInfo={employerInfo}
      />

      {/* Deactivate Employer Modal */}
      <DeactivateEmployerModal
        open={deactivateModalOpen}
        onClose={() => setDeactivateModalOpen(false)}
        onConfirm={() => {
          deactivateEmployerMutation.mutate();
          setDeactivateModalOpen(false);
        }}
        isLoading={deactivateEmployerMutation.isLoading}
        employer={employer}
      />

      {/* Success/Error Alerts */}
      <AlertPopup
        open={approveEmployerMutation.isSuccess}
        message="Employer approved successfully"
        severity="success"
        onClose={() => approveEmployerMutation.reset()}
      />
      <AlertPopup
        open={approveEmployerMutation.isError}
        message={`Error approving employer: ${
          approveEmployerMutation.error?.message || "Unknown error"
        }`}
        severity="error"
        onClose={() => approveEmployerMutation.reset()}
      />
      <AlertPopup
        open={rejectEmployerMutation.isSuccess}
        message="Employer rejected successfully"
        severity="success"
        onClose={() => rejectEmployerMutation.reset()}
      />
      <AlertPopup
        open={rejectEmployerMutation.isError}
        message={`Error rejecting employer: ${
          rejectEmployerMutation.error?.message || "Unknown error"
        }`}
        severity="error"
        onClose={() => rejectEmployerMutation.reset()}
      />
      <AlertPopup
        open={deactivateEmployerMutation.isSuccess}
        message="Employer deactivated successfully"
        severity="warning"
        onClose={() => deactivateEmployerMutation.reset()}
      />
      <AlertPopup
        open={deactivateEmployerMutation.isError}
        message={`Error deactivating employer: ${
          deactivateEmployerMutation.error?.message || "Unknown error"
        }`}
        severity="error"
        onClose={() => deactivateEmployerMutation.reset()}
      />
      <AlertPopup
        open={activateEmployerMutation.isSuccess}
        message="Employer activated successfully"
        severity="success"
        onClose={() => activateEmployerMutation.reset()}
      />
      <AlertPopup
        open={activateEmployerMutation.isError}
        message={`Error activating employer: ${
          activateEmployerMutation.error?.message || "Unknown error"
        }`}
        severity="error"
        onClose={() => activateEmployerMutation.reset()}
      />
    </Box>
  );
};

export default EmployerDetail;
