import React, { useState } from "react";
import {
  Box,
  Container,
  Button,
  Typography,
  Chip,
  Divider,
  Alert,
  Grid,
  CircularProgress,
  LinearProgress,
  Stack,
  Card,
  CardContent,
  Avatar
} from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import {
  CalendarToday as CalendarIcon,
  Business as BusinessIcon,
  School as SchoolIcon,
  AccessTime as DurationIcon,
  HelpOutline as QuestionIcon,
  Description as DocumentIcon,
  ArrowBack as ArrowBackIcon,
  CheckCircle as CheckCircleIcon
} from "@mui/icons-material";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useNavigate, useParams } from "react-router-dom";
import { alpha, useTheme } from "@mui/material/styles";
import { gradientPrimary, themeLight } from "../theme";
import blueLogo from "../images/blueLogo-transparentBg.png";
import TextFieldWrapper from "../components/form-components/TextFieldWrapper";
import SelectFieldWrapper from "../components/form-components/SelectFieldWrapper";
import DatePickerWrapper from "../components/form-components/DatePickerWrapper";
import FileUploadWrapper from "../components/form-components/FileUploadWrapper";
import ApiQueries from "../apiQuries";
import { useMutation, useQuery } from "@tanstack/react-query";

const ProgrammeApplication = () => {
  const navigate = useNavigate();
  const { programmeWindowId } = useParams();
  const theme = useTheme();
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Fetch full programme window details
  const { data: windowData, isLoading: isLoadingWindow } = useQuery({
    queryKey: ["programmeWindowDetails", programmeWindowId],
    queryFn: () => ApiQueries.getProgrammeWindowById(programmeWindowId),
    enabled: !!programmeWindowId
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
      setTimeout(() => {
        navigate(-1);
      }, 3000);
    },
    onError: (error) => {
      setSubmitError(
        error?.response?.data?.message || "Failed to submit application"
      );
      setSubmitSuccess(false);
      setUploadProgress(0);
    }
  });

  if (isLoadingWindow) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 400,
            gap: 2
          }}
        >
          <CircularProgress />
          <Typography variant="body2" color="text.secondary">
            Loading application...
          </Typography>
        </Box>
      </Container>
    );
  }

  if (!windowData?.programmeWindow) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Alert severity="error">Programme window not found</Alert>
      </Container>
    );
  }

  const programmeWindow = windowData.programmeWindow;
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

  const questions =
    windowQuestions.length > 0 ? windowQuestions : legacyQuestions;
  const requiredDocuments =
    windowDocuments.length > 0 ? windowDocuments : legacyDocs;

  // Get employer info from the user object
  const employerInfo = user?.employerInformation;

  // Build initial values and validation schema dynamically
  const initialValues = {};
  const validationSchema = {};

  questions.forEach((question) => {
    const questionId = question.windowQuestionId || question.id;
    if (!questionId) return;
    const fieldName = `question_${questionId}`;
    initialValues[fieldName] = "";
    if (question.isRequired) {
      validationSchema[fieldName] = Yup.string().required(
        `${question.questionText} is required`
      );
    }
  });

  requiredDocuments.forEach((doc) => {
    const documentId = doc.windowDocumentId || doc.id;
    if (!documentId) return;
    const fieldName = `document_${documentId}`;
    initialValues[fieldName] = "";
    if (doc.isRequired) {
      validationSchema[fieldName] = Yup.mixed()
        .required(`${doc.documentName} is required`)
        .test("fileType", "Only PDF files are allowed", (value) => {
          if (!value) return true; // Let required validation handle empty files
          return value && value.type === "application/pdf";
        });
    } else {
      validationSchema[fieldName] = Yup.mixed().test(
        "fileType",
        "Only PDF files are allowed",
        (value) => {
          if (!value) return true; // Optional field, no file is okay
          return value && value.type === "application/pdf";
        }
      );
    }
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      setSubmitError(null);
      setUploadProgress(0);

      const formData = new FormData();
      const answers = [];

      Object.keys(values).forEach((key) => {
        if (key.startsWith("question_")) {
          const questionId = key.replace("question_", "");
          answers.push({
            questionId: questionId,
            answerText: values[key] || ""
          });
        } else if (key.startsWith("document_")) {
          const documentId = key.replace("document_", "");
          if (
            values[key] &&
            values[key] !== "" &&
            typeof values[key] === "object"
          ) {
            formData.append(`documents[${documentId}]`, values[key]);
          }
        }
      });

      formData.append("answers", JSON.stringify(answers));
      setUploadProgress(30);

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
    <ThemeProvider theme={themeLight}>
      <Box
        sx={{
          minHeight: "100vh",
          background: `linear-gradient(135deg, ${alpha(
            theme.palette.primary.main,
            0.05
          )} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
          py: { xs: 2, md: 4 }
        }}
      >
        <Container maxWidth="lg">
          {/* FASSET Logo */}
          <Box sx={{ textAlign: "center", mb: 3 }}>
            <img
              src={blueLogo}
              alt="FASSET Logo"
              style={{
                height: 80,
                objectFit: "contain"
              }}
            />
          </Box>

          {/* Back Button */}
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(-1)}
            sx={{
              mb: 3,
              color: "primary.main",
              fontWeight: 600,
              "&:hover": {
                bgcolor: alpha(theme.palette.primary.main, 0.05)
              }
            }}
          >
            Back
          </Button>

          <Formik
            initialValues={initialValues}
            validationSchema={Yup.object().shape(validationSchema)}
            onSubmit={handleSubmit}
            enableReinitialize
          >
            {({ isSubmitting, submitForm }) => (
              <Form>
                <Grid container spacing={3}>
                  {/* Main Content */}
                  <Grid item xs={12} lg={8}>
                    {/* Header Card */}
                    <Card
                      sx={{
                        mb: 3,
                        borderRadius: 3,
                        overflow: "hidden",
                        background: gradientPrimary,
                        color: "white"
                      }}
                    >
                      <CardContent sx={{ p: 4 }}>
                        <Typography
                          variant="h4"
                          fontWeight={700}
                          sx={{ mb: 2 }}
                        >
                          {programmeWindowName}
                        </Typography>
                        {programme && (
                          <Chip
                            icon={<SchoolIcon />}
                            label={programme.title}
                            sx={{
                              bgcolor: alpha("#fff", 0.2),
                              color: "white",
                              fontWeight: 600,
                              "& .MuiChip-icon": {
                                color: "white"
                              }
                            }}
                          />
                        )}
                      </CardContent>
                    </Card>

                    {/* Application Period */}
                    <Card sx={{ mb: 3, borderRadius: 3 }}>
                      <CardContent sx={{ p: 3 }}>
                        <Alert severity="info" icon={<CalendarIcon />}>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1}
                          >
                            <Typography variant="body2">
                              <strong>Application Period:</strong>{" "}
                              {new Date(openDate).toLocaleDateString()} -{" "}
                              {new Date(closeDate).toLocaleDateString()}
                            </Typography>
                          </Stack>
                        </Alert>

                        <Alert severity="warning" sx={{ mt: 2 }}>
                          <Typography variant="body2" sx={{ mb: 1 }}>
                            <strong>
                              Important: Before Submitting Your Application
                            </strong>
                          </Typography>
                          <Typography variant="body2" component="div">
                            Please ensure the following before proceeding to
                            ensure your application is considered:
                            <ul
                              style={{
                                marginTop: 8,
                                marginBottom: 0,
                                paddingLeft: 20
                              }}
                            >
                              <li>
                                Your profile is complete with all required
                                information
                              </li>
                              <li>
                                All documents are uploaded and not corrupted
                              </li>
                              <li>
                                Verify each document by viewing it in the
                                Documents section to confirm it opens correctly
                              </li>
                              <li>
                                If any document is corrupted, delete it and
                                upload a new one
                              </li>
                            </ul>
                          </Typography>
                        </Alert>
                      </CardContent>
                    </Card>

                    {/* Description */}
                    {description && (
                      <Card sx={{ mb: 3, borderRadius: 3 }}>
                        <CardContent sx={{ p: 3 }}>
                          <Typography
                            variant="h6"
                            fontWeight={700}
                            sx={{ mb: 2, color: "primary.main" }}
                          >
                            About This Opportunity
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ lineHeight: 1.8 }}
                            dangerouslySetInnerHTML={{ __html: description }}
                          />
                        </CardContent>
                      </Card>
                    )}

                    {/* Programme Details */}
                    {programme && (
                      <Card sx={{ mb: 3, borderRadius: 3 }}>
                        <CardContent sx={{ p: 3 }}>
                          <Typography
                            variant="h6"
                            fontWeight={700}
                            sx={{ mb: 2.5, color: "primary.main" }}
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
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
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
                        </CardContent>
                      </Card>
                    )}

                    {/* Company Info */}
                    {employerInfo && (
                      <Card sx={{ mb: 3, borderRadius: 3 }}>
                        <CardContent sx={{ p: 3 }}>
                          <Typography
                            variant="h6"
                            fontWeight={700}
                            sx={{ mb: 2.5, color: "primary.main" }}
                          >
                            Employer
                          </Typography>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={2}
                          >
                            <Avatar
                              sx={{
                                width: 60,
                                height: 60,
                                background: alpha(
                                  theme.palette.primary.main,
                                  0.1
                                ),
                                color: "primary.main"
                              }}
                            >
                              <BusinessIcon />
                            </Avatar>
                            <Box>
                              <Typography variant="h6" fontWeight={600}>
                                {employerInfo?.companyName ||
                                  employerInfo?.name ||
                                  "Employer"}
                              </Typography>
                              {employerInfo?.industry && (
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                >
                                  {employerInfo.industry}
                                </Typography>
                              )}
                            </Box>
                          </Stack>
                        </CardContent>
                      </Card>
                    )}

                    {/* Questions Section */}
                    {questions.length > 0 && (
                      <Card sx={{ mb: 3, borderRadius: 3 }}>
                        <CardContent sx={{ p: 3 }}>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1.5}
                            sx={{ mb: 3 }}
                          >
                            <QuestionIcon color="primary" />
                            <Typography
                              variant="h6"
                              fontWeight={700}
                              sx={{ color: "primary.main" }}
                            >
                              Additional Questions ({questions.length})
                            </Typography>
                          </Stack>
                          <Alert severity="info" sx={{ mb: 3 }}>
                            <Typography variant="body2">
                              Please answer the following questions to complete
                              your application.
                            </Typography>
                          </Alert>
                          {questions
                            .sort((a, b) => a.order - b.order)
                            .map((question, index) =>
                              renderQuestionField(question, index)
                            )}
                        </CardContent>
                      </Card>
                    )}

                    {/* Documents Section */}
                    {requiredDocuments.length > 0 && (
                      <Card sx={{ mb: 3, borderRadius: 3 }}>
                        <CardContent sx={{ p: 3 }}>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1.5}
                            sx={{ mb: 3 }}
                          >
                            <DocumentIcon color="primary" />
                            <Typography
                              variant="h6"
                              fontWeight={700}
                              sx={{ color: "primary.main" }}
                            >
                              Required Documents ({requiredDocuments.length})
                            </Typography>
                          </Stack>
                          <Alert severity="warning" sx={{ mb: 3 }}>
                            <Typography variant="body2">
                              Please upload all required documents to submit
                              your application. Only PDF files are allowed.
                            </Typography>
                          </Alert>
                          <Grid container spacing={3}>
                            {requiredDocuments.map((doc) => (
                              <Grid item xs={12} key={doc.id}>
                                <FileUploadWrapper
                                  name={`document_${doc.id}`}
                                  label={doc.documentName}
                                  required={doc.isRequired}
                                  accept=".pdf"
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
                        </CardContent>
                      </Card>
                    )}

                    {/* Error Alert */}
                    {submitError && (
                      <Card sx={{ mb: 3, borderRadius: 3, bgcolor: "#ffebee" }}>
                        <CardContent>
                          <Alert
                            severity="error"
                            onClose={() => setSubmitError(null)}
                          >
                            {submitError}
                          </Alert>
                        </CardContent>
                      </Card>
                    )}

                    {/* Success Alert */}
                    {submitSuccess && (
                      <Card
                        sx={{
                          mb: 3,
                          borderRadius: 3,
                          background:
                            "linear-gradient(135deg, #4caf50 0%, #388e3c 100%)",
                          color: "white"
                        }}
                      >
                        <CardContent sx={{ textAlign: "center", py: 4 }}>
                          <CheckCircleIcon sx={{ fontSize: 60, mb: 2 }} />
                          <Typography variant="h6" fontWeight={700}>
                            Application Submitted Successfully!
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{ mt: 1, opacity: 0.9 }}
                          >
                            Thank you for your application. Redirecting...
                          </Typography>
                        </CardContent>
                      </Card>
                    )}

                    {/* Upload Progress */}
                    {(isSubmitting || applyMutation.isLoading) && (
                      <Card sx={{ mb: 3, borderRadius: 3 }}>
                        <CardContent sx={{ p: 3 }}>
                          <Stack
                            direction="row"
                            spacing={2}
                            alignItems="center"
                            sx={{ mb: 2 }}
                          >
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{ flex: 1 }}
                            >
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
                              bgcolor: alpha(theme.palette.primary.main, 0.1),
                              "& .MuiLinearProgress-bar": {
                                backgroundImage: gradientPrimary,
                                borderRadius: 4
                              }
                            }}
                          />
                        </CardContent>
                      </Card>
                    )}

                    {/* Action Buttons */}
                    <Card sx={{ borderRadius: 3 }}>
                      <CardContent sx={{ p: 3 }}>
                        <Stack
                          direction={{ xs: "column", sm: "row" }}
                          spacing={2}
                          justifyContent="flex-end"
                        >
                          <Button
                            onClick={() => navigate(-1)}
                            variant="outlined"
                            sx={{
                              px: 3,
                              py: 1.5,
                              borderRadius: 2,
                              fontWeight: 600
                            }}
                            disabled={isSubmitting || applyMutation.isLoading}
                          >
                            Cancel
                          </Button>
                          <Button
                            onClick={submitForm}
                            variant="contained"
                            disabled={
                              isSubmitting ||
                              applyMutation.isLoading ||
                              submitSuccess
                            }
                            startIcon={
                              isSubmitting || applyMutation.isLoading ? (
                                <CircularProgress size={20} color="inherit" />
                              ) : null
                            }
                            sx={{
                              px: 4,
                              py: 1.5,
                              borderRadius: 2,
                              backgroundImage: gradientPrimary,
                              color: "white",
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
                        </Stack>
                      </CardContent>
                    </Card>
                  </Grid>

                  {/* Sidebar - Summary */}
                  <Grid item xs={12} lg={4}>
                    <Box sx={{ position: "sticky", top: 20 }}>
                      <Card sx={{ borderRadius: 3 }}>
                        <CardContent sx={{ p: 3 }}>
                          <Typography
                            variant="h6"
                            fontWeight={700}
                            sx={{ mb: 2.5 }}
                          >
                            Application Summary
                          </Typography>
                          <Divider sx={{ mb: 2.5 }} />

                          <Stack spacing={2}>
                            <Box>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ fontWeight: 600 }}
                              >
                                PROGRAMME
                              </Typography>
                              <Typography
                                variant="body2"
                                fontWeight={600}
                                sx={{ mt: 0.5 }}
                              >
                                {programme?.title || "Programme"}
                              </Typography>
                            </Box>

                            <Divider />

                            <Box>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ fontWeight: 600 }}
                              >
                                EMPLOYER
                              </Typography>
                              <Typography
                                variant="body2"
                                fontWeight={600}
                                sx={{ mt: 0.5 }}
                              >
                                {employerInfo?.companyName ||
                                  employerInfo?.name ||
                                  "Company"}
                              </Typography>
                            </Box>

                            <Divider />

                            <Box>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ fontWeight: 600 }}
                              >
                                QUESTIONS
                              </Typography>
                              <Typography
                                variant="body2"
                                fontWeight={600}
                                sx={{
                                  mt: 0.5,
                                  color: "primary.main"
                                }}
                              >
                                {questions.length} question
                                {questions.length !== 1 ? "s" : ""}
                              </Typography>
                            </Box>

                            <Divider />

                            <Box>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ fontWeight: 600 }}
                              >
                                REQUIRED DOCUMENTS
                              </Typography>
                              <Typography
                                variant="body2"
                                fontWeight={600}
                                sx={{
                                  mt: 0.5,
                                  color: "primary.main"
                                }}
                              >
                                {requiredDocuments.length} document
                                {requiredDocuments.length !== 1 ? "s" : ""}
                              </Typography>
                            </Box>
                          </Stack>
                        </CardContent>
                      </Card>
                    </Box>
                  </Grid>
                </Grid>
              </Form>
            )}
          </Formik>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default ProgrammeApplication;
