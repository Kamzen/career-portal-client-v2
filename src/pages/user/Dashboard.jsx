import React from "react";
import {
  Box,
  Grid,
  Paper,
  Stack,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  CircularProgress
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import Avatar from "@mui/material/Avatar";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import Diversity3RoundedIcon from "@mui/icons-material/Diversity3Rounded";
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded";
import { BarChart as MuiBarChart } from "@mui/x-charts/BarChart";
import { PieChart as MuiPieChart } from "@mui/x-charts/PieChart";
import { LineChart as MuiLineChart } from "@mui/x-charts/LineChart";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import { useQuery } from "@tanstack/react-query";
import ApiQueries, { getDashboardData } from "../../apiQuries";

const Dashboard = () => {
  // Get user info to determine role
  const { data: userData, isLoading: isLoadingUser } = useQuery({
    queryKey: ["userInfo"],
    queryFn: () => ApiQueries.userInfo()
  });

  // Get dashboard data based on user type
  const { data: dashboardData, isLoading: isLoadingDashboard } = useQuery({
    queryKey: ["dashboardData", userData?.userType],
    queryFn: () => getDashboardData(userData?.userType),
    enabled: !!userData?.userType
  });

  if (isLoadingUser || isLoadingDashboard) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "60vh"
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!dashboardData) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "60vh"
        }}
      >
        <Typography variant="body1" color="text.secondary">
          No dashboard data available
        </Typography>
      </Box>
    );
  }

  // Render employer dashboard if user is employer
  if (userData?.userType === "employer") {
    const {
      profile,
      overview,
      programmeWindows,
      applications,
      applicationTrends,
      learnerDemographics,
      windowPerformance,
      expiringWindows,
      hiringPipeline,
      topPerformingWindows,
      engagementByProvince,
      recentApplications
    } = dashboardData?.data || {};

    const recentAppRows =
      recentApplications?.map((app) => ({
        id: app.id,
        learner: app.learner,
        email: app.email,
        programme: app.programme,
        programmeWindow: app.programmeWindow,
        status: app.status,
        date: new Date(app.date).toLocaleDateString()
      })) || [];

    return (
      <Box sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 800 }}>
          Employer Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          {profile?.companyName}
        </Typography>

        <Grid container spacing={2}>
          {/* Overview Cards */}
          <Grid item xs={12} md={4}>
            <Paper
              sx={{
                p: 2,
                background: (theme) =>
                  `linear-gradient(135deg, ${alpha(
                    theme.palette.primary.main,
                    0.12
                  )}, ${alpha(theme.palette.primary.main, 0.02)})`,
                border: (theme) =>
                  `1px solid ${alpha(theme.palette.primary.main, 0.2)}`
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar sx={{ bgcolor: "primary.main", boxShadow: 2 }}>
                  <WorkOutlineRoundedIcon />
                </Avatar>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Total Programme Windows
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>
                    {overview?.totalWindows || 0}
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper
              sx={{
                p: 2,
                background: (theme) =>
                  `linear-gradient(135deg, ${alpha(
                    theme.palette.success.main,
                    0.12
                  )}, ${alpha(theme.palette.success.main, 0.02)})`,
                border: (theme) =>
                  `1px solid ${alpha(theme.palette.success.main, 0.2)}`
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar sx={{ bgcolor: "success.main", boxShadow: 2 }}>
                  <AssessmentRoundedIcon />
                </Avatar>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Total Applications
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>
                    {overview?.totalApplications || 0}
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper
              sx={{
                p: 2,
                background: (theme) =>
                  `linear-gradient(135deg, ${alpha(
                    theme.palette.warning.main,
                    0.12
                  )}, ${alpha(theme.palette.warning.main, 0.02)})`,
                border: (theme) =>
                  `1px solid ${alpha(theme.palette.warning.main, 0.2)}`
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar sx={{ bgcolor: "warning.main", boxShadow: 2 }}>
                  <Diversity3RoundedIcon />
                </Avatar>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Unread Notifications
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>
                    {overview?.unreadNotifications || 0}
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>

          {/* Programme Windows Summary */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                Programme Windows Summary
              </Typography>
              <Stack spacing={2}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography variant="body2" color="text.secondary">
                    Submitted
                  </Typography>
                  <Chip
                    label={programmeWindows?.submitted || 0}
                    color="info"
                    size="small"
                  />
                </Stack>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography variant="body2" color="text.secondary">
                    Shortlisted
                  </Typography>
                  <Chip
                    label={programmeWindows?.shortlisted || 0}
                    color="success"
                    size="small"
                  />
                </Stack>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography variant="body2" color="text.secondary">
                    Rejected
                  </Typography>
                  <Chip
                    label={programmeWindows?.rejected || 0}
                    color="error"
                    size="small"
                  />
                </Stack>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography variant="body2" color="text.secondary">
                    Total
                  </Typography>
                  <Chip
                    label={programmeWindows?.total || 0}
                    color="primary"
                    size="small"
                  />
                </Stack>
              </Stack>
            </Paper>
          </Grid>

          {/* Applications Summary */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                Applications Summary
              </Typography>
              <Stack spacing={2}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography variant="body2" color="text.secondary">
                    Submitted
                  </Typography>
                  <Chip
                    label={applications?.submitted || 0}
                    color="info"
                    size="small"
                  />
                </Stack>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography variant="body2" color="text.secondary">
                    Shortlisted
                  </Typography>
                  <Chip
                    label={applications?.shortlisted || 0}
                    color="success"
                    size="small"
                  />
                </Stack>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography variant="body2" color="text.secondary">
                    Rejected
                  </Typography>
                  <Chip
                    label={applications?.rejected || 0}
                    color="error"
                    size="small"
                  />
                </Stack>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Typography variant="body2" color="text.secondary">
                    Total
                  </Typography>
                  <Chip
                    label={applications?.total || 0}
                    color="primary"
                    size="small"
                  />
                </Stack>
              </Stack>
            </Paper>
          </Grid>

          {/* Top Performing Windows */}
          {topPerformingWindows && topPerformingWindows.length > 0 && (
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                  🏆 Top Performing Windows
                </Typography>
                <Stack spacing={2}>
                  {topPerformingWindows.map((window, idx) => (
                    <Stack
                      key={window.id}
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {idx + 1}. {window.programmeWindow}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {window.programme}
                        </Typography>
                      </Box>
                      <Stack direction="row" spacing={1}>
                        <Chip
                          label={`${window.applicationCount} apps`}
                          size="small"
                          color="info"
                        />
                        <Chip
                          label={`${window.shortlistedCount} shortlisted`}
                          size="small"
                          color="success"
                        />
                      </Stack>
                    </Stack>
                  ))}
                </Stack>
              </Paper>
            </Grid>
          )}

          {/* Hiring Pipeline Chart */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                Hiring Pipeline
              </Typography>
              <Box sx={{ width: "100%", height: 300 }}>
                {hiringPipeline && hiringPipeline.length > 0 ? (
                  <MuiPieChart
                    series={[
                      {
                        data: hiringPipeline.map((item, idx) => {
                          const colorMap = {
                            submitted: "#0288d1",
                            shortlisted: "#2e7d32",
                            rejected: "#d32f2f",
                            pending: "#ffa726",
                            approved: "#66bb6a",
                            Submitted: "#0288d1",
                            Shortlisted: "#2e7d32",
                            Rejected: "#d32f2f",
                            Pending: "#ffa726",
                            Approved: "#66bb6a"
                          };
                          return {
                            id: idx,
                            value: item.count || 0,
                            label: `${item.status} (${item.percentage}%)`,
                            color: colorMap[item.status] || "#757575"
                          };
                        }),
                        highlightScope: {
                          faded: "global",
                          highlighted: "item"
                        },
                        paddingAngle: 2,
                        innerRadius: 20,
                        outerRadius: 100
                      }
                    ]}
                    height={300}
                    margin={{ right: 200 }}
                    slotProps={{
                      legend: {
                        direction: "column",
                        position: { vertical: "middle", horizontal: "right" },
                        padding: 0
                      }
                    }}
                  />
                ) : (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "100%"
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      No pipeline data available
                    </Typography>
                  </Box>
                )}
              </Box>
            </Paper>
          </Grid>

          {/* Application Trends Chart */}
          {applicationTrends && applicationTrends.length > 0 && (
            <Grid item xs={12}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                  Application Trends (Weekly)
                </Typography>
                <Box sx={{ height: 300 }}>
                  <MuiLineChart
                    xAxis={[
                      {
                        scaleType: "point",
                        data: applicationTrends.map((item) =>
                          new Date(item.week).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric"
                          })
                        )
                      }
                    ]}
                    series={[
                      {
                        data: applicationTrends.map(
                          (item) => item.applicationCount || 0
                        ),
                        label: "Applications",
                        color: "#1976d2",
                        showMark: true,
                        curve: "linear"
                      }
                    ]}
                    height={300}
                  />
                </Box>
              </Paper>
            </Grid>
          )}

          {/* Learner Demographics Chart */}
          {learnerDemographics && learnerDemographics.length > 0 && (
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                  Learner Demographics by Race
                </Typography>
                <Box sx={{ width: "100%", height: 300 }}>
                  <MuiPieChart
                    series={[
                      {
                        data: learnerDemographics.map((item, idx) => ({
                          id: idx,
                          value: item.learnerCount || 0,
                          label: item.race
                        })),
                        highlightScope: { faded: "global", highlighted: "item" }
                      }
                    ]}
                    height={300}
                    margin={{ right: 200 }}
                    slotProps={{
                      legend: {
                        direction: "column",
                        position: { vertical: "middle", horizontal: "right" },
                        padding: 0
                      }
                    }}
                  />
                </Box>
              </Paper>
            </Grid>
          )}

          {/* Engagement by Province Chart */}
          {engagementByProvince && engagementByProvince.length > 0 && (
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                  Applications by Province
                </Typography>
                <Box sx={{ height: 300 }}>
                  <MuiBarChart
                    xAxis={[
                      {
                        scaleType: "band",
                        data: engagementByProvince.map((item) => item.province)
                      }
                    ]}
                    series={[
                      {
                        data: engagementByProvince.map(
                          (item) => item.applicationCount || 0
                        ),
                        label: "Applications",
                        color: "#1976d2"
                      }
                    ]}
                    height={300}
                  />
                </Box>
              </Paper>
            </Grid>
          )}

          {/* Window Performance Table */}
          {windowPerformance && windowPerformance.length > 0 && (
            <Grid item xs={12}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                  Window Performance
                </Typography>
                <TableContainer>
                  <Table size="small">
                    <TableHead
                      sx={{
                        bgcolor: (theme) => alpha(theme.palette.grey[100], 0.6)
                      }}
                    >
                      <TableRow>
                        <TableCell sx={{ fontWeight: "bold" }}>
                          Programme Window
                        </TableCell>
                        <TableCell sx={{ fontWeight: "bold" }}>
                          Programme
                        </TableCell>
                        <TableCell sx={{ fontWeight: "bold" }}>
                          Positions
                        </TableCell>
                        <TableCell sx={{ fontWeight: "bold" }}>
                          Applications
                        </TableCell>
                        <TableCell sx={{ fontWeight: "bold" }}>
                          Shortlisted
                        </TableCell>
                        <TableCell sx={{ fontWeight: "bold" }}>
                          Rejected
                        </TableCell>
                        <TableCell sx={{ fontWeight: "bold" }}>
                          Fill Rate
                        </TableCell>
                        <TableCell sx={{ fontWeight: "bold" }}>
                          Close Date
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {windowPerformance.map((row) => (
                        <TableRow key={row.id} hover>
                          <TableCell>{row.programmeWindow}</TableCell>
                          <TableCell sx={{ maxWidth: 200 }}>
                            {row.programme}
                          </TableCell>
                          <TableCell>{row.positionsAvailable}</TableCell>
                          <TableCell>{row.totalApplications}</TableCell>
                          <TableCell>
                            <Chip
                              label={row.shortlistedCount}
                              color="success"
                              size="small"
                            />
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={row.rejectedCount}
                              color="error"
                              size="small"
                            />
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={`${row.fillRate}%`}
                              color={
                                row.fillRate >= 80
                                  ? "success"
                                  : row.fillRate >= 50
                                    ? "warning"
                                    : "error"
                              }
                              size="small"
                            />
                          </TableCell>
                          <TableCell>
                            {new Date(row.closeDate).toLocaleDateString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          )}

          {/* Expiring Windows Alert */}
          {expiringWindows && expiringWindows.length > 0 && (
            <Grid item xs={12}>
              <Paper
                sx={{
                  p: 2,
                  bgcolor: (theme) => alpha(theme.palette.warning.main, 0.1),
                  border: (theme) =>
                    `1px solid ${alpha(theme.palette.warning.main, 0.3)}`
                }}
              >
                <Typography
                  variant="h6"
                  sx={{ mb: 2, fontWeight: 700, color: "warning.dark" }}
                >
                  ⚠️ Expiring Soon
                </Typography>
                <Stack spacing={1}>
                  {expiringWindows.map((window) => (
                    <Stack
                      key={window.id}
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ py: 1 }}
                    >
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {window.programmeWindow}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {window.programme}
                        </Typography>
                      </Box>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Chip
                          label={`${window.currentApplications} applications`}
                          size="small"
                        />
                        <Typography
                          variant="caption"
                          color="warning.dark"
                          sx={{ fontWeight: 600 }}
                        >
                          Closes:{" "}
                          {new Date(window.closeDate).toLocaleDateString()}
                        </Typography>
                      </Stack>
                    </Stack>
                  ))}
                </Stack>
              </Paper>
            </Grid>
          )}

          {/* Recent Applications Table */}
          <Grid item xs={12}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
                Recent Applications
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead
                    sx={{
                      bgcolor: (theme) => alpha(theme.palette.grey[100], 0.6)
                    }}
                  >
                    <TableRow>
                      <TableCell sx={{ fontWeight: "bold" }}>Learner</TableCell>
                      <TableCell sx={{ fontWeight: "bold" }}>Email</TableCell>
                      <TableCell sx={{ fontWeight: "bold" }}>
                        Programme
                      </TableCell>
                      <TableCell sx={{ fontWeight: "bold" }}>
                        Programme Window
                      </TableCell>
                      <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: "bold" }}>Date</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentAppRows.length > 0 ? (
                      recentAppRows.map((row, idx) => (
                        <TableRow key={row.id || idx} hover>
                          <TableCell>{row.learner}</TableCell>
                          <TableCell>{row.email}</TableCell>
                          <TableCell sx={{ maxWidth: 240 }}>
                            {row.programme}
                          </TableCell>
                          <TableCell sx={{ maxWidth: 240 }}>
                            {row.programmeWindow}
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={row.status}
                              color={
                                row.status === "submitted"
                                  ? "info"
                                  : row.status === "shortlisted"
                                    ? "success"
                                    : row.status === "rejected"
                                      ? "error"
                                      : "default"
                              }
                              size="small"
                              variant="outlined"
                            />
                          </TableCell>
                          <TableCell>{row.date}</TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={6} align="center">
                          <Typography variant="body2" color="text.secondary">
                            No recent applications
                          </Typography>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    );
  }

  // Admin dashboard (existing code)

  const {
    overview,
    applicantsByProgramme,
    learnersByRace,
    learnersByProgrammeInterest,
    learnersByProvince,
    applicantsOverTime,
    programmeWindowsTable
  } = dashboardData?.data || {};

  // Transform data for charts with validation
  const applicantsByProgrammeChart = Array.isArray(applicantsByProgramme)
    ? applicantsByProgramme.map((item) => ({
        label: item.programmeName || "Unknown",
        value: item.applicantCount || 0
      }))
    : [];

  const learnersByRaceChart = Array.isArray(learnersByRace)
    ? learnersByRace.map((item) => ({
        label: item.race || "Unknown",
        value: item.count || 0
      }))
    : [];

  const learnersByProgramInterestChart = Array.isArray(
    learnersByProgrammeInterest
  )
    ? learnersByProgrammeInterest
        .sort((a, b) => (b.learnerCount || 0) - (a.learnerCount || 0))
        .slice(0, 10)
        .map((item, idx) => {
          const fullLabel = item.programmeName || "Unknown";
          // Truncate long names to fit on chart
          const shortLabel =
            fullLabel.length > 30
              ? fullLabel.substring(0, 27) + "..."
              : fullLabel;
          return {
            id: idx,
            label: shortLabel,
            fullLabel: fullLabel,
            value: item.learnerCount || 0
          };
        })
    : [];

  // Audit analytics (if present on dashboard payload)
  const auditPayload = dashboardData?.data?.audit || {};
  const auditByPlatform = Array.isArray(auditPayload.byPlatform)
    ? auditPayload.byPlatform.map((d, idx) => ({
        id: idx,
        label: d.platform || d.name || "Unknown",
        value: d.count || 0
      }))
    : [];
  const auditByOS = Array.isArray(auditPayload.byOS)
    ? auditPayload.byOS.map((d, idx) => ({
        id: idx,
        label: d.os || d.name || "Unknown",
        value: d.count || 0
      }))
    : [];
  const loginSummary = auditPayload.loginSummary || {
    success: 0,
    failure: 0,
    total: 0
  };
  const loginByTimezone = Array.isArray(auditPayload.loginByTimezone)
    ? auditPayload.loginByTimezone
    : [];

  // Additional audit aggregates: browsers, device categories, distinct users
  const browsers = Array.isArray(auditPayload.browsers)
    ? auditPayload.browsers.map((d, idx) => ({
        id: idx,
        label: d.browser || d.name || "Unknown",
        value: d.users || d.count || 0
      }))
    : [];

  const deviceCategoriesRaw = auditPayload.deviceCategories || {};
  const deviceCategories = [
    {
      id: "android",
      label: "Android",
      value: deviceCategoriesRaw.android || 0
    },
    { id: "iphone", label: "iPhone", value: deviceCategoriesRaw.iphone || 0 },
    {
      id: "desktop",
      label: "Desktop",
      value: deviceCategoriesRaw.desktop || 0
    },
    { id: "macos", label: "macOS", value: deviceCategoriesRaw.macos || 0 }
  ];

  const distinctLast31ByPlatform = Array.isArray(
    auditPayload.distinctLast31ByPlatform
  )
    ? auditPayload.distinctLast31ByPlatform.map((d, idx) => ({
        id: idx,
        label: d.platform || d.name || "Unknown",
        value: d.distinctUsers || d.count || 0
      }))
    : [];

  const distinctLast31Total =
    auditPayload.distinctLast31Total ||
    auditPayload.distinctLast31TotalUsers ||
    0;

  // Province abbreviations mapping
  const getProvinceAbbreviation = (province) => {
    const provinceMap = {
      "Eastern Cape": "EC",
      "Free State": "FS",
      Gauteng: "GP",
      "KwaZulu-Natal": "KZN",
      Limpopo: "LP",
      Mpumalanga: "MP",
      "Northern Cape": "NC",
      "North West": "NW",
      "Western Cape": "WC"
    };
    return provinceMap[province] || province;
  };

  const learnersByProvinceChart = Array.isArray(learnersByProvince)
    ? learnersByProvince.map((item) => ({
        province: getProvinceAbbreviation(item.province) || "Unknown",
        count: item.learnerCount || 0
      }))
    : [];

  // Get current financial year data for monthly chart
  const currentFYData = applicantsOverTime?.[0] || {};
  const monthly = Array.isArray(currentFYData.months)
    ? currentFYData.months.map((m) => ({
        label: new Date(m.month).toLocaleDateString("en-US", {
          month: "short",
          year: "numeric"
        }),
        value: m.applications || 0
      }))
    : [];

  // Prepare table rows from programmeWindowsTable
  const rows =
    programmeWindowsTable?.map((window) => ({
      id: window.id,
      programmeWindow: window.programmeWindow,
      programme: window.programme,
      employer: window.employer,
      status: window.status,
      applicants: window.applicantCount,
      datePosted: new Date(window.datePosted).toLocaleDateString(),
      dateClosed: new Date(window.dateClosed).toLocaleDateString(),
      dateOpened: new Date(window.dateOpened).toLocaleDateString()
    })) || [];

  return (
    <Box sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 800 }}>
        Dashboard
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <Paper
            sx={{
              p: 2,
              background: (theme) =>
                `linear-gradient(135deg, ${alpha(
                  theme.palette.primary.main,
                  0.12
                )}, ${alpha(theme.palette.primary.main, 0.02)})`,
              border: (theme) =>
                `1px solid ${alpha(theme.palette.primary.main, 0.2)}`
            }}
          >
            <Stack direction="row" alignItems="center" spacing={2}>
              <Avatar sx={{ bgcolor: "primary.main", boxShadow: 2 }}>
                <WorkOutlineRoundedIcon />
              </Avatar>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Programmes
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>
                  {overview?.totalProgrammes || 0}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} md={3}>
          <Paper
            sx={{
              p: 2,
              background: (theme) =>
                `linear-gradient(135deg, ${alpha(
                  theme.palette.info.main,
                  0.12
                )}, ${alpha(theme.palette.info.main, 0.02)})`,
              border: (theme) =>
                `1px solid ${alpha(theme.palette.info.main, 0.2)}`
            }}
          >
            <Stack direction="row" alignItems="center" spacing={2}>
              <Avatar sx={{ bgcolor: "info.main", boxShadow: 2 }}>
                <BusinessOutlinedIcon />
              </Avatar>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  {userData?.userType === "EMPLOYER"
                    ? "Programme Windows"
                    : "Employers"}
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>
                  {userData?.userType === "EMPLOYER"
                    ? overview?.totalProgrammeWindows || 0
                    : overview?.totalEmployers || 0}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} md={3}>
          <Paper
            sx={{
              p: 2,
              background: (theme) =>
                `linear-gradient(135deg, ${alpha(
                  theme.palette.success.main,
                  0.12
                )}, ${alpha(theme.palette.success.main, 0.02)})`,
              border: (theme) =>
                `1px solid ${alpha(theme.palette.success.main, 0.2)}`
            }}
          >
            <Stack direction="row" alignItems="center" spacing={2}>
              <Avatar sx={{ bgcolor: "success.main", boxShadow: 2 }}>
                <Diversity3RoundedIcon />
              </Avatar>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Learners
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>
                  {overview?.totalLearners || 0}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} md={3}>
          <Paper
            sx={{
              p: 2,
              background: (theme) =>
                `linear-gradient(135deg, ${alpha(
                  theme.palette.warning.main,
                  0.12
                )}, ${alpha(theme.palette.warning.main, 0.02)})`,
              border: (theme) =>
                `1px solid ${alpha(theme.palette.warning.main, 0.2)}`
            }}
          >
            <Stack direction="row" alignItems="center" spacing={2}>
              <Avatar sx={{ bgcolor: "warning.main", boxShadow: 2 }}>
                <AssessmentRoundedIcon />
              </Avatar>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Applications
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>
                  {overview?.totalApplications || 0}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        {/* Audit graphs: By Platform, By OS, Login Summary, Login by Timezone */}
        <Grid item xs={12}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
                  Audit - By Platform
                </Typography>
                {auditByPlatform.length > 0 ? (
                  <MuiPieChart
                    height={240}
                    series={[
                      {
                        innerRadius: 40,
                        outerRadius: 80,
                        data: auditByPlatform.map((d) => ({
                          id: d.id,
                          value: d.value,
                          label: d.label
                        }))
                      }
                    ]}
                  />
                ) : (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: 160
                    }}
                  >
                    <Typography color="text.secondary">
                      No data available
                    </Typography>
                  </Box>
                )}
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
                  Audit - By OS
                </Typography>
                {auditByOS.length > 0 ? (
                  <MuiPieChart
                    height={240}
                    series={[
                      {
                        innerRadius: 40,
                        outerRadius: 80,
                        data: auditByOS.map((d) => ({
                          id: d.id,
                          value: d.value,
                          label: d.label
                        }))
                      }
                    ]}
                  />
                ) : (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: 160
                    }}
                  >
                    <Typography color="text.secondary">
                      No data available
                    </Typography>
                  </Box>
                )}
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
                  Login Summary
                </Typography>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} md={6}>
                    {loginSummary.success || loginSummary.failure ? (
                      <MuiPieChart
                        height={240}
                        series={[
                          {
                            data: [
                              {
                                id: "success",
                                value: loginSummary.success || 0,
                                label: "Success"
                              },
                              {
                                id: "failure",
                                value: loginSummary.failure || 0,
                                label: "Failure"
                              }
                            ],
                            innerRadius: 30,
                            outerRadius: 70
                          }
                        ]}
                      />
                    ) : (
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          height: 160
                        }}
                      >
                        <Typography color="text.secondary">No data</Typography>
                      </Box>
                    )}
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Box
                      sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                    >
                      <Box
                        sx={{ display: "flex", gap: 2, alignItems: "center" }}
                      >
                        <Chip
                          label={`Success: ${loginSummary.success || 0}`}
                          color="success"
                        />
                        <Chip
                          label={`Failure: ${loginSummary.failure || 0}`}
                          color="error"
                        />
                      </Box>
                      <Chip
                        label={`Total: ${loginSummary.total || (loginSummary.success || 0) + (loginSummary.failure || 0)}`}
                      />
                    </Box>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
                  Login by Timezone
                </Typography>
                {loginByTimezone.length > 0 ? (
                  <MuiBarChart
                    height={240}
                    xAxis={[
                      {
                        scaleType: "band",
                        data: loginByTimezone.map((d) => d.timezone)
                      }
                    ]}
                    series={[
                      {
                        data: loginByTimezone.map(
                          (d) =>
                            d.total ||
                            (d.successCount || 0) + (d.failureCount || 0)
                        ),
                        label: "Logins"
                      }
                    ]}
                  />
                ) : (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: 160
                    }}
                  >
                    <Typography color="text.secondary">
                      No data available
                    </Typography>
                  </Box>
                )}
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
                  Audit - Browsers
                </Typography>
                {browsers.length > 0 ? (
                  <MuiPieChart
                    height={240}
                    series={[
                      {
                        innerRadius: 40,
                        outerRadius: 80,
                        data: browsers.map((d) => ({
                          id: d.id,
                          value: d.value,
                          label: d.label
                        }))
                      }
                    ]}
                  />
                ) : (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: 160
                    }}
                  >
                    <Typography color="text.secondary">
                      No data available
                    </Typography>
                  </Box>
                )}
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
                  Device Categories
                </Typography>
                {deviceCategories.some((c) => c.value > 0) ? (
                  <MuiPieChart
                    height={240}
                    series={[
                      {
                        innerRadius: 40,
                        outerRadius: 80,
                        data: deviceCategories
                          .filter((c) => c.value > 0)
                          .map((d, idx) => ({
                            id: idx,
                            value: d.value,
                            label: d.label
                          }))
                      }
                    ]}
                  />
                ) : (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: 160
                    }}
                  >
                    <Typography color="text.secondary">
                      No data available
                    </Typography>
                  </Box>
                )}
              </Paper>
            </Grid>

            <Grid item xs={12}>
              <Paper sx={{ p: 2 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 1
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Distinct Users (last 31 days) by Platform
                  </Typography>
                  <Chip label={`Distinct (31d): ${distinctLast31Total || 0}`} />
                </Box>
                {distinctLast31ByPlatform.length > 0 ? (
                  <MuiBarChart
                    height={260}
                    xAxis={[
                      {
                        scaleType: "band",
                        data: distinctLast31ByPlatform.map((d) => d.label)
                      }
                    ]}
                    series={[
                      {
                        data: distinctLast31ByPlatform.map((d) => d.value),
                        label: "Distinct Users"
                      }
                    ]}
                    slotProps={{ legend: { hidden: true } }}
                  />
                ) : (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: 160
                    }}
                  >
                    <Typography color="text.secondary">
                      No data available
                    </Typography>
                  </Box>
                )}
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
              Applicants by Programme
            </Typography>
            <Box sx={{ width: "100%" }}>
              {applicantsByProgrammeChart.length > 0 ? (
                <MuiBarChart
                  height={350}
                  xAxis={[
                    {
                      scaleType: "band",
                      data: applicantsByProgrammeChart.map((d) => d.label)
                    }
                  ]}
                  series={[
                    {
                      data: applicantsByProgrammeChart.map((d) => d.value),
                      label: "Applicants"
                    }
                  ]}
                  colors={["#1976d2"]}
                  slotProps={{ legend: { hidden: true } }}
                  margin={{ bottom: 80 }}
                />
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: 350
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    No data available
                  </Typography>
                </Box>
              )}
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
              Learners by Programme Interest (Top 10)
            </Typography>
            <Box sx={{ width: "100%" }}>
              {learnersByProgramInterestChart.length > 0 ? (
                <MuiBarChart
                  height={450}
                  xAxis={[
                    {
                      scaleType: "band",
                      data: learnersByProgramInterestChart.map((d) => d.label),
                      tickLabelStyle: {
                        angle: -45,
                        textAnchor: "end",
                        fontSize: 10
                      },
                      categoryGapRatio: 0.5,
                      barGapRatio: 0.3
                    }
                  ]}
                  series={[
                    {
                      data: learnersByProgramInterestChart.map((d) => d.value),
                      label: "Learners",
                      valueFormatter: (value, context) => {
                        if (
                          context &&
                          typeof context.dataIndex !== "undefined"
                        ) {
                          const programme =
                            learnersByProgramInterestChart[context.dataIndex];
                          if (programme) {
                            return `${programme.fullLabel}: ${value}`;
                          }
                        }
                        return `${value}`;
                      }
                    }
                  ]}
                  colors={["#1976d2"]}
                  slotProps={{ legend: { hidden: true } }}
                  margin={{ bottom: 150, left: 60, right: 20 }}
                />
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: 400
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    No data available
                  </Typography>
                </Box>
              )}
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
              Learners by Province
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: 320
              }}
            >
              {learnersByProvinceChart.length > 0 ? (
                <MuiBarChart
                  height={320}
                  layout="horizontal"
                  yAxis={[
                    {
                      scaleType: "band",
                      data: learnersByProvinceChart.map((d) => d.province)
                    }
                  ]}
                  series={[
                    {
                      data: learnersByProvinceChart.map((d) => d.count),
                      label: "Learners"
                    }
                  ]}
                  slotProps={{ legend: { hidden: true } }}
                />
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No data available
                </Typography>
              )}
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
              Learners by Race
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: 320
              }}
            >
              {learnersByRaceChart.length > 0 ? (
                <MuiPieChart
                  height={320}
                  series={[
                    {
                      innerRadius: 60,
                      outerRadius: 100,
                      data: learnersByRaceChart.map((d, idx) => ({
                        id: idx,
                        value: d.value,
                        label: d.label
                      }))
                    }
                  ]}
                  slotProps={{
                    legend: {
                      direction: "row",
                      position: { vertical: "bottom", horizontal: "middle" },
                      padding: { top: 20, bottom: 0 },
                      labelStyle: {
                        fontSize: 13
                      }
                    }
                  }}
                />
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No data available
                </Typography>
              )}
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
              Applications Over Time
            </Typography>
            {monthly.length > 0 ? (
              <MuiLineChart
                height={350}
                xAxis={[
                  { scaleType: "point", data: monthly.map((d) => d.label) }
                ]}
                series={[
                  {
                    data: monthly.map((d) => d.value),
                    label: "Applications",
                    color: "#1976d2"
                  }
                ]}
                slotProps={{ legend: { hidden: true } }}
                margin={{ bottom: 60 }}
              />
            ) : (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: 350
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  No data available
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
              Programme Windows
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableHead
                  sx={{
                    bgcolor: (theme) => alpha(theme.palette.grey[100], 0.6)
                  }}
                >
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold" }}>
                      Programme Window
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Programme</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Employer</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                    <TableCell align="right" sx={{ fontWeight: "bold" }}>
                      Applicants
                    </TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>
                      Date Posted
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((r, idx) => (
                    <TableRow key={r.id || idx} hover>
                      <TableCell sx={{ maxWidth: 280 }}>
                        {r.programmeWindow}
                      </TableCell>
                      <TableCell sx={{ maxWidth: 240 }}>
                        {r.programme}
                      </TableCell>
                      <TableCell>{r.employer}</TableCell>
                      <TableCell>
                        <Chip
                          label={r.status}
                          color={
                            r.status === "active"
                              ? "success"
                              : r.status === "closed"
                                ? "error"
                                : "warning"
                          }
                          size="small"
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell align="right">
                        {Number(r.applicants) || 0}
                      </TableCell>
                      <TableCell>{r.datePosted}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
