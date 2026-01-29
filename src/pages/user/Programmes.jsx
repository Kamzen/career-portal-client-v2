import React, { useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Stack,
  Typography,
  Chip,
  Avatar,
  TextField,
  InputAdornment,
  Button,
  CircularProgress,
  Alert,
  Pagination,
  Card,
  CardContent,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
// import { alpha } from "@mui/material/styles";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
// removed employer display per request
import SearchIcon from "@mui/icons-material/Search";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import DeleteIcon from "@mui/icons-material/Delete";
import { gradientPrimary } from "../../theme";
import { alpha } from "@mui/material/styles";
import { keyframes } from "@mui/system";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import AddEditProgrammeModal from "../../components/modals/AddEditProgrammeModal";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import AlertPopup from "../../components/AlertPopup";

// Animation keyframes
const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
    opacity: 0.5;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
`;

const Programmes = () => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [programmeToDelete, setProgrammeToDelete] = useState(null);
  const limit = 16;
  const queryClient = useQueryClient();

  const {
    data: programmesData,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ["programmes", page, limit, query],
    queryFn: () => ApiQueries.getAllProgrammes(page, limit, query),
    keepPreviousData: true
  });

  const programmes = programmesData?.programmes?.programmes || [];

  const pagination = programmesData?.programmes?.pagination || {
    total: 0,
    page: 1,
    totalPages: 1,
    perPage: limit
  };

  const handlePageChange = (event, value) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearchChange = (event) => {
    setQuery(event.target.value);
    setPage(1); // Reset to first page when searching
  };

  const deleteProgrammeMutation = useMutation({
    mutationFn: (programmeId) => ApiQueries.deleteProgramme(programmeId),
    onSuccess: () => {
      queryClient.invalidateQueries(["programmes", page, limit, query]);
      setDeleteDialogOpen(false);
      setProgrammeToDelete(null);
    }
  });

  const handleDeleteClick = (programme) => {
    setProgrammeToDelete(programme);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (programmeToDelete) {
      deleteProgrammeMutation.mutate(programmeToDelete.id);
    }
  };

  if (isLoading) {
    return (
      <Box
        sx={{
          mt: 6,
          px: { xs: 2, md: 4 },
          display: "flex",
          justifyContent: "center",
          py: 8
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>
          Programmes
        </Typography>
        <Alert severity="error">
          Failed to load programmes:{" "}
          {error?.response?.data?.message || error?.message || "Unknown error"}
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
      <Typography variant="h4" sx={{ fontWeight: 800 }}>
        Programmes
      </Typography>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ mt: 2, width: "100%" }}
        alignItems="center"
      >
        <TextField
          value={query}
          onChange={handleSearchChange}
          placeholder="Search programmes or employer"
          fullWidth
          size="medium"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }}
        />
        <Box sx={{ minWidth: { xs: "100%", sm: "auto" } }}>
          <AddEditProgrammeModal />
        </Box>
      </Stack>

      {/* Empty State */}
      {programmes.length === 0 ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "60vh",
            mt: 4
          }}
        >
          <Card
            sx={{
              maxWidth: 500,
              textAlign: "center",
              background: (theme) =>
                `linear-gradient(135deg, ${alpha(
                  theme.palette.primary.main,
                  0.03
                )} 0%, ${alpha(theme.palette.secondary.main, 0.03)} 100%)`,
              border: (theme) =>
                `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
              boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
              position: "relative",
              overflow: "visible"
            }}
          >
            <CardContent sx={{ p: { xs: 4, sm: 6 } }}>
              {/* Animated Background Circles */}
              <Box
                sx={{
                  position: "absolute",
                  top: -40,
                  right: -40,
                  width: 150,
                  height: 150,
                  borderRadius: "50%",
                  background: (theme) =>
                    alpha(theme.palette.primary.main, 0.05),
                  animation: `${pulse} 3s ease-in-out infinite`,
                  zIndex: 0
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  bottom: -30,
                  left: -30,
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background: (theme) =>
                    alpha(theme.palette.secondary.main, 0.05),
                  animation: `${pulse} 3s ease-in-out infinite 1.5s`,
                  zIndex: 0
                }}
              />

              {/* Main Icon */}
              <Box sx={{ position: "relative", zIndex: 1 }}>
                <Box
                  sx={{
                    width: { xs: 100, sm: 120 },
                    height: { xs: 100, sm: 120 },
                    margin: "0 auto 24px",
                    borderRadius: "50%",
                    background: (theme) =>
                      alpha(theme.palette.primary.main, 0.1),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    animation: `${float} 4s ease-in-out infinite`,
                    border: (theme) =>
                      `3px solid ${alpha(theme.palette.primary.main, 0.2)}`
                  }}
                >
                  {query ? (
                    <SearchOffIcon
                      sx={{
                        fontSize: { xs: 50, sm: 60 },
                        color: "primary.main",
                        opacity: 0.8
                      }}
                    />
                  ) : (
                    <MenuBookRoundedIcon
                      sx={{
                        fontSize: { xs: 50, sm: 60 },
                        color: "primary.main",
                        opacity: 0.8
                      }}
                    />
                  )}
                </Box>

                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 800,
                    mb: 1.5,
                    background: gradientPrimary,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text"
                  }}
                >
                  {query ? "No Results Found" : "No Programmes Yet"}
                </Typography>

                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{
                    mb: 3,
                    lineHeight: 1.7,
                    px: { xs: 1, sm: 3 }
                  }}
                >
                  {query
                    ? `We couldn't find any programmes matching "${query}". Try adjusting your search terms.`
                    : "Get started by adding your first programme to the system. Build your catalogue and manage opportunities."}
                </Typography>

                {!query && (
                  <AddEditProgrammeModal
                    buttonProps={{
                      variant: "contained",
                      size: "large",
                      sx: {
                        backgroundImage: gradientPrimary,
                        color: "#fff",
                        px: 4,
                        py: 1.5,
                        fontSize: "1rem",
                        fontWeight: 600,
                        boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
                        "&:hover": {
                          boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                          transform: "translateY(-2px)",
                          transition: "all 0.3s ease"
                        }
                      }
                    }}
                  />
                )}

                {query && (
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => {
                      setQuery("");
                      setPage(1);
                    }}
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: "1rem",
                      fontWeight: 600,
                      borderWidth: 2,
                      "&:hover": {
                        borderWidth: 2
                      }
                    }}
                  >
                    Clear Search
                  </Button>
                )}
              </Box>
            </CardContent>
          </Card>
        </Box>
      ) : (
        <>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {programmes.map((p, idx) => (
              <Grid key={p.id || idx} item xs={12} sm={6} md={4} lg={3}>
                <Paper
                  sx={{
                    p: 2,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.5,
                    bgcolor: (theme) => theme.palette.background.paper,
                    border: (theme) => `1px solid ${theme.palette.divider}`,
                    boxShadow: 1,
                    transition: "box-shadow .2s, transform .2s",
                    "&:hover": { boxShadow: 6, transform: "translateY(-2px)" }
                  }}
                >
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Avatar
                      sx={{
                        backgroundImage: gradientPrimary,
                        color: "#fff",
                        boxShadow: 2
                      }}
                    >
                      <MenuBookRoundedIcon />
                    </Avatar>
                    <Box sx={{ minWidth: 0, flex: 1 }}>
                      <Typography
                        noWrap
                        sx={(theme) => ({
                          fontWeight: 800,
                          ...(theme.palette.mode === "dark"
                            ? { color: theme.palette.primary.main }
                            : {
                                backgroundImage: gradientPrimary,
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text"
                              })
                        })}
                      >
                        {p.title}
                      </Typography>
                      {p.description && (
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{
                            mt: 0.5,
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                          }}
                        >
                          {p.description}
                        </Typography>
                      )}
                    </Box>
                    <Stack direction="row" spacing={0}>
                      <AddEditProgrammeModal programme={p} />
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDeleteClick(p)}
                        title="Delete programme"
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={1}
                    flexWrap="wrap"
                    sx={{ mt: 1 }}
                  >
                    {p?.duration && (
                      <Chip
                        icon={<AccessTimeRoundedIcon />}
                        label={`Duration: ${p.duration}`}
                        size="small"
                        sx={{
                          "& .MuiChip-icon": { fontSize: 18 },
                          bgcolor: (theme) =>
                            alpha(theme.palette.success.main, 0.08),
                          border: (theme) =>
                            `1px solid ${alpha(
                              theme.palette.success.main,
                              0.2
                            )}`
                        }}
                      />
                    )}
                    {p?.financialYear && (
                      <Chip
                        icon={<CalendarMonthRoundedIcon />}
                        label={`FY: ${p.financialYear}`}
                        size="small"
                        sx={{
                          "& .MuiChip-icon": { fontSize: 18 },
                          bgcolor: (theme) =>
                            alpha(theme.palette.secondary.main, 0.08),
                          border: (theme) =>
                            `1px solid ${alpha(
                              theme.palette.secondary.main,
                              0.2
                            )}`
                        }}
                      />
                    )}
                    {p?.category && (
                      <Chip
                        icon={<CategoryRoundedIcon />}
                        label={`Type: ${p.category}`}
                        size="small"
                        sx={{
                          "& .MuiChip-icon": { fontSize: 18 },
                          bgcolor: (theme) =>
                            alpha(theme.palette.info.main, 0.08),
                          border: (theme) =>
                            `1px solid ${alpha(theme.palette.info.main, 0.2)}`
                        }}
                      />
                    )}
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
              <Pagination
                count={pagination.totalPages}
                page={pagination.page}
                onChange={handlePageChange}
                color="primary"
                size="large"
                showFirstButton
                showLastButton
              />
            </Box>
          )}
        </>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Delete Programme</DialogTitle>
        <DialogContent>
          <Typography sx={{ mt: 2 }}>
            Are you sure you want to delete{" "}
            <strong>{programmeToDelete?.title}</strong>? This action cannot be
            undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setDeleteDialogOpen(false)}
            disabled={deleteProgrammeMutation.isLoading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
            disabled={deleteProgrammeMutation.isLoading}
          >
            {deleteProgrammeMutation.isLoading ? (
              <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
            ) : null}
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Success/Error Alerts */}
      <AlertPopup
        open={deleteProgrammeMutation.isSuccess}
        message="Programme deleted successfully"
        severity="success"
        onClose={() => deleteProgrammeMutation.reset()}
      />
      <AlertPopup
        open={deleteProgrammeMutation.isError}
        message={`Error deleting programme: ${
          deleteProgrammeMutation.error?.message || "Unknown error"
        }`}
        severity="error"
        onClose={() => deleteProgrammeMutation.reset()}
      />
    </Box>
  );
};

export default Programmes;
