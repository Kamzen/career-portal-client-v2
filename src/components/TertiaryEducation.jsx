import {
  LinearProgress,
  Stack,
  Typography,
  Card,
  CardContent,
  Box,
  Grid,
  Chip,
  Button,
  Fade,
  Pagination,
  Avatar,
  Divider,
  IconButton,
  Tooltip
} from "@mui/material";
import {
  School as SchoolIcon,
  Add as AddIcon,
  AutoStories as StudyIcon,
  Timeline as TimelineIcon,
  Edit as EditIcon,
  Delete as DeleteIcon
} from "@mui/icons-material";
import React from "react";
import TertiaryEducationModal from "./modals/TertiaryEducationModal";
import { useQuery } from "@tanstack/react-query";
import ApiQueries from "../apiQuries";
import { DeleteTertiaryEducationModal } from "./modals/DeleteTertiaryEducationModal";
import { alpha, keyframes } from "@mui/material/styles";
import { gradientPrimary } from "../theme";

// Animation keyframes
const slideIn = keyframes`
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const TertiaryEducation = () => {
  const [page, setPage] = React.useState(1);
  const itemsPerPage = 6;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const { data, isLoading } = useQuery({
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
          Loading your qualifications...
        </Typography>
      </Box>
    );
  }

  const tertiaryData = data?.tertiaryEducation || [];
  const totalPages = Math.ceil(tertiaryData.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const paginatedData = tertiaryData.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "#4caf50";
      case "in progress":
        return "#ff9800";
      case "dropped":
        return "#f44336";
      default:
        return "#2196f3";
    }
  };

  const getLevelColor = (level) => {
    switch (level?.toLowerCase()) {
      case "bachelor":
        return "#9c27b0";
      case "master":
        return "#3f51b5";
      case "phd":
        return "#e91e63";
      case "diploma":
        return "#00bcd4";
      case "certificate":
        return "#ff5722";
      default:
        return "#607d8b";
    }
  };

  return (
    <Box p={{ xs: 2 }}>
      {/* Header Section */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 3 }}
        
      >
        <Box>
          <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
            Tertiary Education
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage your higher education qualifications
          </Typography>
        </Box>
        <TertiaryEducationModal userId={data?.id} />
      </Stack>

      {/* Education Cards Grid */}
      {tertiaryData.length === 0 ? (
        <Card
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: 3,
            border: `2px dashed ${alpha("#9c27b0", 0.3)}`,
            background: alpha("#9c27b0", 0.02)
          }}
        >
          <Avatar
            sx={{
              width: 80,
              height: 80,
              mx: "auto",
              mb: 2,
              background: alpha("#9c27b0", 0.1),
              color: "#9c27b0"
            }}
          >
            <SchoolIcon sx={{ fontSize: 40 }} />
          </Avatar>
          <Typography variant="h6" fontWeight={600} sx={{ mb: 1 }}>
            No Tertiary Qualifications
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Add your higher education qualifications to showcase your expertise
          </Typography>
          <TertiaryEducationModal userId={data?.id}>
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
              Add Qualification
            </Button>
          </TertiaryEducationModal>
        </Card>
      ) : (
        <>
          <Grid container spacing={2}>
            {paginatedData.map((education, index) => (
              <Grid item xs={12} md={12} xl={6} key={education.id}>
                <Fade in timeout={500 + index * 100}>
                  <Card
                    sx={{
                      height: { xs: "auto", md: 380 }, // Fixed height for consistency
                      borderRadius: 3,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: `0 12px 40px ${alpha("#000", 0.15)}`
                      },
                      animation: `${slideIn} 0.6s ease-out ${
                        index * 0.1
                      }s both`,
                      position: "relative",
                      display: "flex",
                      flexDirection: "column"
                    }}
                  >
                    <CardContent
                      sx={{
                        p: 2,
                        flex: 1,
                        display: "flex",
                        flexDirection: "column"
                      }}
                    >
                      {/* Header */}
                      <>
                        <Stack
                          direction="row"
                          spacing={0.5}
                          justifyContent="space-between"
                          alignItems="center"
                        >
                          <Avatar
                            sx={{
                              width: 50,
                              height: 50,
                              background: alpha(
                                getLevelColor(education.educationLevel),
                                0.1
                              ),
                              color: getLevelColor(education.educationLevel)
                            }}
                          >
                            <StudyIcon />
                          </Avatar>
                          <Stack direction="row" spacing={1}>
                            <TertiaryEducationModal
                              tertiaryEducation={education}
                            >
                              <IconButton
                                size="small"
                                sx={{
                                  color: "#1976d2",
                                  background: alpha("#1976d2", 0.1),
                                  "&:hover": {
                                    background: alpha("#1976d2", 0.2)
                                  }
                                }}
                              >
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </TertiaryEducationModal>
                            <DeleteTertiaryEducationModal id={education.id}>
                              <IconButton
                                size="small"
                                sx={{
                                  color: "#f44336",
                                  background: alpha("#f44336", 0.1),
                                  "&:hover": {
                                    background: alpha("#f44336", 0.2)
                                  }
                                }}
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </DeleteTertiaryEducationModal>
                          </Stack>
                        </Stack>
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={2}
                          sx={{ mb: 2 }}
                        >
                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mb: 0.5
                              }}
                            >
                              <Tooltip
                                title={
                                  education.educationLevel || "Qualification"
                                }
                                arrow
                              >
                                <Typography
                                  variant="h6"
                                  fontWeight={700}
                                  sx={{
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap",
                                    // maxWidth: "calc(100% - 80px)", // Reserve space for buttons
                                    pr: 1 // Add padding to prevent touching buttons
                                  }}
                                >
                                  {education.educationLevel || "Qualification"}
                                </Typography>
                              </Tooltip>
                            </Box>
                            <Tooltip
                              title={education.fieldOfStudy || "Field of Study"}
                              arrow
                            >
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{
                                  fontWeight: 500,
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                  width: "100%"
                                }}
                              >
                                {education.fieldOfStudy || "Field of Study"}
                              </Typography>
                            </Tooltip>
                          </Box>
                        </Stack>
                      </>

                      <Divider sx={{ my: 2 }} />

                      {/* Institution */}
                      <Box
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          background: alpha("#f5f5f5", 0.5),
                          border: `1px solid ${alpha("#ddd", 0.3)}`,
                          mb: 2
                        }}
                      >
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ fontWeight: 600 }}
                        >
                          Institution
                        </Typography>
                        <Tooltip
                          title={education.institution || "Not specified"}
                          arrow
                        >
                          <Typography
                            variant="body1"
                            fontWeight={600}
                            sx={{
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap"
                            }}
                          >
                            {education.institution || "Not specified"}
                          </Typography>
                        </Tooltip>
                      </Box>

                      {/* Status and Timeline */}
                      <Grid container spacing={2} sx={{ mb: 2 }}>
                        <Grid item xs={12}>
                          <Tooltip
                            title={education.status || "Status not specified"}
                            arrow
                          >
                            <Chip
                              icon={<TimelineIcon />}
                              label={education.status || "Status not specified"}
                              sx={{
                                background: alpha(
                                  getStatusColor(education.status),
                                  0.1
                                ),
                                color: getStatusColor(education.status),
                                border: `1px solid ${alpha(
                                  getStatusColor(education.status),
                                  0.3
                                )}`,
                                fontWeight: 600,
                                mb: 1,
                                maxWidth: "100%",
                                "& .MuiChip-label": {
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap"
                                }
                              }}
                            />
                          </Tooltip>
                        </Grid>
                      </Grid>

                      {/* Timeline */}
                      <Grid container spacing={2}>
                        <Grid item xs={6}>
                          <Box
                            sx={{
                              p: 1.5,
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
                              Started
                            </Typography>
                            <Typography variant="body2" fontWeight={600}>
                              {education.startYear || "N/A"}
                            </Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={6}>
                          <Box
                            sx={{
                              p: 1.5,
                              borderRadius: 2,
                              background: alpha("#4caf50", 0.05),
                              border: `1px solid ${alpha("#4caf50", 0.2)}`
                            }}
                          >
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{ fontWeight: 600 }}
                            >
                              Completed
                            </Typography>
                            <Typography variant="body2" fontWeight={600}>
                              {education.endYear || "In Progress"}
                            </Typography>
                          </Box>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Fade>
              </Grid>
            ))}
          </Grid>

          {/* Pagination */}
          {totalPages > 1 && (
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
          )}
        </>
      )}
    </Box>
  );
};

export default TertiaryEducation;
