import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Stack,
  Typography,
  Chip,
  Avatar,
  TextField,
  Button,
  InputAdornment,
  CircularProgress,
  Alert,
  Card,
  CardContent
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import SearchIcon from "@mui/icons-material/Search";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import { useQuery } from "@tanstack/react-query";
import { keyframes } from "@mui/material/styles";
import { gradientPrimary } from "../../theme";
import AddEditEmployerModal from "../../components/modals/AddEditEmployerModal";
import ApiQueries from "../../apiQuries";

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 0.4; }
  50% { opacity: 0.8; }
`;

const Employers = () => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["employers", page, query],
    queryFn: () => ApiQueries.getAllEmployers(page, query),
    keepPreviousData: true
  });

  const totalPages = data?.data?.pagination?.totalPages || 1;
  const currentPage = data?.data?.pagination?.currentPage || 1;

  const employers = data?.data?.employers || [];

  useEffect(() => {
    // Reset to first page when search query changes
    if (query && page !== 1) {
      setPage(1);
    }
  }, [query, page]);

  if (error) {
    return (
      <Box sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
        <Alert severity="error">
          Failed to load employers. {error?.message || "Please try again."}
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
      <Typography variant="h4" sx={{ fontWeight: 800 }}>
        Employers
      </Typography>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ mt: 2, mb: 2, width: "100%" }}
        alignItems="center"
      >
        <TextField
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search employers by name, location or industry"
          fullWidth
          size="medium"
          variant="outlined"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }}
        />
        <AddEditEmployerModal onSuccess={refetch} />
      </Stack>

      {isLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : employers.length === 0 ? (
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
                    <BusinessCenterOutlinedIcon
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
                  {query ? "No Results Found" : "No Employers Yet"}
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
                    ? `We couldn't find any employers matching "${query}". Try adjusting your search terms.`
                    : "Get started by adding your first employer to the system. Build your network and manage opportunities."}
                </Typography>

                {!query && (
                  <AddEditEmployerModal
                    onSuccess={refetch}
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
                    onClick={() => setQuery("")}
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
            {employers.map((emp) => (
              <Grid key={emp.id} item xs={12} sm={6} md={4} lg={3}>
                <Paper
                  onClick={() => navigate(`/user/employers/${emp.id}`)}
                  sx={{
                    p: 2,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.5,
                    bgcolor: (theme) => theme.palette.background.paper,
                    border: (theme) => `1px solid ${theme.palette.divider}`,
                    boxShadow: 1,
                    cursor: "pointer",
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
                      <BusinessOutlinedIcon />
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
                        {emp.employerInformation?.companyName || "N/A"}
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <LocationOnOutlinedIcon
                          fontSize="small"
                          color="disabled"
                        />
                        <Typography
                          variant="caption"
                          noWrap
                          color="text.secondary"
                        >
                          {emp.firstName} {emp.lastName}
                        </Typography>
                      </Stack>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={1} flexWrap="wrap">
                    {/* Status Chip */}
                    <Chip
                      label={
                        emp.approvals?.[0]?.approvalStatus === "approved"
                          ? "Approved"
                          : emp.approvals?.[0]?.approvalStatus === "rejected"
                          ? "Rejected"
                          : "Pending"
                      }
                      size="small"
                      color={
                        emp.approvals?.[0]?.approvalStatus === "approved"
                          ? "success"
                          : emp.approvals?.[0]?.approvalStatus === "rejected"
                          ? "error"
                          : "warning"
                      }
                      sx={{ fontWeight: 600 }}
                    />
                    {emp.employerInformation?.industry && (
                      <Chip
                        label={emp.employerInformation.industry}
                        size="small"
                        variant="outlined"
                      />
                    )}
                    {emp.employerInformation?.companySize && (
                      <Chip
                        label={emp.employerInformation.companySize}
                        size="small"
                      />
                    )}
                    {emp.employerInformation?.contactNumber && (
                      <Chip
                        label={emp.employerInformation.contactNumber}
                        size="small"
                      />
                    )}
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>

          {!query && totalPages > 1 && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 2,
                mt: 3
              }}
            >
              <Button
                variant="outlined"
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </Button>
              <Typography variant="body2" color="text.secondary">
                Page {currentPage} of {totalPages}
              </Typography>
              <Button
                variant="contained"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                sx={{
                  backgroundImage: gradientPrimary,
                  color: "#fff",
                  "&:hover": { filter: "brightness(0.95)" },
                  "&:disabled": { backgroundImage: "none" }
                }}
              >
                Next
              </Button>
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default Employers;
