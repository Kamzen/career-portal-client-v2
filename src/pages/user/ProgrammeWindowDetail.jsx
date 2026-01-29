import React, { useState } from "react";
import {
  Box,
  Container,
  Paper,
  Stack,
  Typography,
  Chip,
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
  Alert,
  CircularProgress,
  LinearProgress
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
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import AttachFileOutlinedIcon from "@mui/icons-material/AttachFileOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined";
import FolderOpenIcon from "@mui/icons-material/FolderOpen";
import SendIcon from "@mui/icons-material/Send";
import BusinessIcon from "@mui/icons-material/Business";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CategoryIcon from "@mui/icons-material/Category";
import PersonIcon from "@mui/icons-material/Person";
import LockIcon from "@mui/icons-material/Lock";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import PublishIcon from "@mui/icons-material/Publish";
import { gradientPrimary } from "../../theme";
import ApiQueries from "../../apiQuries";
import AlertPopup from "../../components/AlertPopup";
import AddEditQuestionModal from "../../components/modals/AddEditQuestionModal";
import AddEditDocumentModal from "../../components/modals/AddEditDocumentModal";
import AddEditProgrammeWindowModal from "../../components/modals/AddEditProgrammeWindowModal";
import SubmitForApprovalModal from "../../components/modals/SubmitForApprovalModal";
import ApproveWindowModal from "../../components/modals/ApproveWindowModal";
import RejectWindowModal from "../../components/modals/RejectWindowModal";
import PublishWindowModal from "../../components/modals/PublishWindowModal";
import LockWindowModal from "../../components/modals/LockWindowModal";
import UnlockWindowModal from "../../components/modals/UnlockWindowModal";

const ProgrammeWindowDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // State for additional questions
  const [questionDialogOpen, setQuestionDialogOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);

  // State for additional documents
  const [documentDialogOpen, setDocumentDialogOpen] = useState(false);
  const [editingDocument, setEditingDocument] = useState(null);

  // State for submit for approval modal
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [submitProgress, setSubmitProgress] = useState(0);

  // State for approve and reject modals
  const [approveModalOpen, setApproveModalOpen] = useState(false);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);

  // State for publish, lock, and unlock modals
  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const [lockModalOpen, setLockModalOpen] = useState(false);
  const [unlockModalOpen, setUnlockModalOpen] = useState(false);

  // Fetch current user info
  const { data: currentUser } = useQuery({
    queryKey: ["userInfo"],
    queryFn: () => ApiQueries.userInfo()
  });

  // Fetch programme window details
  const {
    data: windowData,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ["programmeWindow", id],
    queryFn: () => ApiQueries.getProgrammeWindowById(id)
  });

  // Fetch questions for this window
  const { data: questionsData, isLoading: loadingQuestions } = useQuery({
    queryKey: ["windowQuestions", id],
    queryFn: () => ApiQueries.getWindowQuestions(id),
    enabled: !!id
  });

  // Fetch documents for this window
  const { data: documentsData, isLoading: loadingDocuments } = useQuery({
    queryKey: ["windowDocuments", id],
    queryFn: () => ApiQueries.getWindowDocuments(id),
    enabled: !!id
  });

  // Mutations for questions
  const addQuestionMutation = useMutation({
    mutationFn: (data) => ApiQueries.addWindowQuestion(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(["programmeWindow", id]);
      queryClient.invalidateQueries(["windowQuestions", id]);
      setQuestionDialogOpen(false);
      setEditingQuestion(null);
    }
  });

  const updateQuestionMutation = useMutation({
    mutationFn: ({ questionId, data }) =>
      ApiQueries.updateWindowQuestion(id, questionId, data),
    onSuccess: () => {
      queryClient.invalidateQueries(["programmeWindow", id]);
      queryClient.invalidateQueries(["windowQuestions", id]);
      setQuestionDialogOpen(false);
      setEditingQuestion(null);
    }
  });

  const deleteQuestionMutation = useMutation({
    mutationFn: (questionId) => ApiQueries.deleteWindowQuestion(id, questionId),
    onSuccess: () => {
      queryClient.invalidateQueries(["programmeWindow", id]);
      queryClient.invalidateQueries(["windowQuestions", id]);
    }
  });

  // Mutations for documents
  const addDocumentMutation = useMutation({
    mutationFn: (data) => ApiQueries.addWindowDocument(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(["programmeWindow", id]);
      queryClient.invalidateQueries(["windowDocuments", id]);
      setDocumentDialogOpen(false);
      setEditingDocument(null);
    }
  });

  const updateDocumentMutation = useMutation({
    mutationFn: ({ documentId, data }) =>
      ApiQueries.updateWindowDocument(id, documentId, data),
    onSuccess: () => {
      queryClient.invalidateQueries(["programmeWindow", id]);
      queryClient.invalidateQueries(["windowDocuments", id]);
      setDocumentDialogOpen(false);
      setEditingDocument(null);
    }
  });

  const deleteDocumentMutation = useMutation({
    mutationFn: (documentId) => ApiQueries.deleteWindowDocument(id, documentId),
    onSuccess: () => {
      queryClient.invalidateQueries(["programmeWindow", id]);
      queryClient.invalidateQueries(["windowDocuments", id]);
    }
  });

  // Submit window mutation
  const submitWindowMutation = useMutation({
    mutationFn: async () => {
      // Simulate progress for better UX
      setSubmitProgress(0);

      // Start progress simulation
      const progressInterval = setInterval(() => {
        setSubmitProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + 10;
        });
      }, 200);

      try {
        const result = await ApiQueries.submitProgrammeWindow(id);
        clearInterval(progressInterval);
        setSubmitProgress(100);
        return result;
      } catch (error) {
        clearInterval(progressInterval);
        setSubmitProgress(0);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["programmeWindow", id]);
      queryClient.invalidateQueries(["programmeWindows"]);
      // Reset progress after a short delay
      setTimeout(() => setSubmitProgress(0), 1000);
    },
    onError: () => {
      setSubmitProgress(0);
    }
  });

  // Approve window mutation (admin only)
  const approveWindowMutation = useMutation({
    mutationFn: () => ApiQueries.approveProgrammeWindow(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["programmeWindow", id]);
      queryClient.invalidateQueries(["programmeWindows"]);
      setApproveModalOpen(false);
    }
  });

  // Reject window mutation (admin only)
  const rejectWindowMutation = useMutation({
    mutationFn: (comment) => ApiQueries.rejectProgrammeWindow(id, comment),
    onSuccess: () => {
      queryClient.invalidateQueries(["programmeWindow", id]);
      queryClient.invalidateQueries(["programmeWindows"]);
      setRejectModalOpen(false);
    }
  });

  // Lock/Unlock window mutation (admin only)
  const lockWindowMutation = useMutation({
    mutationFn: () => ApiQueries.lockProgrammeWindow(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["programmeWindow", id]);
      queryClient.invalidateQueries(["programmeWindows"]);
      setLockModalOpen(false);
    }
  });

  const unlockWindowMutation = useMutation({
    mutationFn: () => ApiQueries.unlockProgrammeWindow(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["programmeWindow", id]);
      queryClient.invalidateQueries(["programmeWindows"]);
      setUnlockModalOpen(false);
    }
  });

  // Publish window mutation (owner only)
  const publishWindowMutation = useMutation({
    mutationFn: () => ApiQueries.publishProgrammeWindow(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["programmeWindow", id]);
      queryClient.invalidateQueries(["programmeWindows"]);
      setPublishModalOpen(false);
    }
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "success";
      case "published":
        return "success";
      case "draft":
        return "warning";
      case "rejected":
        return "error";
      default:
        return "default";
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "approved":
        return "Approved";
      case "published":
        return "Published";
      case "draft":
        return "Draft";
      case "rejected":
        return "Rejected";
      default:
        return status || "Pending";
    }
  };

  const handleAddQuestion = () => {
    setEditingQuestion(null);
    setQuestionDialogOpen(true);
  };

  const handleEditQuestion = (question) => {
    setEditingQuestion(question);
    setQuestionDialogOpen(true);
  };

  const handleSaveQuestion = (questionData) => {
    if (editingQuestion) {
      updateQuestionMutation.mutate({
        questionId: editingQuestion.id,
        data: questionData
      });
    } else {
      addQuestionMutation.mutate(questionData);
    }
  };

  const handleAddDocument = () => {
    setEditingDocument(null);
    setDocumentDialogOpen(true);
  };

  const handleEditDocument = (document) => {
    setEditingDocument(document);
    setDocumentDialogOpen(true);
  };

  const handleSaveDocument = (documentData) => {
    if (editingDocument) {
      updateDocumentMutation.mutate({
        documentId: editingDocument.id,
        data: documentData
      });
    } else {
      addDocumentMutation.mutate(documentData);
    }
  };

  if (isLoading) {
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

  if (isError) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error">
          Failed to load programme window details:{" "}
          {error?.response?.data?.message || error?.message || "Unknown error"}
        </Alert>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
          sx={{ mt: 2 }}
        >
          Go Back
        </Button>
      </Container>
    );
  }

  const windowDetails = windowData?.programmeWindow;
  const employerInfo = windowDetails?.user;
  const additionalQuestions = questionsData?.questions || [];
  const additionalDocuments = documentsData?.documents || [];

  // Get the latest approval/rejection from history
  const getLatestApprovalHistory = (status) => {
    if (
      !windowDetails?.approvalHistory ||
      windowDetails.approvalHistory.length === 0
    ) {
      return null;
    }
    // Find the most recent entry with the specified status
    const historyEntry = windowDetails.approvalHistory
      .filter((entry) => entry.approvalStatus === status)
      .sort((a, b) => new Date(b.dateCreated) - new Date(a.dateCreated))[0];
    return historyEntry || null;
  };

  const approvalEntry = getLatestApprovalHistory("approved");
  const rejectionEntry = getLatestApprovalHistory("rejected");

  // Permission checks
  const isOwner = currentUser?.id === windowDetails?.userId;
  const isAdmin = currentUser?.userType === "admin";
  const latestStatus = windowDetails?.approvalHistory?.length
    ? windowDetails.approvalHistory[windowDetails.approvalHistory.length - 1]
        .approvalStatus
    : "draft";
  const isSubmitted = latestStatus === "submitted";
  const isApproved = latestStatus === "approved";
  const isPublished = latestStatus === "published";
  const canEdit = isOwner && !isSubmitted; // Only owner can edit, disabled when submitted
  const canSubmit = isOwner && !isSubmitted; // Owner can submit only when not already submitted
  const canApprove = isAdmin && isSubmitted; // Admin can approve/reject when submitted

  // Debug: Log the data structure
  console.log("Window Data:", windowData);
  console.log("Window Details:", windowDetails);
  console.log("Employer Info:", employerInfo);
  console.log("Questions Data:", questionsData);
  console.log("Additional Questions:", additionalQuestions);
  console.log("Additional Documents:", additionalDocuments);

  // Default documents that students already have
  const defaultDocuments = [
    {
      name: "Matric Certificate",
      icon: InsertDriveFileOutlinedIcon,
      isDefault: true
    },
    {
      name: "Curriculum Vitae (CV)",
      icon: InsertDriveFileOutlinedIcon,
      isDefault: true
    },
    { name: "ID Document", icon: InsertDriveFileOutlinedIcon, isDefault: true },
    {
      name: "Qualification Certificate",
      icon: InsertDriveFileOutlinedIcon,
      isDefault: true
    }
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 6 }}>
      <Container maxWidth="xl" sx={{ mt: 4, px: { xs: 2, md: 4 } }}>
        {/* Header */}
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
          <IconButton
            onClick={() => navigate(-1)}
            sx={{
              bgcolor: "background.paper",
              "&:hover": { bgcolor: "action.hover" }
            }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>
              {windowDetails?.programmeWindowName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {windowDetails?.programme?.title}
            </Typography>
          </Box>
          <Chip
            label={getStatusLabel(latestStatus)}
            color={getStatusColor(latestStatus)}
            sx={{ fontWeight: 600 }}
          />
        </Stack>

        {/* Locked Window Alert */}
        {isSubmitted && isOwner && (
          <Alert severity="warning" sx={{ mb: 3 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              This programme window is locked for editing
            </Typography>
            <Typography variant="caption">
              The window has been submitted for approval and can no longer be
              edited. Please wait for admin approval or contact support if you
              need to make changes.
            </Typography>
          </Alert>
        )}

        {/* Admin Approval Alert */}
        {isSubmitted && isAdmin && (
          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              This programme window is pending your approval
            </Typography>
            <Typography variant="caption">
              Review the window details, questions, and documents below. Use the
              "Approve Window" button to approve this programme window.
            </Typography>
          </Alert>
        )}

        {/* Approved Window Alert */}
        {latestStatus === "approved" && approvalEntry && isOwner && (
          <Alert severity="success" sx={{ mb: 3 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              This programme window has been approved
            </Typography>
            <Typography variant="caption">
              Approved by {approvalEntry.user.firstName}{" "}
              {approvalEntry.user.lastName}
              {approvalEntry.dateCreated &&
                ` on ${new Date(
                  approvalEntry.dateCreated
                ).toLocaleDateString()} at ${new Date(
                  approvalEntry.dateCreated
                ).toLocaleTimeString()}`}
            </Typography>
          </Alert>
        )}

        {/* Rejected Window Alert */}
        {latestStatus === "rejected" && rejectionEntry && isOwner && (
          <Alert severity="error" sx={{ mb: 3 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              This programme window has been rejected
            </Typography>
            <Typography variant="caption" sx={{ display: "block", mb: 1 }}>
              Rejected by {rejectionEntry.user.firstName}{" "}
              {rejectionEntry.user.lastName}
              {rejectionEntry.dateCreated &&
                ` on ${new Date(
                  rejectionEntry.dateCreated
                ).toLocaleDateString()} at ${new Date(
                  rejectionEntry.dateCreated
                ).toLocaleTimeString()}`}
            </Typography>
            {rejectionEntry.comment && (
              <Box
                sx={{
                  mt: 1,
                  p: 1.5,
                  bgcolor: (theme) => alpha(theme.palette.error.main, 0.1),
                  borderRadius: 1,
                  borderLeft: 3,
                  borderColor: "error.main"
                }}
              >
                <Typography
                  variant="caption"
                  sx={{ fontWeight: 600, display: "block", mb: 0.5 }}
                >
                  Rejection Comment:
                </Typography>
                <Typography variant="body2">
                  {rejectionEntry.comment}
                </Typography>
              </Box>
            )}
          </Alert>
        )}

        <Grid container spacing={3}>
          {/* Left Column - Window Information */}
          <Grid item xs={12} lg={8}>
            {/* Basic Information Card */}
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={2}
                  sx={{ mb: 3 }}
                >
                  <EventAvailableIcon
                    sx={{ fontSize: 40, color: "primary.main" }}
                  />
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Window Information
                  </Typography>
                </Stack>

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Stack spacing={1}>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontWeight: 600 }}
                      >
                        Programme
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <WorkOutlineIcon fontSize="small" color="action" />
                        <Typography variant="body2">
                          {windowDetails?.programme?.title}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Stack spacing={1}>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontWeight: 600 }}
                      >
                        Duration
                      </Typography>
                      <Typography variant="body2">
                        {windowDetails?.programme?.duration || "N/A"}
                      </Typography>
                    </Stack>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Stack spacing={1}>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontWeight: 600 }}
                      >
                        Open Date
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <CalendarTodayOutlinedIcon
                          fontSize="small"
                          color="action"
                        />
                        <Typography variant="body2">
                          {new Date(
                            windowDetails?.openDate
                          ).toLocaleDateString()}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Stack spacing={1}>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontWeight: 600 }}
                      >
                        Close Date
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <CalendarTodayOutlinedIcon
                          fontSize="small"
                          color="action"
                        />
                        <Typography variant="body2">
                          {new Date(
                            windowDetails?.closeDate
                          ).toLocaleDateString()}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Grid>

                  <Grid item xs={12}>
                    <Divider sx={{ my: 2 }} />
                    <Stack spacing={1}>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontWeight: 600 }}
                      >
                        Description
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        dangerouslySetInnerHTML={{
                          __html:
                            windowDetails?.description ||
                            "No description provided"
                        }}
                      />
                    </Stack>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* Additional Questions Section */}
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  sx={{ mb: 3 }}
                >
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <HelpOutlineIcon
                      sx={{ fontSize: 40, color: "primary.main" }}
                    />
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Additional Questions
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Custom questions for applicants
                      </Typography>
                    </Box>
                  </Stack>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAddQuestion}
                    size="small"
                    disabled={!canEdit || isApproved || isPublished}
                    sx={{
                      backgroundImage: gradientPrimary,
                      color: "#fff",
                      "&:hover": {
                        filter: "brightness(0.95)"
                      }
                    }}
                  >
                    Add Question
                  </Button>
                </Stack>

                {loadingQuestions ? (
                  <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
                    <CircularProgress size={40} />
                  </Box>
                ) : additionalQuestions.length === 0 ? (
                  <Paper
                    sx={{
                      p: 4,
                      textAlign: "center",
                      bgcolor: (theme) =>
                        alpha(theme.palette.primary.main, 0.02),
                      border: (theme) =>
                        `1px dashed ${alpha(theme.palette.primary.main, 0.3)}`
                    }}
                  >
                    <HelpOutlineIcon
                      sx={{
                        fontSize: 60,
                        color: "text.secondary",
                        opacity: 0.3,
                        mb: 2
                      }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      No additional questions added yet
                    </Typography>
                  </Paper>
                ) : (
                  <List>
                    {additionalQuestions.map((question, index) => (
                      <ListItem
                        key={question.id}
                        sx={{
                          border: 1,
                          borderColor: "divider",
                          borderRadius: 1,
                          mb: 1,
                          "&:hover": {
                            bgcolor: "action.hover"
                          }
                        }}
                        secondaryAction={
                          <Stack direction="row" spacing={1}>
                            <IconButton
                              size="small"
                              onClick={() => handleEditQuestion(question)}
                              disabled={!canEdit || isApproved || isPublished}
                            >
                              <EditOutlinedIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() =>
                                deleteQuestionMutation.mutate(question.id)
                              }
                              disabled={!canEdit || isApproved || isPublished}
                            >
                              <DeleteOutlineIcon fontSize="small" />
                            </IconButton>
                          </Stack>
                        }
                      >
                        <ListItemIcon>
                          <Chip
                            label={`Q${index + 1}`}
                            size="small"
                            color="primary"
                          />
                        </ListItemIcon>
                        <ListItemText
                          primary={question.questionText}
                          secondary={
                            <Box>
                              <Stack
                                direction="row"
                                spacing={1}
                                sx={{ mt: 0.5 }}
                              >
                                <Chip
                                  label={question.questionType || "text"}
                                  size="small"
                                  variant="outlined"
                                  sx={{ height: 20, fontSize: "0.7rem" }}
                                />
                                {question.isRequired && (
                                  <Chip
                                    label="Required"
                                    size="small"
                                    color="error"
                                    variant="outlined"
                                    sx={{ height: 20, fontSize: "0.7rem" }}
                                  />
                                )}
                                <Chip
                                  label={`Order: ${
                                    question.order || index + 1
                                  }`}
                                  size="small"
                                  variant="outlined"
                                  sx={{ height: 20, fontSize: "0.7rem" }}
                                />
                              </Stack>
                              {question.options &&
                                question.options.length > 0 && (
                                  <Box sx={{ mt: 1, pl: 1 }}>
                                    <Typography
                                      variant="caption"
                                      color="text.secondary"
                                      sx={{
                                        fontWeight: 600,
                                        display: "block",
                                        mb: 0.5
                                      }}
                                    >
                                      Options:
                                    </Typography>
                                    <Stack spacing={0.5}>
                                      {question.options.map(
                                        (option, optIndex) => (
                                          <Typography
                                            key={optIndex}
                                            variant="caption"
                                            sx={{
                                              display: "flex",
                                              alignItems: "center",
                                              gap: 0.5
                                            }}
                                          >
                                            <Box
                                              component="span"
                                              sx={{
                                                width: 6,
                                                height: 6,
                                                borderRadius: "50%",
                                                bgcolor: "primary.main",
                                                display: "inline-block"
                                              }}
                                            />
                                            {option}
                                          </Typography>
                                        )
                                      )}
                                    </Stack>
                                  </Box>
                                )}
                            </Box>
                          }
                          primaryTypographyProps={{
                            variant: "body2",
                            sx: { pr: 10, fontWeight: 500 }
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                )}
              </CardContent>
            </Card>

            {/* Additional Documents Section */}
            <Card>
              <CardContent>
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  sx={{ mb: 3 }}
                >
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <AttachFileOutlinedIcon
                      sx={{ fontSize: 40, color: "primary.main" }}
                    />
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Required Documents
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Documents applicants must submit
                      </Typography>
                    </Box>
                  </Stack>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleAddDocument}
                    size="small"
                    disabled={!canEdit || isApproved || isPublished}
                    sx={{
                      backgroundImage: gradientPrimary,
                      color: "#fff",
                      "&:hover": {
                        filter: "brightness(0.95)"
                      }
                    }}
                  >
                    Add Document
                  </Button>
                </Stack>

                {/* Default Documents */}
                <Typography
                  variant="subtitle2"
                  sx={{ mb: 2, fontWeight: 600, color: "text.secondary" }}
                >
                  Standard Documents (Already Available)
                </Typography>
                <List sx={{ mb: 3 }}>
                  {defaultDocuments.map((doc, index) => (
                    <ListItem
                      key={index}
                      sx={{
                        border: 1,
                        borderColor: "success.light",
                        borderRadius: 1,
                        mb: 1,
                        bgcolor: (theme) =>
                          alpha(theme.palette.success.main, 0.05)
                      }}
                    >
                      <ListItemIcon>
                        <CheckCircleOutlineIcon color="success" />
                      </ListItemIcon>
                      <ListItemText
                        primary={doc.name}
                        secondary="Available in student profile"
                        primaryTypographyProps={{
                          variant: "body2",
                          fontWeight: 500
                        }}
                        secondaryTypographyProps={{
                          variant: "caption"
                        }}
                      />
                    </ListItem>
                  ))}
                </List>

                {/* Additional Documents */}
                {loadingDocuments ? (
                  <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
                    <CircularProgress size={40} />
                  </Box>
                ) : additionalDocuments.length > 0 ? (
                  <>
                    <Divider sx={{ my: 2 }} />
                    <Typography
                      variant="subtitle2"
                      sx={{ mb: 2, fontWeight: 600, color: "text.secondary" }}
                    >
                      Additional Documents Required
                    </Typography>
                    <List>
                      {additionalDocuments.map((document) => (
                        <ListItem
                          key={document.id}
                          sx={{
                            border: 1,
                            borderColor: "divider",
                            borderRadius: 1,
                            mb: 1,
                            "&:hover": {
                              bgcolor: "action.hover"
                            }
                          }}
                          secondaryAction={
                            <Stack direction="row" spacing={1}>
                              <IconButton
                                size="small"
                                onClick={() => handleEditDocument(document)}
                                disabled={!canEdit || isApproved || isPublished}
                              >
                                <EditOutlinedIcon fontSize="small" />
                              </IconButton>
                              <IconButton
                                size="small"
                                color="error"
                                onClick={() =>
                                  deleteDocumentMutation.mutate(document.id)
                                }
                                disabled={!canEdit || isApproved || isPublished}
                              >
                                <DeleteOutlineIcon fontSize="small" />
                              </IconButton>
                            </Stack>
                          }
                        >
                          <ListItemIcon>
                            <DescriptionOutlinedIcon color="primary" />
                          </ListItemIcon>
                          <ListItemText
                            primary={document.documentName}
                            secondary={document.description}
                            primaryTypographyProps={{
                              variant: "body2",
                              fontWeight: 500,
                              sx: { pr: 10 }
                            }}
                            secondaryTypographyProps={{
                              variant: "caption"
                            }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </>
                ) : (
                  <>
                    <Divider sx={{ my: 2 }} />
                    <Paper
                      sx={{
                        p: 3,
                        textAlign: "center",
                        bgcolor: (theme) =>
                          alpha(theme.palette.info.main, 0.02),
                        border: (theme) =>
                          `1px dashed ${alpha(theme.palette.info.main, 0.3)}`
                      }}
                    >
                      <Typography variant="body2" color="text.secondary">
                        No additional documents required
                      </Typography>
                    </Paper>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Approval History Section */}
            {(isOwner || isAdmin) &&
              windowDetails?.approvalHistory &&
              windowDetails.approvalHistory.length > 0 && (
                <Card sx={{ mt: 3 }}>
                  <CardContent>
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={2}
                      sx={{ mb: 3 }}
                    >
                      <CheckCircleOutlineIcon
                        sx={{ fontSize: 40, color: "primary.main" }}
                      />
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          Approval History
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Timeline of status changes
                        </Typography>
                      </Box>
                    </Stack>
                    <Timeline position="right">
                      {windowDetails.approvalHistory
                        .sort(
                          (a, b) =>
                            new Date(a.dateCreated) - new Date(b.dateCreated)
                        )
                        .map((entry, index, arr) => {
                          const getStatusColor = (status) => {
                            switch (status) {
                              case "approved":
                                return "success";
                              case "rejected":
                                return "error";
                              case "submitted":
                                return "info";
                              case "draft":
                                return "warning";
                              case "published":
                                return "primary";
                              default:
                                return "grey";
                            }
                          };

                          return (
                            <TimelineItem key={entry.id}>
                              <TimelineOppositeContent
                                color="text.secondary"
                                sx={{ flex: 0.3 }}
                              >
                                <Typography variant="caption" display="block">
                                  {new Date(
                                    entry.dateCreated
                                  ).toLocaleDateString("en-ZA", {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric"
                                  })}
                                </Typography>
                                <Typography
                                  variant="caption"
                                  color="text.disabled"
                                >
                                  {entry.user?.firstName} {entry.user?.lastName}
                                </Typography>
                              </TimelineOppositeContent>
                              <TimelineSeparator>
                                {(() => {
                                  const validColors = [
                                    "success",
                                    "error",
                                    "info",
                                    "warning",
                                    "primary"
                                  ];
                                  const dotColor = validColors.includes(
                                    getStatusColor(entry.approvalStatus)
                                  )
                                    ? getStatusColor(entry.approvalStatus)
                                    : undefined;
                                  let icon = null;
                                  switch (entry.approvalStatus) {
                                    case "approved":
                                      icon = (
                                        <CheckCircleOutlineIcon
                                        // style={{ color: "#2e7d32" }}
                                        />
                                      );
                                      break;
                                    case "rejected":
                                      icon = (
                                        <CancelIcon
                                        // style={{ color: "#d32f2f" }}
                                        />
                                      );
                                      break;
                                    case "submitted":
                                      icon = (
                                        <SendIcon
                                        // style={{ color: "#0288d1" }}
                                        />
                                      );
                                      break;
                                    case "draft":
                                      icon = (
                                        <EditOutlinedIcon
                                        // style={{ color: "#ed6c02" }}
                                        />
                                      );
                                      break;
                                    case "published":
                                      icon = (
                                        <CheckCircleOutlineIcon
                                        // style={{ color: "#1976d2" }}
                                        />
                                      );
                                      break;
                                    default:
                                      icon = (
                                        <CheckCircleOutlineIcon color="disabled" />
                                      );
                                  }
                                  return (
                                    <TimelineDot
                                      variant="filled"
                                      {...(dotColor ? { color: dotColor } : {})}
                                    >
                                      {icon}
                                    </TimelineDot>
                                  );
                                })()}
                                {index < arr.length - 1 && (
                                  <TimelineConnector />
                                )}
                              </TimelineSeparator>
                              <TimelineContent>
                                <Card
                                  sx={{
                                    mb: 2,
                                    border: 1,
                                    borderColor: "divider",
                                    bgcolor: (theme) =>
                                      entry.approvalStatus === "approved"
                                        ? alpha(
                                            theme.palette.success.main,
                                            0.05
                                          )
                                        : entry.approvalStatus === "rejected"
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
                                          {entry.approvalStatus
                                            .charAt(0)
                                            .toUpperCase() +
                                            entry.approvalStatus.slice(1)}
                                        </Typography>
                                        <Typography
                                          variant="body2"
                                          color="primary.main"
                                          fontWeight={600}
                                        >
                                          {entry.user?.email}
                                        </Typography>
                                      </Box>
                                      <Chip
                                        label={entry.approvalStatus}
                                        color={getStatusColor(
                                          entry.approvalStatus
                                        )}
                                        size="small"
                                      />
                                    </Stack>
                                    {entry.comment && (
                                      <Paper
                                        sx={{
                                          p: 1.5,
                                          mt: 1,
                                          bgcolor: (theme) =>
                                            alpha(
                                              theme.palette.primary.main,
                                              0.05
                                            )
                                        }}
                                      >
                                        <Typography
                                          variant="caption"
                                          color="text.secondary"
                                          display="block"
                                        >
                                          Comment:
                                        </Typography>
                                        <Typography variant="body2">
                                          {entry.comment}
                                        </Typography>
                                      </Paper>
                                    )}
                                  </CardContent>
                                </Card>
                              </TimelineContent>
                            </TimelineItem>
                          );
                        })}
                    </Timeline>
                  </CardContent>
                </Card>
              )}
          </Grid>

          {/* Right Column - Quick Actions & Stats */}
          <Grid item xs={12} lg={4}>
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Quick Actions
                </Typography>
                {/* Submission Progress Alert */}

                {submitWindowMutation.isLoading && submitProgress > 0 && (
                  <Alert severity="info" sx={{ mb: 3, width: "100%" }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                      Submitting Programme Window...
                    </Typography>
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      width="100%"
                    >
                      <LinearProgress
                        variant="determinate"
                        value={submitProgress}
                        sx={{
                          flex: 1,
                          height: 8,
                          borderRadius: 1,
                          backgroundColor: "action.hover",
                          "& .MuiLinearProgress-bar": {
                            borderRadius: 1
                          },
                          width: "100%"
                        }}
                      />
                      <Typography
                        variant="caption"
                        color="primary"
                        sx={{ fontWeight: 600, minWidth: 40 }}
                      >
                        {submitProgress}%
                      </Typography>
                    </Box>
                  </Alert>
                )}
                <Stack spacing={2}>
                  {/* Submit Button - Only for owners when not submitted */}
                  {isOwner && (
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      disabled={
                        !canSubmit ||
                        submitWindowMutation.isLoading ||
                        isApproved ||
                        isPublished
                      }
                      startIcon={
                        submitWindowMutation.isLoading ? (
                          <CircularProgress size={20} />
                        ) : (
                          <SendIcon />
                        )
                      }
                      sx={{
                        backgroundImage: gradientPrimary,
                        color: "#fff",
                        py: 1.5,
                        "&:hover": {
                          filter: "brightness(0.95)"
                        }
                      }}
                      onClick={() => setSubmitModalOpen(true)}
                    >
                      {submitWindowMutation.isLoading
                        ? "Submitting..."
                        : "Submit for Approval"}
                    </Button>
                  )}

                  {/* Approve and Reject Buttons - Only for admins when submitted */}
                  {canApprove && (
                    <>
                      <Button
                        fullWidth
                        variant="contained"
                        size="large"
                        color="success"
                        disabled={
                          approveWindowMutation.isLoading ||
                          rejectWindowMutation.isLoading
                        }
                        startIcon={
                          approveWindowMutation.isLoading ? (
                            <CircularProgress size={20} />
                          ) : (
                            <CheckCircleOutlineIcon />
                          )
                        }
                        onClick={() => setApproveModalOpen(true)}
                      >
                        {approveWindowMutation.isLoading
                          ? "Approving..."
                          : "Approve Window"}
                      </Button>
                      <Button
                        fullWidth
                        variant="outlined"
                        size="large"
                        color="error"
                        disabled={
                          rejectWindowMutation.isLoading ||
                          approveWindowMutation.isLoading
                        }
                        startIcon={
                          rejectWindowMutation.isLoading ? (
                            <CircularProgress size={20} />
                          ) : (
                            <CancelIcon />
                          )
                        }
                        sx={{
                          py: 1.5
                        }}
                        onClick={() => setRejectModalOpen(true)}
                      >
                        {rejectWindowMutation.isLoading
                          ? "Rejecting..."
                          : "Reject Window"}
                      </Button>
                    </>
                  )}

                  {/* Publish Button - Only for owners when approved */}
                  {isOwner && isApproved && (
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      disabled={publishWindowMutation.isLoading}
                      startIcon={
                        publishWindowMutation.isLoading ? (
                          <CircularProgress size={20} />
                        ) : (
                          <PublishIcon />
                        )
                      }
                      onClick={() => setPublishModalOpen(true)}
                      sx={{
                        py: 1.5,
                        backgroundImage: gradientPrimary,
                        color: "common.white",
                        "&:hover": {
                          filter: "brightness(0.95)"
                        }
                      }}
                    >
                      {publishWindowMutation.isLoading
                        ? "Publishing..."
                        : "Publish Window"}
                    </Button>
                  )}

                  {/* Lock/Unlock Buttons - Only for admins when approved */}
                  {isAdmin && isApproved && (
                    <>
                      <Button
                        fullWidth
                        variant="contained"
                        size="large"
                        color="warning"
                        disabled={lockWindowMutation.isLoading}
                        startIcon={
                          lockWindowMutation.isLoading ? (
                            <CircularProgress size={20} />
                          ) : (
                            <LockIcon />
                          )
                        }
                        onClick={() => setLockModalOpen(true)}
                        sx={{
                          py: 1.5
                        }}
                      >
                        {lockWindowMutation.isLoading
                          ? "Locking..."
                          : "Lock Window"}
                      </Button>
                      <Button
                        fullWidth
                        variant="outlined"
                        size="large"
                        color="success"
                        disabled={unlockWindowMutation.isLoading}
                        startIcon={
                          unlockWindowMutation.isLoading ? (
                            <CircularProgress size={20} />
                          ) : (
                            <LockOpenIcon />
                          )
                        }
                        onClick={() => setUnlockModalOpen(true)}
                        sx={{
                          py: 1.5
                        }}
                      >
                        {unlockWindowMutation.isLoading
                          ? "Unlocking..."
                          : "Unlock Window"}
                      </Button>
                    </>
                  )}

                  {/* View Applications - Always visible */}
                  <Button
                    fullWidth
                    variant="outlined"
                    color="secondary"
                    startIcon={<FolderOpenIcon />}
                    onClick={() =>
                      navigate(`/programme-window/${id}/applications`)
                    }
                  >
                    View Applications
                  </Button>

                  {/* Edit Window - Only for owners, disabled when submitted */}
                  {isOwner && (
                    <AddEditProgrammeWindowModal
                      programmeWindow={windowDetails}
                      onSuccess={() => {
                        queryClient.invalidateQueries(["programmeWindow", id]);
                      }}
                    />
                  )}
                </Stack>
              </CardContent>
            </Card>

            {/* Employer Information Card - Only visible to admins */}
            {isAdmin && employerInfo && (
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={2}
                    sx={{ mb: 3 }}
                  >
                    <BusinessIcon
                      sx={{ fontSize: 40, color: "primary.main" }}
                    />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Employer Information
                    </Typography>
                  </Stack>

                  <Stack spacing={2}>
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontWeight: 600, display: "block", mb: 0.5 }}
                      >
                        Contact Person
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <PersonIcon fontSize="small" color="action" />
                        <Typography variant="body2">
                          {employerInfo.firstName} {employerInfo.lastName}
                        </Typography>
                      </Stack>
                    </Box>

                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontWeight: 600, display: "block", mb: 0.5 }}
                      >
                        Email
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <EmailIcon fontSize="small" color="action" />
                        <Typography variant="body2">
                          {employerInfo.email}
                        </Typography>
                      </Stack>
                    </Box>

                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontWeight: 600, display: "block", mb: 0.5 }}
                      >
                        Company Name
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <BusinessIcon fontSize="small" color="action" />
                        <Typography variant="body2">
                          {employerInfo.employerInformation?.companyName ||
                            "N/A"}
                        </Typography>
                      </Stack>
                    </Box>

                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontWeight: 600, display: "block", mb: 0.5 }}
                      >
                        Industry
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <CategoryIcon fontSize="small" color="action" />
                        <Typography variant="body2">
                          {employerInfo.employerInformation?.industry || "N/A"}
                        </Typography>
                      </Stack>
                    </Box>

                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontWeight: 600, display: "block", mb: 0.5 }}
                      >
                        Contact Number
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <PhoneIcon fontSize="small" color="action" />
                        <Typography variant="body2">
                          {employerInfo.employerInformation?.contactNumber ||
                            "N/A"}
                        </Typography>
                      </Stack>
                    </Box>

                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontWeight: 600, display: "block", mb: 0.5 }}
                      >
                        Location
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <LocationOnIcon fontSize="small" color="action" />
                        <Typography variant="body2">
                          {employerInfo.employerInformation?.location || "N/A"}
                        </Typography>
                      </Stack>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                  Statistics
                </Typography>
                <Stack spacing={3}>
                  <Box>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ fontWeight: 600 }}
                    >
                      Additional Questions
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>
                      {additionalQuestions.length}
                    </Typography>
                  </Box>
                  <Divider />
                  <Box>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ fontWeight: 600 }}
                    >
                      Required Documents
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>
                      {defaultDocuments.length + additionalDocuments.length}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      ({defaultDocuments.length} standard +{" "}
                      {additionalDocuments.length} additional)
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Submit/Approve/Reject Buttons - Bottom */}
        {(canSubmit || canApprove) && (
          <Box
            sx={{ mt: 4, display: "flex", justifyContent: "center", gap: 2 }}
          >
            {canSubmit && (
              <Button
                variant="contained"
                size="large"
                disabled={
                  submitWindowMutation.isLoading || isApproved || isPublished
                }
                startIcon={
                  submitWindowMutation.isLoading ? (
                    <CircularProgress size={20} />
                  ) : (
                    <SendIcon />
                  )
                }
                sx={{
                  backgroundImage: gradientPrimary,
                  color: "#fff",
                  px: 6,
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: 600,
                  "&:hover": {
                    filter: "brightness(0.95)"
                  }
                }}
                onClick={() => setSubmitModalOpen(true)}
              >
                {submitWindowMutation.isLoading
                  ? "Submitting..."
                  : "Submit Programme Window for Approval"}
              </Button>
            )}
            {canApprove && (
              <>
                <Button
                  variant="contained"
                  size="large"
                  disabled={
                    approveWindowMutation.isLoading ||
                    rejectWindowMutation.isLoading ||
                    isApproved ||
                    isPublished
                  }
                  startIcon={
                    approveWindowMutation.isLoading ? (
                      <CircularProgress size={20} />
                    ) : (
                      <CheckCircleOutlineIcon />
                    )
                  }
                  sx={{
                    backgroundImage: gradientPrimary,
                    color: "#fff",
                    px: 6,
                    py: 1.5,
                    fontSize: "1rem",
                    fontWeight: 600,
                    "&:hover": {
                      filter: "brightness(0.95)"
                    }
                  }}
                  onClick={() => setApproveModalOpen(true)}
                >
                  {approveWindowMutation.isLoading
                    ? "Approving..."
                    : "Approve Programme Window"}
                </Button>
                <Button
                  variant="contained"
                  size="large"
                  color="error"
                  disabled={
                    rejectWindowMutation.isLoading ||
                    approveWindowMutation.isLoading ||
                    isApproved ||
                    isPublished
                  }
                  startIcon={
                    rejectWindowMutation.isLoading ? (
                      <CircularProgress size={20} />
                    ) : (
                      <CancelIcon />
                    )
                  }
                  sx={{
                    px: 6,
                    py: 1.5,
                    fontSize: "1rem",
                    fontWeight: 600
                  }}
                  onClick={() => setRejectModalOpen(true)}
                >
                  {rejectWindowMutation.isLoading
                    ? "Rejecting..."
                    : "Reject Programme Window"}
                </Button>
              </>
            )}
            {isOwner && isApproved && (
              <Button
                variant="contained"
                size="large"
                disabled={publishWindowMutation.isLoading}
                startIcon={
                  publishWindowMutation.isLoading ? (
                    <CircularProgress size={20} />
                  ) : (
                    <PublishIcon />
                  )
                }
                sx={{
                  backgroundImage: gradientPrimary,
                  color: "#fff",
                  px: 6,
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: 600,
                  "&:hover": {
                    filter: "brightness(0.95)"
                  }
                }}
                onClick={() => setPublishModalOpen(true)}
              >
                {publishWindowMutation.isLoading
                  ? "Publishing..."
                  : "Publish Programme Window"}
              </Button>
            )}
            {isAdmin && isApproved && (
              <>
                <Button
                  variant="contained"
                  size="large"
                  color="warning"
                  disabled={lockWindowMutation.isLoading}
                  startIcon={
                    lockWindowMutation.isLoading ? (
                      <CircularProgress size={20} />
                    ) : (
                      <LockIcon />
                    )
                  }
                  sx={{
                    px: 6,
                    py: 1.5,
                    fontSize: "1rem",
                    fontWeight: 600
                  }}
                  onClick={() => setLockModalOpen(true)}
                >
                  {lockWindowMutation.isLoading ? "Locking..." : "Lock Window"}
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  color="success"
                  disabled={unlockWindowMutation.isLoading}
                  startIcon={
                    unlockWindowMutation.isLoading ? (
                      <CircularProgress size={20} />
                    ) : (
                      <LockOpenIcon />
                    )
                  }
                  sx={{
                    px: 6,
                    py: 1.5,
                    fontSize: "1rem",
                    fontWeight: 600
                  }}
                  onClick={() => setUnlockModalOpen(true)}
                >
                  {unlockWindowMutation.isLoading
                    ? "Unlocking..."
                    : "Unlock Window"}
                </Button>
              </>
            )}
          </Box>
        )}
      </Container>

      {/* Question Modal */}
      <AddEditQuestionModal
        open={questionDialogOpen}
        onClose={() => {
          setQuestionDialogOpen(false);
          setEditingQuestion(null);
        }}
        onSave={handleSaveQuestion}
        question={editingQuestion}
        isLoading={
          addQuestionMutation.isLoading || updateQuestionMutation.isLoading
        }
      />

      {/* Document Modal */}
      <AddEditDocumentModal
        open={documentDialogOpen}
        onClose={() => {
          setDocumentDialogOpen(false);
          setEditingDocument(null);
        }}
        onSave={handleSaveDocument}
        document={editingDocument}
        isLoading={
          addDocumentMutation.isLoading || updateDocumentMutation.isLoading
        }
      />

      {/* Submit for Approval Modal */}
      <SubmitForApprovalModal
        open={submitModalOpen}
        onClose={() => setSubmitModalOpen(false)}
        onConfirm={() => {
          submitWindowMutation.mutate();
          setSubmitModalOpen(false);
        }}
        isLoading={submitWindowMutation.isLoading}
        progress={submitProgress}
        windowName={windowDetails?.programmeWindowName || ""}
        questionsCount={additionalQuestions.length}
        documentsCount={additionalDocuments.length}
      />

      {/* Approve Window Modal */}
      <ApproveWindowModal
        open={approveModalOpen}
        onClose={() => setApproveModalOpen(false)}
        onConfirm={() => approveWindowMutation.mutate()}
        isLoading={approveWindowMutation.isLoading}
        windowName={windowDetails?.programmeWindowName || ""}
        questionsCount={additionalQuestions.length}
        documentsCount={additionalDocuments.length}
      />

      {/* Reject Window Modal */}
      <RejectWindowModal
        open={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        onConfirm={(comment) => rejectWindowMutation.mutate(comment)}
        isLoading={rejectWindowMutation.isLoading}
        windowName={windowDetails?.programmeWindowName || ""}
      />

      {/* Publish Window Modal */}
      <PublishWindowModal
        open={publishModalOpen}
        onClose={() => setPublishModalOpen(false)}
        onConfirm={() => publishWindowMutation.mutate()}
        isLoading={publishWindowMutation.isLoading}
        windowName={windowDetails?.programmeWindowName || ""}
      />

      {/* Lock Window Modal */}
      <LockWindowModal
        open={lockModalOpen}
        onClose={() => setLockModalOpen(false)}
        onConfirm={() => lockWindowMutation.mutate()}
        isLoading={lockWindowMutation.isLoading}
        windowName={windowDetails?.programmeWindowName || ""}
      />

      {/* Unlock Window Modal */}
      <UnlockWindowModal
        open={unlockModalOpen}
        onClose={() => setUnlockModalOpen(false)}
        onConfirm={() => unlockWindowMutation.mutate()}
        isLoading={unlockWindowMutation.isLoading}
        windowName={windowDetails?.programmeWindowName || ""}
      />

      {/* Alert Popups */}
      <AlertPopup
        open={addQuestionMutation.isSuccess}
        message="Question added successfully"
        severity="success"
      />
      <AlertPopup
        open={updateQuestionMutation.isSuccess}
        message="Question updated successfully"
        severity="success"
      />
      <AlertPopup
        open={deleteQuestionMutation.isSuccess}
        message="Question deleted successfully"
        severity="success"
      />
      <AlertPopup
        open={addDocumentMutation.isSuccess}
        message="Document added successfully"
        severity="success"
      />
      <AlertPopup
        open={updateDocumentMutation.isSuccess}
        message="Document updated successfully"
        severity="success"
      />
      <AlertPopup
        open={deleteDocumentMutation.isSuccess}
        message="Document deleted successfully"
        severity="success"
      />
      <AlertPopup
        open={submitWindowMutation.isSuccess}
        message="Programme window submitted for approval successfully"
        severity="success"
      />
      <AlertPopup
        open={approveWindowMutation.isSuccess}
        message="Programme window approved successfully"
        severity="success"
      />
      <AlertPopup
        open={rejectWindowMutation.isSuccess}
        message="Programme window rejected successfully"
        severity="success"
      />
      <AlertPopup
        open={lockWindowMutation.isSuccess}
        message="Programme window locked successfully"
        severity="success"
      />
      <AlertPopup
        open={unlockWindowMutation.isSuccess}
        message="Programme window unlocked successfully"
        severity="success"
      />
      <AlertPopup
        open={publishWindowMutation.isSuccess}
        message="Programme window published successfully"
        severity="success"
      />
      <AlertPopup
        open={
          addQuestionMutation.isError ||
          updateQuestionMutation.isError ||
          deleteQuestionMutation.isError ||
          addDocumentMutation.isError ||
          updateDocumentMutation.isError ||
          deleteDocumentMutation.isError ||
          submitWindowMutation.isError ||
          approveWindowMutation.isError ||
          rejectWindowMutation.isError ||
          lockWindowMutation.isError ||
          unlockWindowMutation.isError ||
          publishWindowMutation.isError
        }
        message={
          addQuestionMutation.error?.response?.data?.message ||
          updateQuestionMutation.error?.response?.data?.message ||
          deleteQuestionMutation.error?.response?.data?.message ||
          addDocumentMutation.error?.response?.data?.message ||
          updateDocumentMutation.error?.response?.data?.message ||
          deleteDocumentMutation.error?.response?.data?.message ||
          submitWindowMutation.error?.response?.data?.message ||
          approveWindowMutation.error?.response?.data?.message ||
          rejectWindowMutation.error?.response?.data?.message ||
          lockWindowMutation.error?.response?.data?.message ||
          unlockWindowMutation.error?.response?.data?.message ||
          publishWindowMutation.error?.response?.data?.message ||
          "An error occurred. Please try again."
        }
        severity="error"
      />
    </Box>
  );
};

export default ProgrammeWindowDetail;
