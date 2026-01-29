import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  IconButton,
  Stack,
  Chip,
  Divider,
  Alert,
  Grid,
  CircularProgress,
  LinearProgress
} from "@mui/material";
import {
  Close as CloseIcon,
  CalendarToday as CalendarIcon,
  Business as BusinessIcon,
  School as SchoolIcon,
  AccessTime as DurationIcon,
  HelpOutline as QuestionIcon,
  Description as DocumentIcon
} from "@mui/icons-material";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { alpha } from "@mui/material/styles";
import { gradientPrimary } from "../../theme";
import TextFieldWrapper from "../form-components/TextFieldWrapper";
import SelectFieldWrapper from "../form-components/SelectFieldWrapper";
import DatePickerWrapper from "../form-components/DatePickerWrapper";
import FileUploadWrapper from "../form-components/FileUploadWrapper";
import ApiQueries from "../../apiQuries";
import { useMutation, useQuery } from "@tanstack/react-query";

const WindowApplicationModal = ({
  open,
  onClose,
  programmeWindowId,
  onApply
}) => {
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Fetch full programme window details including questions and documents
  const { data: windowData, isLoading: isLoadingWindow } = useQuery({
    queryKey: ["programmeWindowDetails", programmeWindowId],
    queryFn: () => ApiQueries.getProgrammeWindowById(programmeWindowId),
    enabled: !!programmeWindowId && open
  });

  const applyMutation = useMutation({
    mutationFn: async ({ programmeWindowId, applicationData }) => {
      setUploadProgress(50);
      const result = await ApiQueries.applyToProgrammeWindow(
        programmeWindowId,
        applicationData
      );
      setUploadProgress(90);
      return result;
    },
    onSuccess: (data) => {
      setUploadProgress(100);
      setSubmitSuccess(true);
      setSubmitError(null);
      if (onApply) {
        onApply(data);
      }
      setTimeout(() => {
        onClose();
        setSubmitSuccess(false);
        setUploadProgress(0);
      }, 2000);
    },
    onError: (error) => {
      setSubmitError(
        error?.response?.data?.message || "Failed to submit application"
      );
      setSubmitSuccess(false);
      setUploadProgress(0);
    }
  });

  console.log("Programme Window Data:", windowData);

  if (!programmeWindowId) return null;

  const programmeWindow = windowData?.programmeWindow;

  if (isLoadingWindow || !programmeWindow) {
    return (
      <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
        <DialogContent
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            py: 8
          }}
        >
          <CircularProgress />
        </DialogContent>
      </Dialog>
    );
  }

  const {
    programmeWindowName,
    description,
    openDate,
    closeDate,
    programme,
    user,
    windowQuestions = [],
    windowDocuments = [],
    questions: legacyQuestions = [],
    requiredDocuments: legacyDocs = []
  } = programmeWindow;

  // Use windowQuestions/windowDocuments if available, otherwise fall back to questions/requiredDocuments
  const questions =
    windowQuestions.length > 0 ? windowQuestions : legacyQuestions;
  const requiredDocuments =
    windowDocuments.length > 0 ? windowDocuments : legacyDocs;

  const employerInfo = user?.employerInformation;
  const companyName = employerInfo?.companyName || "this company";

  // Build initial values and validation schema dynamically
  const initialValues = {};
  const validationSchema = {};

  // Add questions to form
  questions.forEach((question) => {
    // Use windowQuestionId if available, otherwise fall back to id
    const questionId = question.windowQuestionId || question.id;
    if (!questionId) {
      console.warn("Question missing ID:", question);
      return;
    }
    const fieldName = `question_${questionId}`;
    initialValues[fieldName] =
      question.questionType === "select" || question.questionType === "radio"
        ? ""
        : "";

    if (question.isRequired) {
      validationSchema[fieldName] = Yup.string().required(
        `${question.questionText} is required`
      );
    }
  });

  // Add documents to form
  requiredDocuments.forEach((doc) => {
    // Use windowDocumentId if available, otherwise fall back to id
    const documentId = doc.windowDocumentId || doc.id;
    if (!documentId) {
      console.warn("Document missing ID:", doc);
      return;
    }
    const fieldName = `document_${documentId}`;
    initialValues[fieldName] = ""; // Use empty string instead of null to avoid uncontrolled component warning

    if (doc.isRequired) {
      validationSchema[fieldName] = Yup.mixed().required(
        `${doc.documentName} is required`
      );
    }
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      setSubmitError(null);
      setUploadProgress(0);

      // Create FormData for file uploads
      const formData = new FormData();

      // Prepare answers array
      const answers = [];

      // Extract answers and documents from form values
      Object.keys(values).forEach((key) => {
        if (key.startsWith("question_")) {
          const questionId = key.replace("question_", "");
          answers.push({
            questionId: questionId, // Keep as string for UUID support
            answerText: values[key] || ""
          });
        } else if (key.startsWith("document_")) {
          const documentId = key.replace("document_", "");
          // Only append if there's an actual file (not empty string or null)
          if (
            values[key] &&
            values[key] !== "" &&
            typeof values[key] === "object"
          ) {
            // Append file with document ID (keep as string for UUID)
            formData.append(`documents[${documentId}]`, values[key]);
          }
        }
      });

      // Append answers as JSON string
      formData.append("answers", JSON.stringify(answers));

      // Simulate upload progress
      setUploadProgress(30);

      // Submit the application
      await applyMutation.mutateAsync({
        programmeWindowId,
        applicationData: formData
      });

      setUploadProgress(100);
    } catch (error) {
      console.error("Application submission error:", error);
      setUploadProgress(0);
    } finally {
      setSubmitting(false);
    }
  };

  const renderQuestionField = (question, index) => {
    // Use windowQuestionId if available, otherwise fall back to id
    const questionId = question.windowQuestionId || question.id;
    const fieldName = `question_${questionId}`;

    switch (question.questionType) {
      case "select":
      case "radio":
        return (
          <Box key={question.id} sx={{ mb: 3 }}>
            <SelectFieldWrapper
              name={fieldName}
              label={`${index + 1}. ${question.questionText}`}
              required={question.isRequired}
              options={
                question.options?.map((opt) => ({
                  label: opt,
                  value: opt
                })) || []
              }
            />
          </Box>
        );

      case "date":
        return (
          <Box key={question.id} sx={{ mb: 3 }}>
            <DatePickerWrapper
              name={fieldName}
              label={`${index + 1}. ${question.questionText}`}
              required={question.isRequired}
            />
          </Box>
        );

      case "textarea":
        return (
          <Box key={question.id} sx={{ mb: 3 }}>
            <TextFieldWrapper
              name={fieldName}
              label={`${index + 1}. ${question.questionText}`}
              required={question.isRequired}
              multiline
              rows={4}
            />
          </Box>
        );

      default:
        return (
          <Box key={question.id} sx={{ mb: 3 }}>
            <TextFieldWrapper
              name={fieldName}
              label={`${index + 1}. ${question.questionText}`}
              required={question.isRequired}
            />
          </Box>
        );
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      // maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          maxHeight: "90vh"
        }
      }}
    >
      <Formik
        initialValues={initialValues}
        validationSchema={Yup.object().shape(validationSchema)}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ isSubmitting, submitForm }) => (
          <Form>
            {/* Header */}
            <DialogTitle
              sx={{
                backgroundImage: gradientPrimary,
                color: "common.white",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                py: 3,
                px: 3
              }}
            >
              <Box sx={{ flex: 1, pr: 2 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                  {programmeWindowName}
                </Typography>
                {programme && (
                  <Chip
                    icon={<SchoolIcon />}
                    label={programme.title}
                    sx={{
                      bgcolor: alpha("#fff", 0.2),
                      color: "common.white",
                      fontWeight: 600,
                      "& .MuiChip-icon": {
                        color: "common.white"
                      }
                    }}
                  />
                )}
              </Box>
              <IconButton
                onClick={onClose}
                disabled={isSubmitting}
                sx={{
                  color: "common.white",
                  "&:hover": {
                    backgroundColor: alpha("#fff", 0.1)
                  }
                }}
              >
                <CloseIcon />
              </IconButton>
            </DialogTitle>

            {/* Content */}
            <DialogContent sx={{ p: 0 }}>
              <Box sx={{ p: 3 }}>
                {/* Application Period Alert */}
                <Alert severity="info" sx={{ mb: 3 }}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <CalendarIcon fontSize="small" />
                    <Typography variant="body2">
                      <strong>Application Period:</strong>{" "}
                      {new Date(openDate).toLocaleDateString()} -{" "}
                      {new Date(closeDate).toLocaleDateString()}
                    </Typography>
                  </Stack>
                </Alert>

                {/* Programme Description */}
                {description && (
                  <Box sx={{ mb: 3 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 700, mb: 1.5, color: "primary.main" }}
                    >
                      About This Opportunity
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ lineHeight: 1.8 }}
                      dangerouslySetInnerHTML={{ __html: description }}
                    />
                  </Box>
                )}

                {/* Programme Information */}
                {programme && (
                  <Box sx={{ mb: 3 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 700, mb: 1.5, color: "primary.main" }}
                    >
                      Programme Details
                    </Typography>
                    <Stack spacing={2}>
                      {programme.description && (
                        <Box
                          sx={{
                            p: 2,
                            borderRadius: 2,
                            bgcolor: alpha("#f5f5f5", 0.5),
                            border: `1px solid ${alpha("#ddd", 0.2)}`
                          }}
                        >
                          <Typography variant="body2" color="text.secondary">
                            {programme.description}
                          </Typography>
                        </Box>
                      )}
                      {programme.duration && (
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={1.5}
                        >
                          <DurationIcon color="primary" />
                          <Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Duration
                            </Typography>
                            <Typography variant="body2" fontWeight={600}>
                              {programme.duration}
                            </Typography>
                          </Box>
                        </Stack>
                      )}
                    </Stack>
                  </Box>
                )}

                <Divider sx={{ my: 3 }} />

                {/* Applying To */}
                {employerInfo && (
                  <Box sx={{ mb: 3 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{ fontWeight: 700, mb: 1.5, color: "primary.main" }}
                    >
                      Applying to {companyName}
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                      <BusinessIcon color="primary" sx={{ fontSize: 40 }} />
                      <Box>
                        <Typography variant="h6" fontWeight={600}>
                          {employerInfo.companyName}
                        </Typography>
                        {employerInfo.industry && (
                          <Typography variant="body2" color="text.secondary">
                            {employerInfo.industry}
                          </Typography>
                        )}
                      </Box>
                    </Stack>
                  </Box>
                )}

                {/* Additional Questions Form */}
                {questions.length > 0 && (
                  <>
                    <Divider sx={{ my: 3 }} />
                    <Box sx={{ mb: 3 }}>
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                        sx={{ mb: 2 }}
                      >
                        <QuestionIcon color="primary" />
                        <Typography
                          variant="subtitle1"
                          sx={{ fontWeight: 700, color: "primary.main" }}
                        >
                          Additional Questions ({questions.length})
                        </Typography>
                      </Stack>
                      <Alert severity="info" sx={{ mb: 3 }}>
                        <Typography variant="body2">
                          Please answer the following questions to complete your
                          application.
                        </Typography>
                      </Alert>

                      {questions
                        .sort((a, b) => a.order - b.order)
                        .map((question, index) =>
                          renderQuestionField(question, index)
                        )}
                    </Box>
                  </>
                )}

                {/* Required Documents Upload */}
                {requiredDocuments.length > 0 && (
                  <>
                    <Divider sx={{ my: 3 }} />
                    <Box>
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                        sx={{ mb: 2 }}
                      >
                        <DocumentIcon color="primary" />
                        <Typography
                          variant="subtitle1"
                          sx={{ fontWeight: 700, color: "primary.main" }}
                        >
                          Required Documents ({requiredDocuments.length})
                        </Typography>
                      </Stack>
                      <Alert severity="warning" sx={{ mb: 3 }}>
                        <Typography variant="body2">
                          Please upload all required documents to submit your
                          application.
                        </Typography>
                      </Alert>

                      <Grid container spacing={3}>
                        {requiredDocuments.map((doc) => (
                          <Grid item xs={12} key={doc.id}>
                            <FileUploadWrapper
                              name={`document_${doc.id}`}
                              label={doc.documentName}
                              required={doc.isRequired}
                              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                            />
                            {doc.documentDescription && (
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ mt: 0.5, display: "block" }}
                              >
                                {doc.documentDescription}
                              </Typography>
                            )}
                          </Grid>
                        ))}
                      </Grid>
                    </Box>
                  </>
                )}

                {/* Upload Progress */}
                {(isSubmitting || applyMutation.isLoading) && (
                  <Box sx={{ mt: 3 }}>
                    <Stack
                      direction="row"
                      spacing={2}
                      alignItems="center"
                      sx={{ mb: 1 }}
                    >
                      <Typography variant="body2" color="text.secondary">
                        Submitting application...
                      </Typography>
                      <Typography
                        variant="body2"
                        fontWeight={600}
                        color="primary"
                      >
                        {uploadProgress}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={uploadProgress}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        bgcolor: alpha("#667eea", 0.1),
                        "& .MuiLinearProgress-bar": {
                          backgroundImage: gradientPrimary,
                          borderRadius: 4
                        }
                      }}
                    />
                  </Box>
                )}

                {/* Success Alert */}
                {submitSuccess && (
                  <Alert severity="success" sx={{ mt: 3 }}>
                    Application submitted successfully! Closing...
                  </Alert>
                )}

                {/* Error Alert */}
                {submitError && (
                  <Alert
                    severity="error"
                    sx={{ mt: 3 }}
                    onClose={() => setSubmitError(null)}
                  >
                    {submitError}
                  </Alert>
                )}
              </Box>
            </DialogContent>

            {/* Actions */}
            <DialogActions
              sx={{
                p: 3,
                pt: 2,
                borderTop: `1px solid ${alpha("#ddd", 0.2)}`
              }}
            >
              <Button
                onClick={onClose}
                variant="outlined"
                sx={{ minWidth: 100 }}
                disabled={isSubmitting || applyMutation.isLoading}
              >
                Cancel
              </Button>
              <Button
                onClick={submitForm}
                variant="contained"
                disabled={
                  isSubmitting || applyMutation.isLoading || submitSuccess
                }
                startIcon={
                  isSubmitting || applyMutation.isLoading ? (
                    <CircularProgress size={20} color="inherit" />
                  ) : null
                }
                sx={{
                  minWidth: 150,
                  backgroundImage: gradientPrimary,
                  color: "common.white",
                  fontWeight: 600,
                  "&:hover": {
                    filter: "brightness(0.95)"
                  }
                }}
              >
                {isSubmitting || applyMutation.isLoading
                  ? "Submitting..."
                  : submitSuccess
                  ? "Submitted!"
                  : "Submit Application"}
              </Button>
            </DialogActions>
          </Form>
        )}
      </Formik>
    </Dialog>
  );
};

export default WindowApplicationModal;
