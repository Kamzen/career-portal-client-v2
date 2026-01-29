import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Stack,
  Chip,
  Button,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  Avatar,
  Divider,
  Paper,
  CircularProgress,
  Alert,
  Pagination,
  useMediaQuery,
  useTheme
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { keyframes } from "@mui/system";
import SearchIcon from "@mui/icons-material/Search";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import PendingIcon from "@mui/icons-material/Pending";
import { gradientPrimary } from "../../theme";
import AddEditProgrammeWindowModal from "../../components/modals/AddEditProgrammeWindowModal";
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

const statusFilters = [
  { value: "All", label: "All" },
  { value: "published", label: "Published" },
  { value: "approved", label: "Approved" },
  { value: "draft", label: "Draft" },
  { value: "submitted", label: "Pending Approval" },
  { value: "rejected", label: "Rejected" }
];

const ProgrammeWindow = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const theme = useTheme();
  const isMd = useMediaQuery(theme.breakpoints.between("md", "xl"));
  const isXl = useMediaQuery(theme.breakpoints.up("xl"));
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTab, setSelectedTab] = useState(0);
  const [page, setPage] = useState(1);

  // Dynamic limit based on screen size
  const limit = isMd ? 6 : isXl ? 8 : 4;

  // Get status filter from selected tab
  const statusFilter =
    selectedTab === 0 ? "" : statusFilters[selectedTab].value;

  // Fetch user info to determine role
  const { data: userInfo } = useQuery({
    queryKey: ["userInfo"],
    queryFn: ApiQueries.userInfo
  });

  // Fetch programme windows based on user role
  const {
    data: programmeWindowsData,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: [
      "programmeWindows",
      userInfo?.id,
      userInfo?.userType,
      page,
      limit,
      searchQuery,
      statusFilter
    ],
    queryFn: () => {
      if (userInfo?.userType === "admin") {
        return ApiQueries.getAllProgrammeWindows(
          page,
          limit,
          searchQuery,
          statusFilter
        );
      } else {
        return ApiQueries.getProgrammeWindowsByEmployer(
          userInfo.id,
          page,
          limit,
          searchQuery,
          statusFilter
        );
      }
    },
    enabled: !!userInfo,
    keepPreviousData: true
  });

  // Approve window mutation (admin only)
  const approveWindowMutation = useMutation({
    mutationFn: (windowId) => ApiQueries.approveProgrammeWindow(windowId),
    onSuccess: () => {
      queryClient.invalidateQueries(["programmeWindows"]);
    }
  });

  const programmeWindows = useMemo(() => {
    const windows = programmeWindowsData?.programmeWindows?.programmeWindows;
    return Array.isArray(windows) ? windows : [];
  }, [programmeWindowsData]);

  const pagination = programmeWindowsData?.programmeWindows?.pagination || {
    total: 0,
    page: 1,
    totalPages: 1,
    perPage: limit
  };

  const statistics = useMemo(
    () =>
      programmeWindowsData?.programmeWindows?.statistics || {
        totalWindows: 0,
        totalPublished: 0,
        totalApproved: 0,
        totalDraft: 0,
        totalSubmitted: 0,
        totalRejected: 0
      },
    [programmeWindowsData]
  );

  // Server-side filtering is now handled, so filteredWindows is just programmeWindows
  const filteredWindows = programmeWindows;

  const handlePageChange = (event, value) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
    setPage(1); // Reset to first page when changing tabs
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
    setPage(1); // Reset to first page when searching
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "success";
      case "published":
        return "success";
      case "draft":
        return "warning";
      case "rejected":
        return "error";
      default:
        return "default";
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "approved":
        return "Approved";
      case "published":
        return "Published";
      case "draft":
        return "Draft";
      case "rejected":
        return "Rejected";
      default:
        return status || "Pending";
    }
  };

  const stats = useMemo(
    () => [
      {
        label: "Total Windows",
        value: statistics.totalWindows,
        icon: EventAvailableIcon,
        color: "#1976d2"
      },
      {
        label: "Published",
        value: statistics.totalPublished,
        icon: CheckCircleOutlineIcon,
        color: "#2e7d32"
      },
      {
        label: "Approved",
        value: statistics.totalApproved,
        icon: CheckCircleOutlineIcon,
        color: "#388e3c"
      },
      {
        label: "Draft",
        value: statistics.totalDraft,
        icon: WorkOutlineIcon,
        color: "#ed6c02"
      },
      {
        label: "Submitted",
        value: statistics.totalSubmitted,
        icon: PendingIcon,
        color: "#f57c00"
      },
      {
        label: "Rejected",
        value: statistics.totalRejected,
        icon: PeopleOutlineIcon,
        color: "#d32f2f"
      }
    ],
    [statistics]
  );

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 6 }}>
        <Container maxWidth="xl" sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>
            Programme Windows
          </Typography>
          <Alert severity="error">
            Failed to load programme windows:{" "}
            {error?.response?.data?.message ||
              error?.message ||
              "Unknown error"}
          </Alert>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 6 }}>
      <Container maxWidth="xl" sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
          Programme Windows
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ mt: 2, width: "100%" }}
          alignItems="center"
          justifyContent='center'
        >
          <TextField
            fullWidth
            placeholder="Search programme windows by title, type, or description..."
            value={searchQuery}
            onChange={handleSearchChange}
            size="medium"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              )
            }}
            sx={{ flexGrow: 1 }}
          />
          <Box sx={{ minWidth: { xs: "100%", sm: "auto" } }}>
            <AddEditProgrammeWindowModal />
          </Box>
        </Stack>

        {/* Stats Section */}
        <Grid container spacing={3} sx={{ mb: 4, mt: 3 }}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={4} lg={2} key={index}>
              <Card
                sx={{
                  height: "100%",
                  background: (theme) =>
                    `linear-gradient(135deg, ${alpha(
                      stat.color,
                      0.05
                    )} 0%, ${alpha(stat.color, 0.02)} 100%)`,
                  border: (theme) => `1px solid ${alpha(stat.color, 0.2)}`,
                  transition: "all 0.3s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: 6
                  }
                }}
              >
                <CardContent>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Avatar
                      sx={{
                        width: 56,
                        height: 56,
                        bgcolor: alpha(stat.color, 0.1),
                        color: stat.color
                      }}
                    >
                      <stat.icon fontSize="large" />
                    </Avatar>
                    <Box>
                      <Typography variant="h4" sx={{ fontWeight: 800 }}>
                        {stat.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {stat.label}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Tabs */}
        <Paper elevation={1} sx={{ mb: 3, borderRadius: 2 }}>
          <Tabs
            value={selectedTab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              "& .MuiTab-root": {
                textTransform: "none",
                fontWeight: 600,
                fontSize: "1rem"
              }
            }}
          >
            {statusFilters.map((filter, index) => (
              <Tab key={index} label={filter.label} />
            ))}
          </Tabs>
        </Paper>

        {/* Programme Windows Grid */}
        {filteredWindows.length === 0 ? (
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
                      `linear-gradient(135deg, ${alpha(
                        theme.palette.primary.main,
                        0.1
                      )}, ${alpha(theme.palette.secondary.main, 0.1)})`,
                    filter: "blur(40px)",
                    animation: `${pulse} 4s ease-in-out infinite`
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    bottom: -40,
                    left: -40,
                    width: 150,
                    height: 150,
                    borderRadius: "50%",
                    background: (theme) =>
                      `linear-gradient(135deg, ${alpha(
                        theme.palette.secondary.main,
                        0.1
                      )}, ${alpha(theme.palette.primary.main, 0.1)})`,
                    filter: "blur(40px)",
                    animation: `${pulse} 4s ease-in-out infinite 2s`
                  }}
                />

                {/* Icon */}
                <Box sx={{ position: "relative", mb: 3 }}>
                  <EventAvailableIcon
                    sx={{
                      fontSize: 80,
                      color: "primary.main",
                      opacity: 0.8,
                      animation: `${float} 3s ease-in-out infinite`
                    }}
                  />
                </Box>

                {/* Text Content */}
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    mb: 2,
                    background: gradientPrimary,
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent"
                  }}
                >
                  {searchQuery
                    ? "No Results Found"
                    : "No Programme Windows Yet"}
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mb: 4, lineHeight: 1.7 }}
                >
                  {searchQuery ? (
                    <>
                      We couldn't find any programme windows matching{" "}
                      <strong>"{searchQuery}"</strong>. Try adjusting your
                      search criteria or clear the search to see all available
                      windows.
                    </>
                  ) : (
                    <>
                      Create your first programme window to start managing
                      applications and opportunities. Click the button above to
                      get started!
                    </>
                  )}
                </Typography>

                {searchQuery && (
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => {
                      setSearchQuery("");
                      setPage(1);
                    }}
                    sx={{
                      borderWidth: 2,
                      "&:hover": {
                        borderWidth: 2
                      }
                    }}
                  >
                    Clear Search
                  </Button>
                )}
              </CardContent>
            </Card>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {filteredWindows.map((window) => {
              console.log("Rendering window:", window);
              return (
                <Grid item xs={12} md={6} lg={4} xl={3} key={window.id}>
                  <Card
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      transition: "all 0.3s",
                      border: (theme) => `1px solid ${theme.palette.divider}`,
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: 8
                      }
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1 }}>
                      {/* Header */}
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="flex-start"
                        sx={{ mb: 2 }}
                      >
                        <Chip
                          label={window.programme?.title || "Programme"}
                          size="small"
                          color="primary"
                          variant="outlined"
                          sx={{
                            height: "auto",
                            "& .MuiChip-label": {
                              whiteSpace: "normal",
                              wordBreak: "break-word"
                            }
                          }}
                        />
                        <Chip
                          label={getStatusLabel(
                            window?.approvalHistory?.length
                              ? window.approvalHistory[
                                  window.approvalHistory.length - 1
                                ].approvalStatus
                              : "draft"
                          )}
                          size="small"
                          color={getStatusColor(
                            window?.approvalHistory?.length
                              ? window.approvalHistory[
                                  window.approvalHistory.length - 1
                                ].approvalStatus
                              : "draft"
                          )}
                          sx={{
                            height: "auto",
                            "& .MuiChip-label": {
                              whiteSpace: "normal",
                              wordBreak: "break-word"
                            }
                          }}
                        />
                      </Stack>

                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                        {window.programmeWindowName}
                      </Typography>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mb: 2,
                          minHeight: 40,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden"
                        }}
                        dangerouslySetInnerHTML={{ __html: window.description }}
                      />

                      <Divider sx={{ my: 2 }} />

                      {/* Stats */}
                      <Stack spacing={1.5} sx={{ mb: 2 }}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <CalendarTodayOutlinedIcon
                            fontSize="small"
                            color="action"
                          />
                          <Typography variant="caption" color="text.secondary">
                            {new Date(window.openDate).toLocaleDateString()} -{" "}
                            {new Date(window.closeDate).toLocaleDateString()}
                          </Typography>
                        </Stack>
                      </Stack>
                    </CardContent>

                    <Box sx={{ p: 2, pt: 0 }}>
                      <Stack spacing={1}>
                        <Button
                          fullWidth
                          variant="outlined"
                          onClick={() =>
                            navigate(`/programme-window/${window.id}`)
                          }
                          sx={{
                            borderWidth: 2,
                            "&:hover": {
                              borderWidth: 2
                            }
                          }}
                        >
                          View Details
                        </Button>
                        {userInfo?.userType === "admin" &&
                          window.approvalStatus === "submitted" && (
                            <Button
                              fullWidth
                              variant="contained"
                              startIcon={
                                approveWindowMutation.isLoading ? (
                                  <CircularProgress size={20} />
                                ) : (
                                  <CheckCircleOutlineIcon />
                                )
                              }
                              disabled={approveWindowMutation.isLoading}
                              onClick={(e) => {
                                e.stopPropagation();
                                approveWindowMutation.mutate(window.id);
                              }}
                              sx={{
                                backgroundImage: gradientPrimary,
                                color: "#fff",
                                "&:hover": {
                                  filter: "brightness(0.95)"
                                }
                              }}
                            >
                              {approveWindowMutation.isLoading
                                ? "Approving..."
                                : "Approve Window"}
                            </Button>
                          )}
                        <Button
                          fullWidth
                          variant="contained"
                          onClick={() =>
                            navigate(
                              `/programme-window/${window.id}/applications`
                            )
                          }
                          sx={{
                            backgroundImage: gradientPrimary,
                            color: "#fff",
                            "&:hover": {
                              filter: "brightness(0.95)"
                            }
                          }}
                        >
                          View Applications
                        </Button>
                      </Stack>
                    </Box>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        )}

        {/* Pagination */}
        {filteredWindows.length > 0 && pagination.totalPages > 1 && (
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
      </Container>

      {/* Alert Popups */}
      <AlertPopup
        open={approveWindowMutation.isSuccess}
        message="Programme window approved successfully"
        severity="success"
      />
      <AlertPopup
        open={approveWindowMutation.isError}
        message={
          approveWindowMutation.error?.response?.data?.message ||
          "Failed to approve programme window. Please try again."
        }
        severity="error"
      />
    </Box>
  );
};

export default ProgrammeWindow;
