import {
  Alert,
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
  Tooltip
} from "@mui/material";
import React from "react";
import CertificateAndTrainingModal from "./modals/CertificateAndTrainingModal";
import { useQuery } from "@tanstack/react-query";
import ApiQueries from "../apiQuries";
import { DeleteCertificateModal } from "./modals/DeleteCertificateModal";
import {
  Download as DownloadIcon,
  School as CertificateIcon,
  Add as AddIcon,
  CalendarToday as CalendarIcon
} from "@mui/icons-material";
import { alpha, keyframes } from "@mui/material/styles";
import { gradientPrimary } from "../theme";

// Animation keyframes
const slideIn = keyframes`
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const CertificateAndTraining = () => {
  const [page, setPage] = React.useState(1);
  const itemsPerPage = 6;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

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
          Loading your certificates...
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

  const certificatesData = data?.certificates || [];
  const totalPages = Math.ceil(certificatesData.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const paginatedData = certificatesData.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleDownload = (filename) => {
    window.open(
      `${process.env.REACT_APP_API_URL}/student/downloadCertificate?filename=${filename}`,
      "_blank"
    );
  };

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
            Certificates & Training
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Showcase your professional certifications and training programs
          </Typography>
        </Box>
        <CertificateAndTrainingModal userId={data?.id} />
      </Stack>

      {/* Certificates Cards Grid */}
      {certificatesData.length === 0 ? (
        <Card
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: 3,
            border: `2px dashed ${alpha("#4caf50", 0.3)}`,
            background: alpha("#4caf50", 0.02)
          }}
        >
          <Avatar
            sx={{
              width: 80,
              height: 80,
              mx: "auto",
              mb: 2,
              background: alpha("#4caf50", 0.1),
              color: "#4caf50"
            }}
          >
            <CertificateIcon sx={{ fontSize: 40 }} />
          </Avatar>
          <Typography variant="h6" fontWeight={600} sx={{ mb: 1 }}>
            No Certificates Added
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Add your professional certificates and training qualifications
          </Typography>
          <CertificateAndTrainingModal userId={data?.id}>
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
              Add Certificate
            </Button>
          </CertificateAndTrainingModal>
        </Card>
      ) : (
        <>
          <Grid container spacing={3}>
            {paginatedData.map((certificate, index) => (
              <Grid item xs={12} md={12} xl={6} key={certificate.id}>
                <Fade in timeout={500 + index * 100}>
                  <Card
                    sx={{
                      height: "100%",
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
                        p: 3,
                        flex: 1,
                        display: "flex",
                        flexDirection: "column"
                      }}
                    >
                      {/* Header */}
                      <Stack
                        direction="row"
                        alignItems="flex-start"
                        spacing={2}
                        sx={{ mb: 2 }}
                      >
                        <Avatar
                          sx={{
                            width: 50,
                            height: 50,
                            flexShrink: 0,
                            background: alpha("#4caf50", 0.1),
                            color: "#4caf50"
                          }}
                        >
                          <CertificateIcon />
                        </Avatar>
                        <Box sx={{ flex: 1, minWidth: 0, overflow: "hidden" }}>
                          <Tooltip
                            title={certificate.course || "Certificate"}
                            arrow
                          >
                            <Typography
                              variant="h6"
                              fontWeight={700}
                              sx={{
                                mb: 0.5,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap"
                              }}
                            >
                              {certificate.course || "Certificate"}
                            </Typography>
                          </Tooltip>
                          <Chip
                            icon={<CalendarIcon />}
                            label={certificate.year || "Year not specified"}
                            size="small"
                            variant="outlined"
                            color="primary"
                            sx={{ mt: 0.5 }}
                          />
                        </Box>
                        <CertificateAndTrainingModal
                          certificate={certificate}
                          userId={data?.userId}
                        />
                      </Stack>

                      <Divider sx={{ my: 2 }} />

                      {/* File Information */}
                      <Box
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          background: alpha("#f5f5f5", 0.5),
                          border: `1px solid ${alpha("#ddd", 0.3)}`,
                          mb: 2,
                          flex: 1
                        }}
                      >
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ fontWeight: 600 }}
                        >
                          Certificate File
                        </Typography>
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={1}
                          sx={{ mt: 0.5 }}
                        >
                          <DownloadIcon
                            sx={{
                              fontSize: 16,
                              color: "text.secondary",
                              flexShrink: 0
                            }}
                          />
                          <Tooltip
                            title={
                              certificate.originalFileName || "Certificate file"
                            }
                            arrow
                          >
                            <Typography
                              variant="body2"
                              fontWeight={600}
                              sx={{
                                flex: 1,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap"
                              }}
                            >
                              {certificate.originalFileName ||
                                "Certificate file"}
                            </Typography>
                          </Tooltip>
                        </Stack>
                      </Box>

                      {/* Action Buttons */}
                      <Box sx={{ mt: "auto" }}>
                        <Stack spacing={1.5}>
                          <Button
                            fullWidth
                            variant="outlined"
                            startIcon={<DownloadIcon />}
                            onClick={() =>
                              handleDownload(certificate.certificateFileName)
                            }
                            sx={{
                              borderRadius: 2,
                              py: 1.5,
                              borderColor: "#4caf50",
                              color: "#4caf50",
                              "&:hover": {
                                borderColor: "#4caf50",
                                background: alpha("#4caf50", 0.1)
                              }
                            }}
                          >
                            Download Certificate
                          </Button>

                          <DeleteCertificateModal id={certificate.id}>
                            <Button
                              fullWidth
                              variant="outlined"
                              startIcon={<DownloadIcon />}
                              sx={{
                                borderRadius: 2,
                                py: 1.5,
                                borderColor: "#f44336",
                                color: "#f44336",
                                "&:hover": {
                                  borderColor: "#f44336",
                                  background: alpha("#f44336", 0.1)
                                }
                              }}
                            >
                              Delete Certificate
                            </Button>
                          </DeleteCertificateModal>
                        </Stack>

                        {/* Progress Indicator */}
                        <Box sx={{ mt: 2 }}>
                          <LinearProgress
                            variant="determinate"
                            value={100}
                            sx={{
                              height: 6,
                              borderRadius: 3,
                              background: alpha("#ddd", 0.3),
                              "& .MuiLinearProgress-bar": {
                                background: "#4caf50",
                                borderRadius: 3
                              }
                            }}
                          />
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ mt: 0.5, display: "block" }}
                          >
                            Certificate Uploaded
                          </Typography>
                        </Box>
                      </Box>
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

export default CertificateAndTraining;
