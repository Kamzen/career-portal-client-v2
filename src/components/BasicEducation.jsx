import {
  Alert,
  LinearProgress,
  Stack,
  Typography,
  Card,
  CardContent,
  Box,
  Grid,
  Button,
  Fade,
  Avatar,
  Divider,
  Chip,
  Tooltip
} from "@mui/material";
import {
  School as SchoolIcon,
  Add as AddIcon,
  CalendarToday as CalendarIcon,
  Warning as WarningIcon
} from "@mui/icons-material";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import ApiQueries from "../apiQuries";
import AddEducationModal from "./modals/AddEducationModal";
import { alpha, keyframes } from "@mui/material/styles";
import { gradientPrimary } from "../theme";

// Animation keyframes
const slideIn = keyframes`
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const BasicEducation = () => {
  const [page] = React.useState(1);
  const itemsPerPage = 6;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["userInfo"],
    queryFn: () => {
      return ApiQueries.userInfo();
    }
  });

  if (isLoading) {
    return (
      <Box
        sx={{
          p: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2
        }}
      >
        <LinearProgress sx={{ width: "100%", borderRadius: 1 }} />
        <Typography variant="body2" color="text.secondary">
          Loading your education details...
        </Typography>
      </Box>
    );
  }

  if (isError) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error" sx={{ borderRadius: 2 }}>
          Error happened fetching your information
        </Alert>
      </Box>
    );
  }

  // Handle both single basicEducation object and studentBasicEducation array
  const basicEducationArray = data?.studentBasicEducation || [];
  const singleBasicEducation = data?.basicEducation;

  // Combine both data sources - if there's a single basicEducation, use it; otherwise use the array
  let educationData = [];
  if (singleBasicEducation) {
    educationData = [singleBasicEducation];
  } else if (basicEducationArray.length > 0) {
    // Only show the first education record
    educationData = [basicEducationArray[0]];
  }

  const startIndex = (page - 1) * itemsPerPage;
  const paginatedData = educationData.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Header Section */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
            Basic Education
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage your school qualifications and results
          </Typography>
        </Box>
      </Stack>

      {/* Education Cards Grid */}
      {educationData.length === 0 ? (
        <Card
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: 3,
            border: `2px dashed ${alpha("#1976d2", 0.3)}`,
            background: alpha("#1976d2", 0.02)
          }}
        >
          <Avatar
            sx={{
              width: 80,
              height: 80,
              mx: "auto",
              mb: 2,
              background: alpha("#1976d2", 0.1),
              color: "#1976d2"
            }}
          >
            <SchoolIcon sx={{ fontSize: 40 }} />
          </Avatar>
          <Typography variant="h6" fontWeight={600} sx={{ mb: 1 }}>
            No Education Records
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Add your school qualifications to complete your profile
          </Typography>
          <AddEducationModal>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              sx={{
                px: 3,
                py: 1.5,
                borderRadius: 2,
                background: gradientPrimary,
                "&:hover": {
                  background: gradientPrimary,
                  filter: "brightness(1.05)"
                }
              }}
            >
              Add Education
            </Button>
          </AddEducationModal>
        </Card>
      ) : (
        <>
          <Grid container spacing={3}>
            {paginatedData.map((education, index) => (
              <Grid item xs={12} md={12} xl={8} key={index}>
                <Fade in timeout={500 + index * 100}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: `0 12px 40px ${alpha("#000", 0.15)}`
                      },
                      animation: `${slideIn} 0.6s ease-out ${index * 0.1}s both`
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      {/* Header */}
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={2}
                        sx={{ mb: 2 }}
                      >
                        <Avatar
                          sx={{
                            width: 50,
                            height: 50,
                            background: alpha("#4caf50", 0.1),
                            color: "#4caf50"
                          }}
                        >
                          <SchoolIcon />
                        </Avatar>
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography
                            variant="h6"
                            fontWeight={700}
                            sx={{
                              wordBreak: "break-word",
                              pr: 1 // Add right padding to prevent overlap
                            }}
                          >
                            {education.typeOfQualification ||
                              education.grade ||
                              "Qualification"}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 0.5
                            }}
                          >
                            <CalendarIcon sx={{ fontSize: 16 }} />
                            {education.yearCompleted ||
                              education.year ||
                              "2023"}
                          </Typography>
                        </Box>
                        <AddEducationModal
                          basicEducation={singleBasicEducation}
                          userId={data?.id}
                        />
                      </Stack>

                      <Divider sx={{ my: 2 }} />

                      {/* Subjects Warning if missing */}
                      {(!education.subjects ||
                        education.subjects.length === 0) && (
                        <Alert
                          severity="warning"
                          icon={<WarningIcon />}
                          sx={{
                            mb: 2,
                            borderRadius: 2,
                            "& .MuiAlert-message": {
                              width: "100%"
                            }
                          }}
                        >
                          <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                          >
                            <Box>
                              <Typography variant="body2" fontWeight={600}>
                                Subjects Required
                              </Typography>
                              <Typography variant="caption">
                                Please update your education record to include
                                at least 6 subjects with scores
                              </Typography>
                            </Box>
                          </Stack>
                        </Alert>
                      )}

                      {/* Details Grid */}
                      <Grid container spacing={2}>
                        <Grid item xs={12}>
                          <Box
                            sx={{
                              p: 2,
                              borderRadius: 2,
                              background: alpha("#f5f5f5", 0.5),
                              border: `1px solid ${alpha("#ddd", 0.3)}`
                            }}
                          >
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontWeight: 600 }}
                            >
                              Institution
                            </Typography>
                            <Typography variant="body1" fontWeight={600}>
                              {education.instituteName ||
                                education.school ||
                                "Not specified"}
                            </Typography>
                          </Box>
                        </Grid>

                        {education.languageOfLearning && (
                          <Grid item xs={6}>
                            <Box
                              sx={{
                                p: 2,
                                borderRadius: 2,
                                background: alpha("#2196f3", 0.05),
                                border: `1px solid ${alpha("#2196f3", 0.2)}`
                              }}
                            >
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ fontWeight: 600 }}
                              >
                                Language
                              </Typography>
                              <Typography variant="body2" fontWeight={600}>
                                {education.languageOfLearning}
                              </Typography>
                            </Box>
                          </Grid>
                        )}

                        {education.city && (
                          <Grid item xs={6}>
                            <Box
                              sx={{
                                p: 2,
                                borderRadius: 2,
                                background: alpha("#9c27b0", 0.05),
                                border: `1px solid ${alpha("#9c27b0", 0.2)}`
                              }}
                            >
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ fontWeight: 600 }}
                              >
                                City
                              </Typography>
                              <Typography variant="body2" fontWeight={600}>
                                {education.city}
                              </Typography>
                            </Box>
                          </Grid>
                        )}

                        {education.province && (
                          <Grid item xs={6}>
                            <Box
                              sx={{
                                p: 2,
                                borderRadius: 2,
                                background: alpha("#607d8b", 0.05),
                                border: `1px solid ${alpha("#607d8b", 0.2)}`
                              }}
                            >
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ fontWeight: 600 }}
                              >
                                Province
                              </Typography>
                              <Typography variant="body2" fontWeight={600}>
                                {education.province}
                              </Typography>
                            </Box>
                          </Grid>
                        )}

                        {/* Subjects Section */}
                        {education.subjects &&
                          education.subjects.length > 0 && (
                            <Grid item xs={12}>
                              <Box
                                sx={{
                                  p: 2,
                                  borderRadius: 2,
                                  background: alpha("#4caf50", 0.05),
                                  border: `1px solid ${alpha("#4caf50", 0.2)}`
                                }}
                              >
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                  sx={{
                                    fontWeight: 600,
                                    mb: 1.5,
                                    display: "block"
                                  }}
                                >
                                  Subjects & Scores
                                </Typography>
                                <Grid container spacing={1.5}>
                                  {education.subjects.map((subject, idx) => (
                                    <Grid item xs={12} sm={6} md={6} key={idx}>
                                      <Tooltip
                                        title={
                                          <Box sx={{ p: 0.5 }}>
                                            <Typography
                                              variant="body2"
                                              fontWeight={600}
                                            >
                                              {subject.name}
                                            </Typography>
                                            <Typography variant="caption">
                                              Score: {subject.percentage}%
                                            </Typography>
                                          </Box>
                                        }
                                        arrow
                                        placement="top"
                                      >
                                        <Box
                                          sx={{
                                            p: 1.5,
                                            borderRadius: 1.5,
                                            background: "white",
                                            border: `1px solid ${alpha(
                                              "#ddd",
                                              0.3
                                            )}`,
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            gap: 1,
                                            transition: "all 0.2s",
                                            cursor: "pointer",
                                            "&:hover": {
                                              boxShadow: `0 2px 8px ${alpha(
                                                "#000",
                                                0.1
                                              )}`,
                                              transform: "translateY(-2px)"
                                            }
                                          }}
                                        >
                                          <Typography
                                            variant="body2"
                                            sx={{
                                              fontWeight: 500,
                                              flex: 1,
                                              overflow: "hidden",
                                              textOverflow: "ellipsis",
                                              whiteSpace: "nowrap",
                                              minWidth: 0
                                            }}
                                          >
                                            {subject.name}
                                          </Typography>
                                          <Chip
                                            label={`${subject.percentage}%`}
                                            size="small"
                                            sx={{
                                              background: gradientPrimary,
                                              color: "white",
                                              fontWeight: 600,
                                              minWidth: 55,
                                              flexShrink: 0
                                            }}
                                          />
                                        </Box>
                                      </Tooltip>
                                    </Grid>
                                  ))}
                                </Grid>
                              </Box>
                            </Grid>
                          )}
                      </Grid>
                    </CardContent>
                  </Card>
                </Fade>
              </Grid>
            ))}
          </Grid>

          {/* Pagination */}
          {/* {totalPages > 1 && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={handleChangePage}
                color="primary"
                size="large"
                sx={{
                  "& .MuiPaginationItem-root": {
                    fontWeight: 600
                  }
                }}
              />
            </Box>
          )} */}
        </>
      )}
    </Box>
  );
};

export default BasicEducation;
