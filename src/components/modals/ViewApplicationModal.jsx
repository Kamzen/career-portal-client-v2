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
  alpha
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import DescriptionIcon from "@mui/icons-material/Description";
import DownloadIcon from "@mui/icons-material/Download";
import { gradientPrimary } from "../../theme";
import ApproveApplicationModal from "./ApproveApplicationModal";
import RejectApplicationModal from "./RejectApplicationModal";

const ViewApplicationModal = ({
  open,
  onClose,
  application,
  onApprove,
  onReject,
  applicationStatus,
  getStatusColor
}) => {
  const [openApproveModal, setOpenApproveModal] = React.useState(false);
  const [openRejectModal, setOpenRejectModal] = React.useState(false);

  if (!application) return null;

  const handleDownloadDocument = (documentPath) => {
    const downloadUrl = `${
      process.env.REACT_APP_API_URL
    }/programme-window/download-application-document?filename=${encodeURIComponent(
      documentPath
    )}`;
    window.open(downloadUrl, "_blank");
  };
  console.log(applicationStatus);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      // maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4
        }
      }}
    >
      <DialogTitle
        sx={{
          p: 4,
          pb: 2,
          background: gradientPrimary,
          color: "common.white",
          position: "relative"
        }}
      >
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 16,
            top: 16,
            color: "common.white",
            "&:hover": {
              background: (theme) => alpha(theme.palette.common.white, 0.1)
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
              background: (theme) => alpha(theme.palette.common.white, 0.2),
              color: "common.white"
            }}
          >
            <VisibilityOutlinedIcon sx={{ fontSize: 28 }} />
          </Avatar>
          <Box>
            <Typography variant="h5" fontWeight={700} sx={{ mb: 0.5 }}>
              Application Details
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              {application?.programmeWindow?.programme?.title ||
                application?.programme ||
                "N/A"}
            </Typography>
          </Box>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ p: 4, mt: 3 }}>
        <Stack spacing={3}>
          {/* Application Info */}
          <Card variant="outlined">
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">
                    Programme Window
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {application?.programmeWindow?.programmeWindowName || "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">
                    Employer
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {application?.programmeWindow?.user?.employerInformation
                      ?.companyName ||
                      application?.employer ||
                      "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">
                    Applied Date
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {application?.dateCreated || application?.appliedDate
                      ? new Date(
                          application.dateCreated || application.appliedDate
                        ).toLocaleString("en-ZA", {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit"
                        })
                      : "N/A"}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="caption" color="text.secondary">
                    Status
                  </Typography>
                  <Box sx={{ mt: 0.5 }}>
                    <Chip
                      label={
                        application?.applicationStatus ||
                        application?.status ||
                        "Unknown"
                      }
                      color={getStatusColor(
                        application?.applicationStatus || application?.status
                      )}
                      size="small"
                    />
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Questions and Answers */}
          <Box>
            <Stack direction="row" alignItems="center" spacing={1} mb={2}>
              <QuestionAnswerIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Application Questions
              </Typography>
            </Stack>
            <Stack spacing={2}>
              {application?.answeredQuestions?.length > 0 ? (
                application.answeredQuestions.map((qa, index) => (
                  <Paper
                    key={qa.id || index}
                    sx={{
                      p: 2,
                      bgcolor: (theme) =>
                        alpha(theme.palette.primary.main, 0.02),
                      border: 1,
                      borderColor: "divider"
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      fontWeight={700}
                      gutterBottom
                    >
                      Question {index + 1}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="primary.main"
                      fontWeight={600}
                      gutterBottom
                    >
                      {qa.question?.questionText ||
                        qa.question ||
                        "No question text"}
                    </Typography>
                    <Divider sx={{ my: 1 }} />
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      display="block"
                      gutterBottom
                    >
                      Answer:
                    </Typography>
                    <Typography variant="body2" sx={{ whiteSpace: "pre-line" }}>
                      {qa.answerText || qa.answer || "No answer provided"}
                    </Typography>
                  </Paper>
                ))
              ) : (
                <Paper
                  sx={{
                    p: 3,
                    bgcolor: (theme) => alpha(theme.palette.grey[500], 0.05),
                    border: 1,
                    borderColor: "divider",
                    textAlign: "center"
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    No questions answered for this application
                  </Typography>
                </Paper>
              )}
            </Stack>
          </Box>

          {/* Application Documents */}
          <Box>
            <Stack direction="row" alignItems="center" spacing={1} mb={2}>
              <AttachFileIcon color="primary" />
              <Typography variant="h6" fontWeight={700}>
                Submitted Documents
              </Typography>
            </Stack>
            <Grid container spacing={2}>
              {application?.uploadedDocuments?.length > 0 ? (
                application.uploadedDocuments.map((doc) => (
                  <Grid
                    item
                    xs={12}
                    sm={6}
                    key={doc.id || doc.requiredDocument?.id}
                  >
                    <Card
                      onClick={() => handleDownloadDocument(doc.documentPath)}
                      variant="outlined"
                      sx={{
                        "&:hover": {
                          boxShadow: 2,
                          borderColor: "primary.main",
                          transform: "translateY(-4px)"
                        },
                        cursor: "pointer",
                        transition: "all 0.3s ease"
                      }}
                    >
                      <CardContent>
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Avatar
                            sx={{
                              bgcolor: (theme) =>
                                alpha(theme.palette.primary.main, 0.1),
                              color: "primary.main"
                            }}
                          >
                            <DescriptionIcon />
                          </Avatar>
                          <Box flex={1} sx={{ minWidth: 0 }}>
                            <Typography
                              variant="body2"
                              fontWeight={600}
                              sx={{
                                wordBreak: "break-word",
                                overflowWrap: "break-word"
                              }}
                            >
                              {doc.requiredDocument?.documentName || "Document"}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{
                                wordBreak: "break-word",
                                overflowWrap: "break-word"
                              }}
                            >
                              {doc.documentName}
                            </Typography>
                          </Box>
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDownloadDocument(doc.documentName);
                            }}
                            title="Download document"
                          >
                            <DownloadIcon fontSize="small" />
                          </IconButton>
                        </Stack>
                      </CardContent>
                    </Card>
                  </Grid>
                ))
              ) : (
                <Grid item xs={12}>
                  <Paper
                    sx={{
                      p: 3,
                      bgcolor: (theme) => alpha(theme.palette.grey[500], 0.05),
                      border: 1,
                      borderColor: "divider",
                      textAlign: "center"
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      No documents submitted for this application
                    </Typography>
                  </Paper>
                </Grid>
              )}
            </Grid>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} variant="outlined">
          Close
        </Button>
        <Button
          variant="outlined"
          color="error"
          startIcon={<CancelOutlinedIcon />}
          onClick={() => setOpenRejectModal(true)}
          disabled={
            applicationStatus?.toLowerCase() === "rejected" ||
            applicationStatus?.toLowerCase() === "approved"
          }
          title={
            applicationStatus?.toLowerCase() === "rejected"
              ? "This application has already been rejected"
              : applicationStatus?.toLowerCase() === "approved"
              ? "This application has already been approved"
              : ""
          }
        >
          Reject
        </Button>
        <Button
          variant="contained"
          color="success"
          startIcon={<CheckCircleOutlineIcon />}
          onClick={() => setOpenApproveModal(true)}
          disabled={
            applicationStatus?.toLowerCase() === "approved" ||
            applicationStatus?.toLowerCase() === "rejected" ||
            !application?.uploadedDocuments?.length ||
            !application?.answeredQuestions?.length
          }
          title={
            applicationStatus?.toLowerCase() === "approved"
              ? "This application has already been approved"
              : applicationStatus?.toLowerCase() === "rejected"
              ? "This application has been rejected"
              : !application?.uploadedDocuments?.length ||
                !application?.answeredQuestions?.length
              ? "All documents and questions must be submitted before approval"
              : ""
          }
        >
          Approve
        </Button>
      </DialogActions>

      {/* Approve Application Modal */}
      <ApproveApplicationModal
        open={openApproveModal}
        onClose={() => setOpenApproveModal(false)}
        applicationId={application?.id}
        onApprove={(data) => {
          onApprove(data);
          setOpenApproveModal(false);
          onClose();
        }}
        isLoading={false}
      />

      {/* Reject Application Modal */}
      <RejectApplicationModal
        open={openRejectModal}
        onClose={() => setOpenRejectModal(false)}
        applicationId={application?.id}
        onReject={(data) => {
          onReject(data);
          setOpenRejectModal(false);
          onClose();
        }}
        isLoading={false}
      />
    </Dialog>
  );
};

export default ViewApplicationModal;
