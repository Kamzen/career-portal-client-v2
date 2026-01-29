import React, { useState } from "react";
import {
  Button,
  Chip,
  Grid,
  Paper,
  Stack,
  Typography,
  CircularProgress,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import SchoolIcon from "@mui/icons-material/School";
import InterestsIcon from "@mui/icons-material/Interests";
import DescriptionIcon from "@mui/icons-material/Description";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import EmailIcon from "@mui/icons-material/Email";
import StudentItemDetail from "../../components/StudentItemDetail";
import BackButton from "../../components/navigation/BackButton";
import { gradientPrimary } from "../../theme";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";

const LearnerDetails = () => {
  const { id } = useParams();
  const [openContactModal, setOpenContactModal] = useState(false);

  const {
    data: student,
    isLoading,
    error
  } = useQuery({
    queryKey: ["student", id],
    queryFn: () => ApiQueries.getStudentById(id),
    enabled: !!id
  });

  console.log("student", student);

  const handleDownloadDocument = (filename) => {
    const downloadUrl = `${process.env.REACT_APP_API_URL}/student/downloadDocument?filename=${filename}`;
    window.open(downloadUrl, "_blank");
  };

  const handleDownloadCertificate = (filename) => {
    const downloadUrl = `${process.env.REACT_APP_API_URL}/student/downloadCertificate?filename=${filename}`;
    window.open(downloadUrl, "_blank");
  };

  const handleOpenContactModal = () => {
    setOpenContactModal(true);
  };

  const handleCloseContactModal = () => {
    setOpenContactModal(false);
  };

  if (isLoading) {
    return (
      <Stack width="100%" justifyContent="center" alignItems="center" mt={9}>
        <BackButton />
        <Box mt={4} display="flex" flexDirection="column" alignItems="center">
          <CircularProgress />
          <Typography mt={2}>Loading student details...</Typography>
        </Box>
      </Stack>
    );
  }

  if (error || !student) {
    return (
      <Stack width="100%" justifyContent="center" alignItems="center" mt={9}>
        <BackButton />
        <Paper sx={{ p: 4, mt: 4 }}>
          <Typography variant="h6">
            {error ? "Error loading student data" : "No learner data found."}
          </Typography>
        </Paper>
      </Stack>
    );
  }

  const info = student.studentInformation || {};
  // Only show ID or Passport, not both
  const idOrPassport = info.identificationNumber
    ? { label: "ID Number", value: info.identificationNumber }
    : { label: "Passport Number", value: info.passportNumber || "-" };

  // Address fields to display
  const address = student?.studentAddress || {};
  const addressFields = [
    {
      label: "Street Number",
      value: address.streetNumber || address.street_number
    },
    { label: "Street Name", value: address.streetName || address.street_name },
    { label: "Suburb", value: address.suburb },
    { label: "City", value: address.city },
    { label: "Province", value: address.province },
    { label: "Country", value: address.country },
    { label: "Postal Code", value: address.postalCode || address.postal_code }
  ];

  return (
    <Stack width="100%" justifyContent="center" alignItems="center" mt={9}>
      <BackButton />
      <Stack
        component={Paper}
        width="90%"
        borderRadius={3}
        elevation={0}
        sx={(theme) => ({
          borderWidth: "1px",
          borderColor: theme.palette.divider
        })}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={(theme) => ({
            borderBottom: 1,
            borderColor: theme.palette.divider
          })}
        >
          <Stack
            height={60}
            direction="row"
            alignItems="center"
            padding={2}
            spacing={2}
          >
            <Typography
              fontSize={20}
              fontWeight="bolder"
              sx={{
                background: gradientPrimary,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text"
              }}
            >
              Student Details
            </Typography>
            <Chip variant="outlined" color="success" label="Active" />
          </Stack>
          <Stack padding={2} direction="row" spacing={2}>
            <Button
              variant="contained"
              onClick={handleOpenContactModal}
              sx={{
                background: gradientPrimary,
                color: "#FFFFFF"
              }}
              startIcon={<EmailIcon />}
            >
              Contact Student
            </Button>
          </Stack>
        </Stack>
        <Grid container spacing={1} p={2}>
          {/* Basic Information */}
          <Grid item xs={12} md={6}>
            <Stack direction="row" spacing={1} alignItems="center">
              <AssignmentIndIcon
                fontSize="large"
                sx={{ color: "primary.main" }}
              />
              <Typography
                fontSize={20}
                sx={{ color: "primary.main", fontWeight: "bolder" }}
              >
                Basic Information
              </Typography>
            </Stack>
            <Grid container spacing={1} mt={1}>
              <Grid item xs={12} md={12}>
                <StudentItemDetail
                  title="Mobile Number"
                  detail={info.mobileNumber || "-"}
                />
              </Grid>
              <Grid item xs={12} md={12}>
                <StudentItemDetail
                  title={idOrPassport.label}
                  detail={idOrPassport.value}
                />
              </Grid>
              <Grid item xs={12} md={12}>
                <StudentItemDetail title="Race" detail={info.race || "-"} />
              </Grid>
              <Grid item xs={12} md={12}>
                <StudentItemDetail
                  title="Disability"
                  detail={info.disbility || "-"}
                />
              </Grid>
              <Grid item xs={12} md={12}>
                <StudentItemDetail
                  title="Career Status"
                  detail={info.careerStatus || "-"}
                />
              </Grid>
              <Grid item xs={12} md={12}>
                <StudentItemDetail
                  title="Status"
                  detail={info.completed ? "Completed" : "Not Completed"}
                />
              </Grid>
            </Grid>
          </Grid>
          {/* Address Information */}
          <Grid item xs={12} md={6}>
            <Stack direction="row" spacing={2} alignItems="center">
              <AssignmentIndIcon
                fontSize="large"
                sx={{ color: "primary.main" }}
              />
              <Typography
                fontSize={20}
                sx={{ color: "primary.main", fontWeight: "bolder" }}
              >
                Address Information
              </Typography>
            </Stack>
            <Grid container spacing={1} mt={1}>
              {addressFields.map((field) => (
                <Grid item xs={12} md={12} key={field.label}>
                  <StudentItemDetail
                    title={field.label}
                    detail={field.value || "-"}
                  />
                </Grid>
              ))}
            </Grid>
          </Grid>
          {/* Education */}
          <Grid item xs={12}>
            <Stack direction="row" spacing={2} alignItems="center" mb={2}>
              <SchoolIcon fontSize="large" sx={{ color: "primary.main" }} />
              <Typography
                fontSize={20}
                sx={{ color: "primary.main", fontWeight: "bolder" }}
              >
                Education
              </Typography>
            </Stack>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                  <SchoolIcon
                    fontSize="medium"
                    sx={{ color: "primary.main" }}
                  />
                  <Typography
                    fontWeight={600}
                    color="primary.main"
                    fontSize={16}
                  >
                    Basic Education
                  </Typography>
                </Stack>
                {student?.basicEducation ? (
                  <Stack spacing={1}>
                    <StudentItemDetail
                      title="Grade"
                      detail={student.basicEducation.grade || "-"}
                    />
                    <StudentItemDetail
                      title="School"
                      detail={student.basicEducation.school || "-"}
                    />
                    <StudentItemDetail
                      title="City"
                      detail={student.basicEducation.city || "-"}
                    />
                    <StudentItemDetail
                      title="Province"
                      detail={student.basicEducation.province || "-"}
                    />
                    {Array.isArray(student.basicEducation.subjects) &&
                      student.basicEducation.subjects.length > 0 && (
                        <>
                          <Typography
                            fontWeight={600}
                            color="primary.main"
                            mt={1}
                          >
                            Subjects & Marks
                          </Typography>
                          <Stack spacing={0.5}>
                            {student.basicEducation.subjects.map(
                              (subject, idx) => (
                                <StudentItemDetail
                                  key={idx}
                                  title={subject.name}
                                  detail={`${subject.percentage}%`}
                                />
                              )
                            )}
                          </Stack>
                        </>
                      )}
                  </Stack>
                ) : (
                  <Typography color="text.secondary">
                    No basic education information.
                  </Typography>
                )}
              </Grid>
              <Grid item xs={12} md={6}>
                <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                  <AutoStoriesIcon
                    fontSize="medium"
                    sx={{ color: "primary.main" }}
                  />
                  <Typography
                    fontWeight={600}
                    color="primary.main"
                    fontSize={16}
                  >
                    Tertiary Education
                  </Typography>
                </Stack>
                {Array.isArray(student?.tertiaryEducation) &&
                student.tertiaryEducation.length > 0 ? (
                  <Stack spacing={2}>
                    {student.tertiaryEducation.map((edu, idx) => (
                      <Stack
                        key={idx}
                        spacing={1}
                        sx={{
                          p: 2,
                          borderRadius: 1
                        }}
                      >
                        <StudentItemDetail
                          title="Education Level"
                          detail={edu.educationLevel || "-"}
                        />
                        <StudentItemDetail
                          title="Field of Study"
                          detail={edu.fieldOfStudy || "-"}
                        />
                        <StudentItemDetail
                          title="Institution"
                          detail={edu.institution || "-"}
                        />
                        <StudentItemDetail
                          title="Start Year"
                          detail={edu.startYear || "-"}
                        />
                        <StudentItemDetail
                          title="End Year"
                          detail={edu.endYear || "-"}
                        />
                        <StudentItemDetail
                          title="Status"
                          detail={edu.status || "-"}
                        />
                      </Stack>
                    ))}
                  </Stack>
                ) : (
                  <Typography color="text.secondary">
                    No tertiary qualifications listed.
                  </Typography>
                )}
              </Grid>
            </Grid>
          </Grid>
          {/* Learner Interests and Attachments side by side */}
          <Grid item xs={12}>
            <Grid container spacing={2}>
              {/* Learner Interests and Skills */}
              <Grid item xs={12} md={6}>
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                  mt={2}
                  mb={1}
                >
                  <InterestsIcon
                    fontSize="large"
                    sx={{ color: "primary.main" }}
                  />
                  <Typography
                    fontSize={20}
                    sx={{ color: "primary.main", fontWeight: "bolder" }}
                  >
                    Programmes & Skills
                  </Typography>
                </Stack>
                <Stack spacing={2} mt={1}>
                  <Typography fontWeight={600} color="primary.main">
                    Programmes
                  </Typography>
                  {Array.isArray(student?.studentProgrammes) &&
                  student.studentProgrammes.length > 0 ? (
                    <Stack spacing={1}>
                      {student.studentProgrammes.map((prog, idx) => (
                        <StudentItemDetail
                          key={idx}
                          title={
                            prog.programmes?.title || `Programme ${idx + 1}`
                          }
                          detail={prog.programmes?.description || "-"}
                        />
                      ))}
                    </Stack>
                  ) : (
                    <Typography color="text.secondary" fontSize={14}>
                      No programmes enrolled.
                    </Typography>
                  )}

                  <Typography fontWeight={600} color="primary.main" mt={2}>
                    Professional Skills
                  </Typography>
                  {Array.isArray(student?.skills) &&
                  student.skills.length > 0 ? (
                    <Stack spacing={1}>
                      {student.skills.map((skill, idx) => (
                        <StudentItemDetail
                          key={idx}
                          title={skill.skill || `Skill ${idx + 1}`}
                          detail={skill.skillLevel || "-"}
                        />
                      ))}
                    </Stack>
                  ) : (
                    <Typography color="text.secondary" fontSize={14}>
                      No skills listed.
                    </Typography>
                  )}
                </Stack>
              </Grid>
              {/* Certificates & Documents */}
              <Grid item xs={12} md={6}>
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                  mt={2}
                  mb={1}
                >
                  <DescriptionIcon
                    fontSize="large"
                    sx={{ color: "primary.main" }}
                  />
                  <Typography
                    fontSize={20}
                    sx={{ color: "primary.main", fontWeight: "bolder" }}
                  >
                    Certificates & Documents
                  </Typography>
                </Stack>
                <Stack spacing={2} mt={1}>
                  <Typography fontWeight={600} color="primary.main">
                    Certificates
                  </Typography>
                  {Array.isArray(student?.certificates) &&
                  student.certificates.length > 0 ? (
                    <Stack spacing={1}>
                      {student.certificates.map((cert, idx) => (
                        <StudentItemDetail
                          key={idx}
                          title={`${cert.course || "Certificate"} - ${
                            cert.year || "-"
                          }`}
                          detail={cert.originalFileName || "-"}
                          action={
                            <Typography
                              component="button"
                              onClick={() =>
                                handleDownloadCertificate(
                                  cert.certificateFileName
                                )
                              }
                              variant="body2"
                              color="primary"
                              sx={{
                                textDecoration: "underline",
                                cursor: "pointer",
                                fontWeight: 500,
                                background: "none",
                                border: "none",
                                padding: 0
                              }}
                            >
                              Download
                            </Typography>
                          }
                        />
                      ))}
                    </Stack>
                  ) : (
                    <Typography color="text.secondary" fontSize={14}>
                      No certificates uploaded.
                    </Typography>
                  )}

                  <Typography fontWeight={600} color="primary.main" mt={2}>
                    Attachments
                  </Typography>
                  {Array.isArray(student?.attachments) &&
                  student.attachments.length > 0 ? (
                    <Stack spacing={1}>
                      {student.attachments.map((doc, idx) => (
                        <StudentItemDetail
                          key={idx}
                          title={doc.documentName || `Attachment ${idx + 1}`}
                          detail={doc.originalFileName || "-"}
                          action={
                            <Typography
                              component="button"
                              onClick={() =>
                                handleDownloadDocument(doc.blobFileName)
                              }
                              variant="body2"
                              color="primary"
                              sx={{
                                textDecoration: "underline",
                                cursor: "pointer",
                                fontWeight: 500,
                                background: "none",
                                border: "none",
                                padding: 0
                              }}
                            >
                              Download
                            </Typography>
                          }
                        />
                      ))}
                    </Stack>
                  ) : (
                    <Typography color="text.secondary" fontSize={14}>
                      No attachments uploaded.
                    </Typography>
                  )}
                </Stack>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Stack>

      {/* Contact Student Modal */}
      <Dialog
        open={openContactModal}
        onClose={handleCloseContactModal}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle
          sx={{
            background: gradientPrimary,
            color: "#FFFFFF",
            fontWeight: "bold"
          }}
        >
          Contact Student Information
        </DialogTitle>
        <DialogContent sx={{ pt: 3, mt: 3 }}>
          <Stack spacing={2}>
            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary">
                Full Name
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                {student?.firstName} {student?.middleName || ""} {student?.lastName}
              </Typography>
            </Stack>

            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary">
                Email Address
              </Typography>
              <Typography
                variant="body1"
                fontWeight={600}
                sx={{ wordBreak: "break-all" }}
              >
                {student?.email || "-"}
              </Typography>
            </Stack>

            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary">
                Mobile Number
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                {student?.studentInformation?.mobileNumber || "-"}
              </Typography>
            </Stack>

            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary">
                Address
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                {student?.studentAddress?.streetNumber}{" "}
                {student?.studentAddress?.streetName}
                {student?.studentAddress?.streetNumber ||
                student?.studentAddress?.streetName
                  ? ","
                  : ""}{" "}
                {student?.studentAddress?.suburb || ""}
                {student?.studentAddress?.suburb ? "," : ""}{" "}
                {student?.studentAddress?.city}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {student?.studentAddress?.province},{" "}
                {student?.studentAddress?.country}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Postal Code: {student?.studentAddress?.postalCode || "-"}
              </Typography>
            </Stack>

            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary">
                Status
              </Typography>
              <Chip
                label={student?.status?.toUpperCase() || "ACTIVE"}
                color={student?.status === "active" ? "success" : "default"}
                variant="outlined"
                size="small"
              />
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseContactModal} color="primary">
            Close
          </Button>
          <Button
            onClick={() => {
              window.location.href = `mailto:${student?.email}`;
            }}
            variant="contained"
            sx={{ background: gradientPrimary, color: "#FFFFFF" }}
          >
            Send Email
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
};

export default LearnerDetails;
