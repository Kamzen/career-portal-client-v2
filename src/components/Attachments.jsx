import {
  Alert,
  IconButton,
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
  Divider
} from "@mui/material";
import React from "react";
import AddEditAttachmentModal from "./modals/AddEditAttachmentModal";
import { useQuery } from "@tanstack/react-query";
import ApiQueries from "../apiQuries";
import {
  Visibility as VisibilityIcon,
  Description as DocumentIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
  InsertDriveFile as FileIcon,
  GetApp as GetAppIcon
} from "@mui/icons-material";
import { DeleteAttachmentModal } from "./modals/DeleteAttachmentModal";
import { alpha, keyframes } from "@mui/material/styles";
import { gradientPrimary } from "../theme";

// Animation keyframes
const slideIn = keyframes`
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const Attachments = () => {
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
          Loading your documents...
        </Typography>
      </Box>
    );
  }

  const attachmentsData = data?.attachments || [];
  const totalPages = Math.ceil(attachmentsData.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const paginatedData = attachmentsData.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleViewDocument = (filename) => {
    window.open(
      `${process.env.REACT_APP_API_URL}/student/downloadDocument?filename=${filename}`,
      "_blank"
    );
  };

  const getDocumentTypeColor = (docType) => {
    switch (docType?.toLowerCase()) {
      case "matric":
        return "#f44336";
      case "id copy":
        return "#2196f3";
      case "qualification":
        return "#4caf50";
      case "cv":
        return "#ff9800";
      default:
        return "#9c27b0";
    }
  };

  const getFileExtension = (filename) => {
    return filename?.split(".").pop()?.toUpperCase() || "FILE";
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
            Documents & Attachments
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage your important documents and supporting files
          </Typography>
        </Box>
        <AddEditAttachmentModal userId={data?.id} />
      </Stack>

      {/* Required Documents Alert */}
      {attachmentsData.length === 0 && (
        <Alert severity="warning" sx={{ mb: 3, borderRadius: 2 }}>
          Please note that matric, ID copy, CV, and qualification attachments
          are required
        </Alert>
      )}

      {/* Documents Cards Grid */}
      {attachmentsData.length === 0 ? (
        <Card
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: 3,
            border: `2px dashed ${alpha("#f44336", 0.3)}`,
            background: alpha("#f44336", 0.02)
          }}
        >
          <Avatar
            sx={{
              width: 80,
              height: 80,
              mx: "auto",
              mb: 2,
              background: alpha("#f44336", 0.1),
              color: "#f44336"
            }}
          >
            <DocumentIcon sx={{ fontSize: 40 }} />
          </Avatar>
          <Typography variant="h6" fontWeight={600} sx={{ mb: 1 }}>
            No Documents Uploaded
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Upload your required documents to complete your profile
          </Typography>
          <AddEditAttachmentModal userId={data?.id}>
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
              Upload Document
            </Button>
          </AddEditAttachmentModal>
        </Card>
      ) : (
        <>
          <Grid container spacing={3}>
            {paginatedData.map((document, index) => (
              <Grid item xs={12} md={12} xl={6} key={document.id}>
                <Fade in timeout={500 + index * 100}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: `0 12px 40px ${alpha("#000", 0.15)}`
                      },
                      animation: `${slideIn} 0.6s ease-out ${
                        index * 0.1
                      }s both`,
                      position: "relative"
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
                            background: alpha(
                              getDocumentTypeColor(document.documentName),
                              0.1
                            ),
                            color: getDocumentTypeColor(document.documentName)
                          }}
                        >
                          <FileIcon />
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Typography
                            variant="h6"
                            fontWeight={700}
                            sx={{ mb: 0.5 }}
                          >
                            {document.documentName || "Document"}
                          </Typography>
                          <Chip
                            label={getFileExtension(document.originalFileName)}
                            size="small"
                            sx={{
                              background: alpha(
                                getDocumentTypeColor(document.documentName),
                                0.1
                              ),
                              color: getDocumentTypeColor(
                                document.documentName
                              ),
                              border: `1px solid ${alpha(
                                getDocumentTypeColor(document.documentName),
                                0.3
                              )}`,
                              fontWeight: 600
                            }}
                          />
                        </Box>
                        <DeleteAttachmentModal id={document.id}>
                          <IconButton size="small" sx={{ color: "#f44336" }}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </DeleteAttachmentModal>
                      </Stack>

                      <Divider sx={{ my: 2 }} />

                      {/* File Information */}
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
                          File Name
                        </Typography>
                        <Typography
                          variant="body2"
                          fontWeight={600}
                          sx={{ wordBreak: "break-word" }}
                        >
                          {document.originalFileName || "Unnamed file"}
                        </Typography>
                      </Box>

                      {/* Action Buttons */}
                      <Stack spacing={2}>
                        <Button
                          fullWidth
                          variant="outlined"
                          startIcon={<VisibilityIcon />}
                          onClick={() =>
                            handleViewDocument(document.blobFileName)
                          }
                          sx={{
                            borderRadius: 2,
                            py: 1.5,
                            borderColor: getDocumentTypeColor(
                              document.documentName
                            ),
                            color: getDocumentTypeColor(document.documentName),
                            "&:hover": {
                              borderColor: getDocumentTypeColor(
                                document.documentName
                              ),
                              background: alpha(
                                getDocumentTypeColor(document.documentName),
                                0.1
                              )
                            }
                          }}
                        >
                          View Document
                        </Button>
                        <Button
                          fullWidth
                          variant="contained"
                          startIcon={<GetAppIcon />}
                          onClick={() =>
                            handleViewDocument(document.blobFileName)
                          }
                          sx={{
                            borderRadius: 2,
                            py: 1.5,
                            background: getDocumentTypeColor(
                              document.documentName
                            ),
                            "&:hover": {
                              background: getDocumentTypeColor(
                                document.documentName
                              ),
                              filter: "brightness(0.9)"
                            }
                          }}
                        >
                          Download
                        </Button>
                      </Stack>

                      {/* Status Indicator */}
                      <Box sx={{ mt: 2 }}>
                        <LinearProgress
                          variant="determinate"
                          value={100}
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            background: alpha("#ddd", 0.3),
                            "& .MuiLinearProgress-bar": {
                              background: getDocumentTypeColor(
                                document.documentName
                              ),
                              borderRadius: 3
                            }
                          }}
                        />
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ mt: 0.5, display: "block" }}
                        >
                          Document Uploaded
                        </Typography>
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

export default Attachments;
