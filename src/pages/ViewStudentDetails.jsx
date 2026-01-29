import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  Grid,
  Paper,
  Stack,
  Typography
} from "@mui/material";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import SchoolIcon from "@mui/icons-material/School";
import InterestsIcon from "@mui/icons-material/Interests";
import DescriptionIcon from "@mui/icons-material/Description";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import StudentItemDetail from "../components/StudentItemDetail";

const ViewStudentDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const student = location.state?.student;

  console.log("Student Data:", student);    

  if (!student) {
    return (
      <Box p={4}>
        <Typography variant="h6">No student data found.</Typography>
        <Button onClick={() => navigate(-1)} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Box>
    );
  }

  return (
    <Stack width="100%" justifyContent="center" alignItems="center" mt={9}>
      <Stack
        component={Paper}
        width="90%"
        borderRadius={3}
        elevation={0}
        sx={(theme) => ({
          borderWidth: "1px",
          borderColor: theme.palette.divider,
          background: "#fff"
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
            <Typography fontSize={20} fontWeight="bolder">
              Student: {student.firstName} {student.middleName} {student.lastName}
            </Typography>
            <Chip
              variant="outlined"
              color="success"
              label={student.status || "Active"}
            />
          </Stack>
          <Stack padding={2} direction="row" spacing={2}>
            <Button
              variant="contained"
              sx={{
                background: "linear-gradient(90deg, #1976d2 0%, #21cbf3 100%)",
                color: "#FFFFFF"
              }}
              startIcon={<EditIcon />}
            >
              Edit Student
            </Button>
            <Button
              variant="contained"
              color="warning"
              sx={{ color: "#FFFFFF" }}
              startIcon={<AddIcon />}
              onClick={() => navigate(-1)}
            >
              Back
            </Button>
          </Stack>
        </Stack>
        <Grid container spacing={1} p={2}>
          {/* Personal Info */}
          <Grid item xs={12} md={6}>
            <Stack direction="row" spacing={1} alignItems="center">
              <AssignmentIndIcon fontSize="large" sx={{ color: "primary.main" }} />
              <Typography fontSize={20} sx={{ color: "primary.main", fontWeight: "bolder" }}>
                Personal Info
              </Typography>
            </Stack>
            <Grid container spacing={1} mt={1}>
              <Grid item xs={12} md={12}>
                <StudentItemDetail title="Full Name" detail={`${student.firstName} ${student.middleName} ${student.lastName}`} />
              </Grid>
              <Grid item xs={12} md={12}>
                <StudentItemDetail title="Email" detail={student.email} />
              </Grid>
              <Grid item xs={12} md={12}>
                <StudentItemDetail title="ID Number" detail={student.identificationNumber || '-'} />
              </Grid>
              <Grid item xs={12} md={12}>
                <StudentItemDetail title="Passport Number" detail={student.passportNumber || '-'} />
              </Grid>
              <Grid item xs={12} md={12}>
                <StudentItemDetail title="Status" detail={student.status || '-'} />
              </Grid>
              {/* Add studentInformation fields here */}
              {student.studentInformation &&
                Object.entries(student.studentInformation).map(([key, value]) => (
                  <Grid item xs={12} md={12} key={key}>
                    <StudentItemDetail title={key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} detail={value || '-'} />
                  </Grid>
                ))}
            </Grid>
          </Grid>
          {/* Education */}
          <Grid item xs={12} md={6}>
            <Stack direction="row" spacing={2} alignItems="center">
              <SchoolIcon fontSize="large" sx={{ color: "primary.main" }} />
              <Typography
                fontSize={20}
                sx={{ color: "primary.main", fontWeight: "bolder" }}
              >
                Education
              </Typography>
            </Stack>
            <Grid container spacing={2} mt={1}>
              <Grid item xs={12} md={12}>
                <StudentItemDetail title="Basic" detail={student.basicEducation || '-'} />
              </Grid>
              {/* Tertiary Education Sub Header and List (string or array) */}
              <Grid item xs={12} md={12}>
                <Typography fontWeight={600} color="primary.main" mt={2} mb={1}>
                  Tertiary Education
                </Typography>
                {Array.isArray(student.tertiaryEducation)
                  ? (student.tertiaryEducation.length > 0 ? (
                      <Stack spacing={1}>
                        {student.tertiaryEducation.map((edu, idx) => (
                          <StudentItemDetail
                            key={idx}
                            title={edu.qualification || `Qualification ${idx + 1}`}
                            detail={Object.values(edu).join(" ")}
                          />
                        ))}
                      </Stack>
                    ) : (
                      <Typography color="text.secondary">
                        No tertiary qualifications listed.
                      </Typography>
                    ))
                  : (student.tertiaryEducation && student.tertiaryEducation.length > 0 ? (
                      <Stack spacing={1}>
                        {student.tertiaryEducation.split(',').map((qual, idx) => (
                          <StudentItemDetail
                            key={idx}
                            title={`Qualification ${idx + 1}`}
                            detail={qual.trim()}
                          />
                        ))}
                      </Stack>
                    ) : (
                      <Typography color="text.secondary">
                        No tertiary qualifications listed.
                      </Typography>
                    ))}
              </Grid>
            </Grid>
          </Grid>
          {/* Learner Interests as List (string or array) */}
          <Grid item xs={12} md={6}>
            <Stack direction="row" spacing={2} alignItems="center" mt={2}>
              <InterestsIcon fontSize="large" sx={{ color: "primary.main" }} />
              <Typography fontSize={20} sx={{ color: "primary.main", fontWeight: "bolder" }}>
                Learner Interests
              </Typography>
            </Stack>
            <Grid container spacing={2} mt={1}>
              {Array.isArray(student.studentProgrammes) && student.studentProgrammes.length > 0 ? (
                student.studentProgrammes.map((programme, idx) => (
                  <Grid item xs={12} key={idx}>
                    <StudentItemDetail
                      title={programme.programmes?.title || `Interest ${idx + 1}`}
                      detail={Object.values(programme.programmes).join(" ")}
                    />
                  </Grid>
                ))
              ) : (typeof student.studentProgrammes === 'string' && student.studentProgrammes.length > 0 ? (
                student.studentProgrammes.split(',').map((interest, idx) => (
                  <Grid item xs={12} key={idx}>
                    <StudentItemDetail
                      title={`Interest ${idx + 1}`}
                      detail={interest.trim()}
                    />
                  </Grid>
                ))
              ) : (
                <Grid item xs={12}>
                  <Typography color="text.secondary">
                    No learner interests listed.
                  </Typography>
                </Grid>
              ))}
            </Grid>
          </Grid>
          {/* Documents as List (array) */}
          <Grid item xs={12} md={6}>
            <Stack direction="row" spacing={2} alignItems="center" mt={2}>
              <DescriptionIcon fontSize="large" sx={{ color: "primary.main" }} />
              <Typography
                fontSize={20}
                sx={{ color: "primary.main", fontWeight: "bolder" }}
              >
                Documents
              </Typography>
            </Stack>
            <Grid container spacing={2} mt={1}>
              {Array.isArray(student.attachments) && student.attachments.length > 0 ? (
                student.attachments.map((doc, idx) => (
                  <Grid item xs={12} key={idx}>
                    <StudentItemDetail
                      title={doc.documentName}
                      detail={doc.originalFileName}
                    />
                    <Button
                      variant="contained"
                      size="small"
                      sx={{ mt: 1, mb: 2 }}
                      href={
                        process.env.REACT_APP_API_URL +
                        "/uploads/students/" +
                        doc.blobFileName
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                    >
                      Download
                    </Button>
                  </Grid>
                ))
              ) : (
                <Grid item xs={12}>
                  <Typography color="text.secondary">
                    No documents uploaded.
                  </Typography>
                </Grid>
              )}
            </Grid>
          </Grid>
        </Grid>
      </Stack>
    </Stack>
  );
};

export default ViewStudentDetails;
