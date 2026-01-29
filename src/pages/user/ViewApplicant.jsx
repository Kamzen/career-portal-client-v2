import React, { useState } from "react";
import {
  Box,
  Container,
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
  Tab,
  Tabs,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  CircularProgress,
  Alert
} from "@mui/material";
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent
} from "@mui/lab";
import { alpha } from "@mui/material/styles";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import SchoolIcon from "@mui/icons-material/School";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import PendingIcon from "@mui/icons-material/Pending";
import DescriptionIcon from "@mui/icons-material/Description";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import EmailIcon from "@mui/icons-material/Email";
import DownloadIcon from "@mui/icons-material/Download";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import PendingOutlinedIcon from "@mui/icons-material/PendingOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import { gradientPrimary } from "../../theme";
import ViewApplicationModal from "../../components/modals/ViewApplicationModal";
import ApproveApplicationModal from "../../components/modals/ApproveApplicationModal";
import RejectApplicationModal from "../../components/modals/RejectApplicationModal";
import ApiQueries from "../../apiQuries";

const ViewApplicant = () => {
  const navigate = useNavigate();
  const { applicationId } = useParams();
  const [activeTab, setActiveTab] = useState(0);
  const [openApplicationModal, setOpenApplicationModal] = useState(false);
  const [openApproveModal, setOpenApproveModal] = useState(false);
  const [openRejectModal, setOpenRejectModal] = useState(false);

  // Fetch applicant data from API
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["learnerApplication", applicationId],
    queryFn: () => ApiQueries.getLearnerApplication(applicationId),
    enabled: !!applicationId
  });

  const learnerProfile = data?.learnerProfile;
  const applicant = learnerProfile?.learner;
  const currentApplication = learnerProfile?.currentApplication;

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleDownloadDocument = (filename) => {
    const downloadUrl = `${process.env.REACT_APP_API_URL}/student/downloadDocument?filename=${filename}`;
    window.open(downloadUrl, "_blank");
  };

  const handleApprove = () => {
    // Validate application has all required documents
    const hasAllDocuments = currentApplication?.uploadedDocuments?.length > 0;
    const hasAllAnswers = currentApplication?.answeredQuestions?.length > 0;

    if (!hasAllDocuments) {
      alert(
        "This application is missing required documents. Please check before approving."
      );
      return;
    }

    if (!hasAllAnswers) {
      alert(
        "This application has not answered all required questions. Please check before approving."
      );
      return;
    }

    setOpenApproveModal(true);
  };

  const handleReject = () => {
    // Validate that we have application data before allowing rejection
    if (!currentApplication?.id) {
      alert("Unable to reject: Application data is missing.");
      return;
    }

    setOpenRejectModal(true);
  };

  const handleApproveSubmit = ({ applicationId, reviewComments }) => {
    // Application will be approved via API call in ApproveApplicationModal
    // This handler is called after successful API response
    console.log("Application approved:", { applicationId, reviewComments });
    setOpenApproveModal(false);
  };

  const handleRejectSubmit = ({ applicationId, reviewComments }) => {
    // Application will be rejected via API call in RejectApplicationModal
    // This handler is called after successful API response
    console.log("Application rejected:", { applicationId, reviewComments });
    setOpenRejectModal(false);
  };

  const handleOpenApplicationModal = () => {
    setOpenApplicationModal(true);
  };

  const handleCloseApplicationModal = () => {
    setOpenApplicationModal(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved":
        return "success";
      case "Pending":
        return "warning";
      case "Rejected":
        return "error";
      default:
        return "default";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Approved":
        return <CheckCircleIcon />;
      case "Pending":
        return <PendingIcon />;
      case "Rejected":
        return <CancelIcon />;
      default:
        return null;
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "background.default",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Stack alignItems="center" spacing={2}>
          <CircularProgress size={60} />
          <Typography variant="body1" color="text.secondary">
            Loading applicant details...
          </Typography>
        </Stack>
      </Box>
    );
  }

  // Error state
  if (isError || !applicant) {
    return (
      <Box sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 6 }}>
        <Container maxWidth="xl" sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
          <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
            <IconButton
              onClick={() => navigate(-1)}
              sx={{
                bgcolor: "background.paper",
                border: 1,
                borderColor: "divider"
              }}
            >
              <ArrowBackIcon />
            </IconButton>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>
              Applicant Details
            </Typography>
          </Stack>
          <Alert severity="error" sx={{ mt: 3 }}>
            {error?.response?.data?.message ||
              "Failed to load applicant details. Please try again."}
          </Alert>
        </Container>
      </Box>
    );
  }

  const approvedApplications =
    learnerProfile?.applicationHistory?.filter(
      (app) => app?.applicationStatus?.toLowerCase() === "approved"
    ) || [];

  const getInitials = () => {
    return `${applicant.firstName?.[0] || ""}${applicant.lastName?.[0] || ""}`;
  };

  console.log("Applicant Data:", applicant?.basicEducation);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 6 }}>
      <Container maxWidth="xl" sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
        {/* Header */}
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
          <IconButton
            onClick={() => navigate(-1)}
            sx={{
              bgcolor: "background.paper",
              border: 1,
              borderColor: "divider",
              "&:hover": { bgcolor: alpha("#000", 0.05) }
            }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>
              Applicant Details
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Student ID: {applicant.studentId}
            </Typography>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button
              variant="outlined"
              startIcon={<EmailIcon />}
              sx={{ borderWidth: 2 }}
            >
              Contact
            </Button>
            <Button
              variant="outlined"
              color="error"
              startIcon={<CancelOutlinedIcon />}
              onClick={handleReject}
              disabled={
                currentApplication?.applicationStatus?.toLowerCase() ===
                  "rejected" ||
                currentApplication?.applicationStatus?.toLowerCase() ===
                  "approved"
              }
              title={
                currentApplication?.applicationStatus?.toLowerCase() ===
                "rejected"
                  ? "This application has already been rejected"
                  : currentApplication?.applicationStatus?.toLowerCase() ===
                    "approved"
                  ? "This application has already been approved"
                  : ""
              }
              sx={{ borderWidth: 2 }}
            >
              Reject
            </Button>
            <Button
              variant="contained"
              color="success"
              startIcon={<CheckCircleOutlineIcon />}
              onClick={handleApprove}
              disabled={
                currentApplication?.applicationStatus?.toLowerCase() ===
                  "approved" ||
                currentApplication?.applicationStatus?.toLowerCase() ===
                  "rejected" ||
                !currentApplication?.uploadedDocuments?.length ||
                !currentApplication?.answeredQuestions?.length
              }
              title={
                currentApplication?.applicationStatus?.toLowerCase() ===
                "approved"
                  ? "This application has already been approved"
                  : currentApplication?.applicationStatus?.toLowerCase() ===
                    "rejected"
                  ? "This application has been rejected"
                  : !currentApplication?.uploadedDocuments?.length ||
                    !currentApplication?.answeredQuestions?.length
                  ? "All documents and questions must be submitted before approval"
                  : ""
              }
              sx={{
                fontWeight: 600
              }}
            >
              Approve
            </Button>
            <Button
              variant="contained"
              startIcon={<DownloadIcon />}
              sx={{
                backgroundImage: gradientPrimary,
                color: "#fff"
              }}
            >
              Export Profile
            </Button>
          </Stack>
        </Stack>

        {/* Application History Alert - Show if approved in other windows */}
        {approvedApplications?.length > 0 && (
          <Paper
            sx={{
              p: 2,
              mb: 3,
              bgcolor: (theme) => alpha(theme.palette.warning.main, 0.1),
              border: 1,
              borderColor: "warning.main"
            }}
          >
            <Stack direction="row" alignItems="center" spacing={2}>
              <CancelOutlinedIcon color="warning" fontSize="large" />
              <Box>
                <Typography
                  variant="subtitle1"
                  fontWeight={700}
                  color="warning.main"
                >
                  Previous FASSET Programme Participation
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  This applicant cannot be considered as they have previously
                  participated in a FASSET programme:{" "}
                  {approvedApplications
                    ?.map((app) => app?.programme)
                    .join(", ") || "N/A"}
                  . Applicants who have already benefited from FASSET programmes
                  are not eligible for additional programmes.
                </Typography>
              </Box>
            </Stack>
          </Paper>
        )}

        <Grid container spacing={3}>
          {/* Left Column - Profile Overview */}
          <Grid item xs={12} md={4}>
            {/* Profile Card */}
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Stack alignItems="center" spacing={2}>
                  <Avatar
                    sx={{
                      width: 120,
                      height: 120,
                      fontSize: "3rem",
                      bgcolor: "primary.main"
                    }}
                  >
                    {getInitials()}
                  </Avatar>
                  <Box textAlign="center">
                    <Typography variant="h5" fontWeight={700}>
                      {applicant.firstName} {applicant.middleName}{" "}
                      {applicant.lastName}
                    </Typography>
                    <Chip
                      label={applicant.status}
                      color="success"
                      size="small"
                      sx={{ mt: 1 }}
                    />
                  </Box>
                  <Divider sx={{ width: "100%" }} />
                  <Stack spacing={2} width="100%">
                    <Stack direction="row" spacing={1} alignItems="center">
                      <EmailOutlinedIcon color="action" fontSize="small" />
                      <Typography variant="body2">{applicant.email}</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <PhoneOutlinedIcon color="action" fontSize="small" />
                      <Typography variant="body2">
                        {applicant.studentInformation?.mobileNumber}
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <LocationOnOutlinedIcon color="action" fontSize="small" />
                      <Typography variant="body2">
                        {applicant.studentAddress?.city},{" "}
                        {applicant.studentAddress?.province}
                      </Typography>
                    </Stack>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  Application Statistics
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Stack spacing={2}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      Total Applications
                    </Typography>
                    <Typography variant="body2" fontWeight={700}>
                      {learnerProfile?.applicationStatistics?.total ??
                        (learnerProfile?.applicationHistory?.length || 0)}
                    </Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Stack direction="row" spacing={1} alignItems="center">
                      <CheckCircleOutlineIcon
                        fontSize="small"
                        sx={{ color: "success.main" }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        Approved
                      </Typography>
                    </Stack>
                    <Typography
                      variant="body2"
                      fontWeight={700}
                      color="success.main"
                    >
                      {learnerProfile?.applicationStatistics?.approved ??
                        (learnerProfile?.applicationHistory || []).filter(
                          (a) =>
                            a?.applicationStatus?.toLowerCase() === "approved"
                        ).length}
                    </Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Stack direction="row" spacing={1} alignItems="center">
                      <PendingOutlinedIcon
                        fontSize="small"
                        sx={{ color: "warning.main" }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        Pending
                      </Typography>
                    </Stack>
                    <Typography
                      variant="body2"
                      fontWeight={700}
                      color="warning.main"
                    >
                      {learnerProfile?.applicationStatistics?.pending ??
                        (learnerProfile?.applicationHistory || []).filter(
                          (a) =>
                            a?.applicationStatus?.toLowerCase() === "pending"
                        ).length}
                    </Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Stack direction="row" spacing={1} alignItems="center">
                      <CancelOutlinedIcon
                        fontSize="small"
                        sx={{ color: "error.main" }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        Rejected
                      </Typography>
                    </Stack>
                    <Typography
                      variant="body2"
                      fontWeight={700}
                      color="error.main"
                    >
                      {learnerProfile?.applicationStatistics?.rejected ??
                        (learnerProfile?.applicationHistory || []).filter(
                          (a) =>
                            a?.applicationStatus?.toLowerCase() === "rejected"
                        ).length}
                    </Typography>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          {/* Right Column - Detailed Information */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ borderRadius: 2 }}>
              <Tabs
                value={activeTab}
                onChange={handleTabChange}
                sx={{
                  borderBottom: 1,
                  borderColor: "divider",
                  px: 2
                }}
              >
                <Tab label="Application History" />
                <Tab label="Personal Details" />
                <Tab label="Education" />
                <Tab label="Documents" />
              </Tabs>

              <Box sx={{ p: 3 }}>
                {/* Tab 0: Application History */}
                {activeTab === 0 && (
                  <Box>
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      mb={3}
                    >
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <EventAvailableIcon color="primary" />
                        <Typography variant="h6" fontWeight={700}>
                          Application History
                        </Typography>
                      </Stack>
                    </Stack>

                    {/* Current Application Card */}
                    <Card
                      sx={{
                        mb: 3,
                        border: 2,
                        borderColor: "primary.main",
                        bgcolor: (theme) =>
                          alpha(theme.palette.primary.main, 0.05)
                      }}
                    >
                      <CardContent>
                        <Stack spacing={2}>
                          <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="start"
                          >
                            <Box>
                              <Chip
                                label="Current Application"
                                color="primary"
                                size="small"
                                sx={{ mb: 1, fontWeight: 700 }}
                              />
                              <Typography variant="h6" fontWeight={700}>
                                {
                                  currentApplication?.programmeWindow?.programme
                                    ?.title
                                }
                              </Typography>
                              <Typography
                                variant="body2"
                                color="primary.main"
                                fontWeight={600}
                              >
                                {
                                  currentApplication?.programmeWindow?.user
                                    ?.employerInformation?.companyName
                                }
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                Applied:{" "}
                                {currentApplication?.appliedDate
                                  ? new Date(
                                      currentApplication.appliedDate
                                    ).toLocaleString("en-ZA", {
                                      day: "2-digit",
                                      month: "long",
                                      year: "numeric",
                                      hour: "2-digit",
                                      minute: "2-digit"
                                    })
                                  : "N/A"}
                              </Typography>
                            </Box>
                            <Chip
                              label={
                                currentApplication?.applicationStatus
                                  ?.charAt(0)
                                  .toUpperCase() +
                                  currentApplication?.applicationStatus?.slice(
                                    1
                                  ) || "Pending"
                              }
                              color={getStatusColor(
                                currentApplication?.applicationStatus
                                  ?.charAt(0)
                                  .toUpperCase() +
                                  currentApplication?.applicationStatus?.slice(
                                    1
                                  )
                              )}
                              sx={{ fontWeight: 700 }}
                            />
                          </Stack>
                          <Divider />
                          <Stack direction="row" spacing={2}>
                            <Button
                              variant="contained"
                              startIcon={<VisibilityOutlinedIcon />}
                              onClick={handleOpenApplicationModal}
                              sx={{
                                backgroundImage: gradientPrimary,
                                color: "#fff"
                              }}
                            >
                              View Full Application
                            </Button>
                            <Stack direction="row" spacing={1}>
                              <Chip
                                icon={<QuestionAnswerIcon />}
                                label={`${
                                  currentApplication?.answeredQuestionsCount ||
                                  0
                                } Questions Answered`}
                                variant="outlined"
                                color="primary"
                              />
                              <Chip
                                icon={<AttachFileIcon />}
                                label={`${
                                  currentApplication?.uploadedDocumentsCount ||
                                  0
                                } Documents`}
                                variant="outlined"
                                color="primary"
                              />
                            </Stack>
                          </Stack>
                        </Stack>
                      </CardContent>
                    </Card>

                    <Typography
                      variant="subtitle2"
                      color="text.secondary"
                      sx={{ mb: 2, mt: 3 }}
                    >
                      Previous Applications
                    </Typography>

                    <Timeline position="right">
                      {learnerProfile?.applicationHistory?.map((app, index) => (
                        <TimelineItem key={app?.id}>
                          <TimelineOppositeContent
                            color="text.secondary"
                            sx={{ flex: 0.3 }}
                          >
                            <Typography variant="caption" display="block">
                              {app?.dateCreated
                                ? new Date(app.dateCreated).toLocaleString(
                                    "en-ZA",
                                    {
                                      day: "2-digit",
                                      month: "short",
                                      year: "numeric",
                                      hour: "2-digit",
                                      minute: "2-digit"
                                    }
                                  )
                                : "N/A"}
                            </Typography>
                            <Typography variant="caption" color="text.disabled">
                              {app?.programmeWindow?.programmeWindowName}
                            </Typography>
                          </TimelineOppositeContent>
                          <TimelineSeparator>
                            <TimelineDot
                              color={getStatusColor(
                                app?.applicationStatus
                                  ?.charAt(0)
                                  .toUpperCase() +
                                  app?.applicationStatus?.slice(1)
                              )}
                              sx={{ p: 1 }}
                            >
                              {getStatusIcon(
                                app?.applicationStatus
                                  ?.charAt(0)
                                  .toUpperCase() +
                                  app?.applicationStatus?.slice(1)
                              )}
                            </TimelineDot>
                            {index <
                              (learnerProfile?.applicationHistory?.length ||
                                0) -
                                1 && <TimelineConnector />}
                          </TimelineSeparator>
                          <TimelineContent>
                            <Card
                              sx={{
                                mb: 2,
                                border: 1,
                                borderColor: "divider",
                                bgcolor: (theme) =>
                                  app?.applicationStatus?.toLowerCase() ===
                                  "approved"
                                    ? alpha(theme.palette.success.main, 0.05)
                                    : app?.applicationStatus?.toLowerCase() ===
                                      "rejected"
                                    ? alpha(theme.palette.error.main, 0.05)
                                    : "background.paper"
                              }}
                            >
                              <CardContent>
                                <Stack
                                  direction="row"
                                  justifyContent="space-between"
                                  alignItems="start"
                                  mb={1}
                                >
                                  <Box>
                                    <Typography
                                      variant="subtitle1"
                                      fontWeight={700}
                                    >
                                      {app?.programmeWindow?.programme?.title}
                                    </Typography>
                                    <Typography
                                      variant="body2"
                                      color="primary.main"
                                      fontWeight={600}
                                    >
                                      {
                                        app?.programmeWindow?.user
                                          ?.employerInformation?.companyName
                                      }
                                    </Typography>
                                  </Box>
                                  <Chip
                                    label={
                                      app?.applicationStatus
                                        ?.charAt(0)
                                        .toUpperCase() +
                                        app?.applicationStatus?.slice(1) ||
                                      "Pending"
                                    }
                                    color={getStatusColor(
                                      app?.applicationStatus
                                        ?.charAt(0)
                                        .toUpperCase() +
                                        app?.applicationStatus?.slice(1)
                                    )}
                                    size="small"
                                  />
                                </Stack>
                                {app?.reviewedAt && (
                                  <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    gutterBottom
                                  >
                                    Reviewed on:{" "}
                                    {new Date(
                                      app.reviewedAt
                                    ).toLocaleDateString("en-ZA")}
                                  </Typography>
                                )}
                                {app?.reviewComments && (
                                  <Paper
                                    sx={{
                                      p: 1.5,
                                      mt: 1,
                                      bgcolor: (theme) =>
                                        alpha(theme.palette.primary.main, 0.05)
                                    }}
                                  >
                                    <Typography
                                      variant="caption"
                                      color="text.secondary"
                                      display="block"
                                    >
                                      Reviewer Comments:
                                    </Typography>
                                    <Typography variant="body2">
                                      {app.reviewComments}
                                    </Typography>
                                  </Paper>
                                )}
                              </CardContent>
                            </Card>
                          </TimelineContent>
                        </TimelineItem>
                      ))}
                    </Timeline>
                  </Box>
                )}

                {/* Tab 1: Personal Details */}
                {activeTab === 1 && (
                  <Box>
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1}
                      mb={3}
                    >
                      <AssignmentIndIcon color="primary" />
                      <Typography variant="h6" fontWeight={700}>
                        Personal Information
                      </Typography>
                    </Stack>
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="caption" color="text.secondary">
                          Full Name
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {applicant.firstName} {applicant.middleName}{" "}
                          {applicant.lastName}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="caption" color="text.secondary">
                          Mobile Number
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {applicant.studentInformation?.mobileNumber}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="caption" color="text.secondary">
                          ID Number
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {applicant.studentInformation?.identificationNumber}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="caption" color="text.secondary">
                          Passport Number
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {applicant.studentInformation?.passportNumber ||
                            "N/A"}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="caption" color="text.secondary">
                          Race
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {applicant.studentInformation?.race}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="caption" color="text.secondary">
                          Disability
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {applicant.studentInformation?.disbility || "None"}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="caption" color="text.secondary">
                          RSA Citizen
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {applicant.studentInformation?.rsaId}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="caption" color="text.secondary">
                          Career Status
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {applicant.studentInformation?.careerStatus}
                        </Typography>
                      </Grid>
                    </Grid>

                    <Divider sx={{ my: 3 }} />

                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1}
                      mb={3}
                    >
                      <LocationOnOutlinedIcon color="primary" />
                      <Typography variant="h6" fontWeight={700}>
                        Address Information
                      </Typography>
                    </Stack>
                    <Grid container spacing={3}>
                      <Grid item xs={12}>
                        <Typography variant="caption" color="text.secondary">
                          Street Address
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {applicant.studentAddress?.streetNumber}{" "}
                          {applicant.studentAddress?.streetName}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="caption" color="text.secondary">
                          Suburb
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {applicant.studentAddress?.suburb}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="caption" color="text.secondary">
                          City
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {applicant.studentAddress?.city}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="caption" color="text.secondary">
                          Province
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {applicant.studentAddress?.province}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Typography variant="caption" color="text.secondary">
                          Postal Code
                        </Typography>
                        <Typography variant="body1" fontWeight={600}>
                          {applicant.studentAddress?.postalCode}
                        </Typography>
                      </Grid>
                    </Grid>
                  </Box>
                )}

                {/* Tab 2: Education */}
                {activeTab === 2 && (
                  <Box>
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1}
                      mb={3}
                    >
                      <SchoolIcon color="primary" />
                      <Typography variant="h6" fontWeight={700}>
                        Education Background
                      </Typography>
                    </Stack>

                    {/* Basic Education */}
                    {applicant.basicEducation && (
                      <Card sx={{ mb: 3, border: 1, borderColor: "divider" }}>
                        <CardContent>
                          <Typography
                            variant="subtitle1"
                            fontWeight={700}
                            gutterBottom
                          >
                            Basic Education
                          </Typography>
                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                School
                              </Typography>
                              <Typography variant="body2" fontWeight={600}>
                                {applicant.basicEducation.school}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                Grade
                              </Typography>
                              <Typography variant="body2" fontWeight={600}>
                                {applicant.basicEducation.grade}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                City
                              </Typography>
                              <Typography variant="body2" fontWeight={600}>
                                {applicant.basicEducation.city}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                Province
                              </Typography>
                              <Typography variant="body2" fontWeight={600}>
                                {applicant.basicEducation.province}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                Completed
                              </Typography>
                              <Typography variant="body2" fontWeight={600}>
                                {applicant.basicEducation.completed
                                  ? "Yes"
                                  : "No"}
                              </Typography>
                            </Grid>
                            {applicant.basicEducation.subjects &&
                              applicant.basicEducation.subjects.length > 0 && (
                                <Grid item xs={12}>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    display="block"
                                    mb={1}
                                  >
                                    Subject Results
                                  </Typography>
                                  <Grid container spacing={1}>
                                    {applicant.basicEducation.subjects.map(
                                      (subject, index) => (
                                        <Grid item xs={12} sm={6} key={index}>
                                          <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            sx={{
                                              p: 1,
                                              bgcolor: (theme) =>
                                                alpha(
                                                  theme.palette.primary.main,
                                                  0.05
                                                ),
                                              borderRadius: 1
                                            }}
                                          >
                                            <Typography variant="body2">
                                              {subject.name}
                                            </Typography>
                                            <Typography
                                              variant="body2"
                                              fontWeight={700}
                                              color="primary"
                                            >
                                              {subject.percentage}%
                                            </Typography>
                                          </Stack>
                                        </Grid>
                                      )
                                    )}
                                  </Grid>
                                </Grid>
                              )}
                          </Grid>
                        </CardContent>
                      </Card>
                    )}

                    {/* Tertiary Education */}
                    <Card sx={{ mb: 3, border: 1, borderColor: "divider" }}>
                      <CardContent>
                        <Typography
                          variant="subtitle1"
                          fontWeight={700}
                          gutterBottom
                        >
                          Tertiary Education
                        </Typography>
                        <Stack spacing={2}>
                          {applicant.tertiaryEducation?.map((edu, index) => (
                            <Paper
                              key={index}
                              sx={{
                                p: 2,
                                bgcolor: (theme) =>
                                  alpha(theme.palette.primary.main, 0.05)
                              }}
                            >
                              <Grid container spacing={2}>
                                <Grid item xs={12}>
                                  <Typography variant="body1" fontWeight={700}>
                                    {edu.educationLevel}
                                  </Typography>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    Institution
                                  </Typography>
                                  <Typography variant="body2">
                                    {edu.institution}
                                  </Typography>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    Field of Study
                                  </Typography>
                                  <Typography variant="body2">
                                    {edu.fieldOfStudy}
                                  </Typography>
                                </Grid>
                                <Grid item xs={12} sm={4}>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    Start Year
                                  </Typography>
                                  <Typography variant="body2">
                                    {edu.startYear}
                                  </Typography>
                                </Grid>
                                <Grid item xs={12} sm={4}>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    End Year
                                  </Typography>
                                  <Typography variant="body2">
                                    {edu.endYear || "In Progress"}
                                  </Typography>
                                </Grid>
                                <Grid item xs={12} sm={4}>
                                  <Chip
                                    label={edu.status}
                                    color={
                                      edu.status?.toLowerCase() === "completed"
                                        ? "success"
                                        : "warning"
                                    }
                                    size="small"
                                  />
                                </Grid>
                              </Grid>
                            </Paper>
                          ))}
                        </Stack>
                      </CardContent>
                    </Card>

                    {/* Skills */}
                    <Card sx={{ mb: 3, border: 1, borderColor: "divider" }}>
                      <CardContent>
                        <Typography
                          variant="subtitle1"
                          fontWeight={700}
                          gutterBottom
                        >
                          Professional Skills
                        </Typography>
                        <Stack direction="row" flexWrap="wrap" gap={1}>
                          {applicant.skills?.map((skill, index) => (
                            <Chip
                              key={index}
                              label={`${skill.skill} - ${skill.skillLevel}`}
                              color="primary"
                              variant="outlined"
                            />
                          ))}
                        </Stack>
                      </CardContent>
                    </Card>

                    {/* Certifications */}
                    <Card sx={{ border: 1, borderColor: "divider" }}>
                      <CardContent>
                        <Typography
                          variant="subtitle1"
                          fontWeight={700}
                          gutterBottom
                        >
                          Certifications
                        </Typography>
                        <List>
                          {applicant.certificates?.map((cert, index) => (
                            <ListItem
                              key={index}
                              divider={
                                index <
                                (applicant.certificates?.length || 0) - 1
                              }
                            >
                              <ListItemIcon>
                                <CheckCircleIcon color="success" />
                              </ListItemIcon>
                              <ListItemText
                                primary={cert.course}
                                secondary={`${cert.year} • ${cert.originalFileName}`}
                              />
                            </ListItem>
                          ))}
                        </List>
                      </CardContent>
                    </Card>
                  </Box>
                )}

                {/* Tab 3: Documents */}
                {activeTab === 3 && (
                  <Box>
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1}
                      mb={3}
                    >
                      <DescriptionIcon color="primary" />
                      <Typography variant="h6" fontWeight={700}>
                        Attached Documents
                      </Typography>
                    </Stack>
                    <Grid container spacing={2}>
                      {applicant.attachments?.map((doc) => (
                        <Grid item xs={12} sm={6} key={doc.id}>
                          <Card
                            onClick={() =>
                              handleDownloadDocument(doc.blobFileName)
                            }
                            sx={{
                              border: 1,
                              borderColor: "divider",
                              "&:hover": {
                                boxShadow: 3,
                                borderColor: "primary.main",
                                transform: "translateY(-4px)",
                                transition: "all 0.3s ease"
                              },
                              cursor: "pointer",
                              transition: "all 0.3s ease"
                            }}
                          >
                            <CardContent>
                              <Stack
                                direction="row"
                                alignItems="center"
                                spacing={2}
                              >
                                <Avatar
                                  sx={{
                                    bgcolor: (theme) =>
                                      alpha(theme.palette.primary.main, 0.1),
                                    color: "primary.main"
                                  }}
                                >
                                  <DescriptionIcon />
                                </Avatar>
                                <Box flex={1}>
                                  <Typography variant="body2" fontWeight={600}>
                                    {doc.documentName}
                                  </Typography>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                  >
                                    {doc.originalFileName} • Uploaded{" "}
                                    {new Date(
                                      doc.dateCreated
                                    ).toLocaleDateString("en-ZA")}
                                  </Typography>
                                </Box>
                                <IconButton
                                  size="small"
                                  color="primary"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDownloadDocument(doc.blobFileName);
                                  }}
                                  title="Download document"
                                >
                                  <DownloadIcon fontSize="small" />
                                </IconButton>
                              </Stack>
                            </CardContent>
                          </Card>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                )}
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {/* Application Details Modal */}
        <ViewApplicationModal
          open={openApplicationModal}
          onClose={handleCloseApplicationModal}
          application={currentApplication}
          onApprove={handleApprove}
          onReject={handleReject}
          applicationStatus={currentApplication?.applicationStatus}
          getStatusColor={getStatusColor}
        />

        {/* Approve Application Modal */}
        <ApproveApplicationModal
          open={openApproveModal}
          onClose={() => setOpenApproveModal(false)}
          applicationId={applicationId}
          onApprove={handleApproveSubmit}
          isLoading={false}
        />

        {/* Reject Application Modal */}
        <RejectApplicationModal
          open={openRejectModal}
          onClose={() => setOpenRejectModal(false)}
          applicationId={applicationId}
          onReject={handleRejectSubmit}
          isLoading={false}
        />
      </Container>
    </Box>
  );
};

export default ViewApplicant;
