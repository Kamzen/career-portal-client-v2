import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  IconButton,
  Tooltip,
  Avatar,
  Stack,
  Alert,
  Skeleton,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Pagination,
  TextField,
  Button,
  Backdrop,
  CircularProgress
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { PieChart as MuiPieChart } from "@mui/x-charts/PieChart";
import { BarChart as MuiBarChart } from "@mui/x-charts/BarChart";
import { LineChart as MuiLineChart } from "@mui/x-charts/LineChart";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import Diversity3RoundedIcon from "@mui/icons-material/Diversity3Rounded";
import ManageAccountsRoundedIcon from "@mui/icons-material/ManageAccountsRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import EventNoteRoundedIcon from "@mui/icons-material/EventNoteRounded";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { alpha } from "@mui/material/styles";
import { gradientPrimary } from "../../theme";
import { useQuery } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import * as XLSX from "xlsx";

const Reports = () => {
  const [programmesPage, setProgrammesPage] = useState(1);
  const [windowsPage, setWindowsPage] = useState(1);
  const [employerWindowPerformancePage, setEmployerWindowPerformancePage] =
    useState(0);
  const [auditPage, setAuditPage] = useState(1);
  const [auditQuery, setAuditQuery] = useState("");
  const [auditSearchInput, setAuditSearchInput] = useState("");
  const [auditDateFrom, setAuditDateFrom] = useState("");
  const [auditDateTo, setAuditDateTo] = useState("");
  const [programmesQuery] = useState("");
  const [programmesDateFrom] = useState("");
  const [programmesDateTo] = useState("");
  const [windowsQuery] = useState("");
  const [windowsDateFrom] = useState("");
  const [windowsDateTo] = useState("");
  const [exportLoading, setExportLoading] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  // Get user info to check if employer
  const { data: userData } = useQuery({
    queryKey: ["userInfo"],
    queryFn: () => ApiQueries.userInfo()
  });

  // Fetch employer dashboard data for employer reports
  const { data: employerDashboardData, isLoading: employerLoading } = useQuery({
    queryKey: [
      "dashboardData",
      userData?.userType,
      employerWindowPerformancePage
    ],
    queryFn: () =>
      ApiQueries.getDashboardData(
        userData?.userType,
        employerWindowPerformancePage,
        10
      ),
    enabled: userData?.userType === "employer"
  });

  // Fetch report statistics
  const {
    data: statsData,
    isLoading: statsLoading,
    isError: statsError
  } = useQuery({
    queryKey: ["reportStats"],
    queryFn: ApiQueries.getReportStats,
    staleTime: 5 * 60 * 1000
  });

  // Fetch analytics data
  const {
    data: analyticsData,
    isLoading: analyticsLoading,
    isError: analyticsError
  } = useQuery({
    queryKey: ["analytics"],
    queryFn: ApiQueries.getAnalytics,
    staleTime: 5 * 60 * 1000
  });

  // Fetch programmes
  const { data: programmesData, isLoading: programmesLoading } = useQuery({
    queryKey: ["dashboardProgrammes", programmesPage],
    queryFn: () => ApiQueries.getDashboardProgrammes(programmesPage),
    staleTime: 5 * 60 * 1000
  });

  // Fetch programme windows
  const { data: windowsData, isLoading: windowsLoading } = useQuery({
    queryKey: ["dashboardWindows", windowsPage],
    queryFn: () => ApiQueries.getDashboardProgrammeWindows(windowsPage),
    staleTime: 5 * 60 * 1000
  });

  React.useEffect(
    () => setProgrammesPage(1),
    [programmesQuery, programmesDateFrom, programmesDateTo]
  );
  React.useEffect(
    () => setWindowsPage(1),
    [windowsQuery, windowsDateFrom, windowsDateTo]
  );

  // Fetch audit logs (admin)
  const {
    data: auditData,
    isLoading: auditLoading,
    isError: auditError
  } = useQuery({
    queryKey: ["auditLogs", auditPage, auditQuery, auditDateFrom, auditDateTo],
    queryFn: () =>
      ApiQueries.getAuditLogs(auditPage, 10, {
        search: auditQuery,
        startDate: auditDateFrom,
        endDate: auditDateTo
      }),
    enabled: userData?.userType !== "employer",
    staleTime: 2 * 60 * 1000
  });

  // reset page when search or date filters change
  React.useEffect(() => {
    setAuditPage(1);
  }, [auditQuery, auditDateFrom, auditDateTo]);

  // Debounce typing in the search input to avoid blurring focus from rapid re-renders
  React.useEffect(() => {
    const t = setTimeout(() => {
      setAuditQuery(auditSearchInput);
      setAuditPage(1);
    }, 500);
    return () => clearTimeout(t);
  }, [auditSearchInput]);

  // No fallback data; show "No Data" if queries fail
  const stats = statsData;
  const analytics = analyticsData;

  const kpis = stats
    ? [
        {
          label: "Users",
          value: stats.totalUsers,
          color: "success",
          icon: Diversity3RoundedIcon
        },
        {
          label: "Admins",
          value: stats.totalAdmins,
          color: "secondary",
          icon: ManageAccountsRoundedIcon
        },
        {
          label: "Employers",
          value: stats.totalEmployers,
          color: "info",
          icon: BusinessOutlinedIcon
        },
        {
          label: "Learners",
          value: stats.totalLearners,
          color: "primary",
          icon: SchoolRoundedIcon
        },
        {
          label: "Programmes",
          value: stats.totalProgrammes,
          color: "warning",
          icon: WorkOutlineRoundedIcon
        },
        {
          label: "Programme Windows",
          value: stats.totalProgrammeWindows,
          color: "error",
          icon: EventNoteRoundedIcon
        },
        {
          label: "Approved Programme Windows",
          value: stats.approvedProgrammeWindows,
          color: "success",
          icon: CheckCircleOutlineIcon
        },
        {
          label: "Applications",
          value: stats.totalApplications,
          color: "info",
          icon: AssessmentRoundedIcon
        }
      ]
    : [];

  const applicationsByProgramme =
    analytics?.applicationsPerWindow
      ?.filter((d) => d.totalApplications > 0)
      .map((d) => ({
        programme: d.programmeWindowName || "Unknown",
        applications: d.totalApplications
      })) || [];

  const learnersByRace =
    analytics?.learnersByRace?.map((d, idx) => ({
      id: idx,
      label: d.race || "Not Specified",
      value: d.count
    })) || [];

  const learnersByProvince = analytics?.learnersByProvince || [];

  // Province abbreviations mapping
  const provinceAbbreviations = {
    Gauteng: "GP",
    "KwaZulu-Natal": "KZN",
    "Western Cape": "WC",
    "Eastern Cape": "EC",
    Limpopo: "LP",
    Mpumalanga: "MP",
    "North West": "NW",
    "Free State": "FS",
    "Northern Cape": "NC"
  };

  const learnersByProvinceWithAbbrev = learnersByProvince
    .map((d) => ({
      ...d,
      provinceAbbrev:
        provinceAbbreviations[d.province] ||
        (d.province === "Other"
          ? "Other"
          : d.province.substring(0, 2).toUpperCase())
    }))
    .sort((a, b) => {
      // Sort "Other" to bottom
      if (a.provinceAbbrev === "Other") return 1;
      if (b.provinceAbbrev === "Other") return -1;
      return 0;
    });

  const interestsByProgramme =
    analytics?.programmeInterests?.map((d) => ({
      programme: d.title,
      count: d.totalInterests
    })) || [];

  // DataGrid columns
  const programmeColumns = [
    { field: "id", headerName: "ID", width: 100 },
    { field: "title", headerName: "Programme Name", width: 250, flex: 1 },
    { field: "description", headerName: "Description", width: 300, flex: 1 },
    { field: "duration", headerName: "Duration", width: 120 },
    { field: "status", headerName: "Status", width: 100 }
  ];

  const windowColumns = [
    { field: "id", headerName: "ID", width: 100 },
    {
      field: "programmeWindowName",
      headerName: "Window Name",
      width: 200,
      flex: 1
    },
    { field: "description", headerName: "Description", width: 200, flex: 1 },
    { field: "openDate", headerName: "Open Date", width: 140 },
    { field: "closeDate", headerName: "Close Date", width: 140 },
    { field: "status", headerName: "Status", width: 100 },
    { field: "programmeTitle", headerName: "Programme", width: 150 }
  ];

  const auditColumns = [
    { field: "user", headerName: "User", width: 220, flex: 1 },
    { field: "eventType", headerName: "Event", width: 140 },
    { field: "eventStatus", headerName: "Status", width: 120 },
    { field: "eventMessage", headerName: "Message", width: 260, flex: 1 },
    { field: "deviceType", headerName: "Device", width: 120 },
    { field: "platform", headerName: "Platform", width: 120 },
    { field: "os", headerName: "OS", width: 120 },
    { field: "userAgent", headerName: "User Agent", width: 260, flex: 1 },
    { field: "eventAt", headerName: "Timestamp", width: 180 }
  ];

  // Resilient rows + totals for DataGrids to support various API shapes
  // Handle nested structures like { programmes: { programmes: [...], pagination: {...} } }
  const programmesRows = React.useMemo(() => {
    return Array.isArray(programmesData?.programmes?.programmes)
      ? programmesData.programmes.programmes
      : Array.isArray(programmesData?.programmes)
        ? programmesData.programmes
        : Array.isArray(programmesData?.data)
          ? programmesData.data
          : [];
  }, [programmesData]);
  const programmesTotal =
    programmesData?.programmes?.pagination?.total ??
    programmesData?.pagination?.total ??
    programmesData?.total ??
    0;

  const windowsRowsRaw = Array.isArray(
    windowsData?.programmeWindows?.programmeWindows
  )
    ? windowsData.programmeWindows.programmeWindows
    : Array.isArray(windowsData?.programmeWindows)
      ? windowsData.programmeWindows
      : Array.isArray(windowsData?.data)
        ? windowsData.data
        : [];
  const windowsRows = windowsRowsRaw.map((r) => ({
    ...r,
    programmeTitle: r?.programme?.title || ""
  }));
  const windowsTotal =
    windowsData?.programmeWindows?.pagination?.total ??
    windowsData?.pagination?.total ??
    windowsData?.total ??
    0;

  // Audit logs rows (resilient mapping for different API shapes)
  const auditRowsRaw = Array.isArray(auditData?.data?.auditLogs)
    ? auditData.data.auditLogs
    : Array.isArray(auditData?.auditLogs)
      ? auditData.auditLogs
      : Array.isArray(auditData?.data)
        ? auditData.data
        : Array.isArray(auditData)
          ? auditData
          : [];

  const auditRows = auditRowsRaw.map((r, idx) => {
    const raw = r.eventAt || r.dateCreated || r.dateUpdated || null;
    return {
      id: r.id || r._id || idx + (auditPage - 1) * 10,
      user:
        r.user?.email ||
        `${r.user?.firstName || ""} ${r.user?.lastName || ""}`.trim() ||
        r.userId ||
        "Unknown",
      eventType: r.eventType || r.event || "",
      eventStatus: r.eventStatus || r.status || "",
      eventMessage: r.eventMessage || r.message || "",
      deviceType: r.deviceType || "",
      platform: r.platform || "",
      os: r.os || r.operatingSystem || "",
      userAgent: r.userAgent || r.ua || "",
      eventAtRaw: raw,
      eventAt: raw ? new Date(raw).toLocaleString() : ""
    };
  });

  const displayedProgrammesRows = React.useMemo(() => {
    let rows = programmesRows || [];
    if (programmesQuery) {
      const q = programmesQuery.toLowerCase();
      rows = rows.filter((r) => {
        const text = (
          (r.title || r.name || r.description || r.programmeTitle) + ""
        ).toLowerCase();
        return text.includes(q);
      });
    }
    if (programmesDateFrom) {
      const from = new Date(programmesDateFrom);
      rows = rows.filter((r) => {
        const d = r.dateCreated || r.createdAt || r.created_at || null;
        return d && new Date(d) >= from;
      });
    }
    if (programmesDateTo) {
      const to = new Date(programmesDateTo);
      to.setHours(23, 59, 59, 999);
      rows = rows.filter((r) => {
        const d = r.dateCreated || r.createdAt || r.created_at || null;
        return d && new Date(d) <= to;
      });
    }
    return rows;
  }, [programmesRows, programmesQuery, programmesDateFrom, programmesDateTo]);

  const displayedWindowsRows = React.useMemo(() => {
    let rows = windowsRows || [];
    if (windowsQuery) {
      const q = windowsQuery.toLowerCase();
      rows = rows.filter((r) => {
        const text = (
          (r.programmeWindowName ||
            r.programmeWindow ||
            r.programmeTitle ||
            r.description ||
            r.programme?.title) + ""
        ).toLowerCase();
        return text.includes(q);
      });
    }
    if (windowsDateFrom) {
      const from = new Date(windowsDateFrom);
      rows = rows.filter((r) => {
        const d =
          r.openDate ||
          r.open_date ||
          r.startDate ||
          r.dateCreated ||
          r.createdAt ||
          null;
        return d && new Date(d) >= from;
      });
    }
    if (windowsDateTo) {
      const to = new Date(windowsDateTo);
      to.setHours(23, 59, 59, 999);
      rows = rows.filter((r) => {
        const d =
          r.openDate ||
          r.open_date ||
          r.startDate ||
          r.dateCreated ||
          r.createdAt ||
          null;
        return d && new Date(d) <= to;
      });
    }
    return rows;
  }, [windowsRows, windowsQuery, windowsDateFrom, windowsDateTo]);

  const auditTotal =
    auditData?.data?.pagination?.total ??
    auditData?.pagination?.total ??
    auditData?.data?.total ??
    auditData?.total ??
    0;

  const toCSV = (headers, rows) => {
    const head = headers.join(",");
    const body = rows
      .map((row) => headers.map((h) => JSON.stringify(row[h] ?? "")).join(","))
      .join("\n");
    return `${head}\n${body}`;
  };

  const downloadCSV = (filename, csv) => {
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    link.parentNode?.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <Box sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
      <Typography variant="h4" sx={{ fontWeight: 800 }}>
        Reports
      </Typography>

      {/* Employer Reports */}
      {userData?.userType === "employer" && (
        <>
          {programmesLoading && (
            <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
              <Skeleton variant="circular" width={40} height={40} />
            </Box>
          )}

          {!employerLoading && employerDashboardData?.data && (
            <>
              {(() => {
                const {
                  overview,
                  applicationTrends,
                  learnerDemographics,
                  windowPerformance: allWindowPerformance,
                  engagementByProvince,
                  hiringPipeline
                } = employerDashboardData.data;

                // Paginate window performance (10 items per page)
                const itemsPerPage = 10;
                const startIndex = employerWindowPerformancePage * itemsPerPage;
                const windowPerformance =
                  allWindowPerformance?.slice(
                    startIndex,
                    startIndex + itemsPerPage
                  ) || [];

                return (
                  <>
                    {/* Overview Cards */}
                    <Grid container spacing={2} sx={{ mt: 1 }}>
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
                              `1px solid ${alpha(
                                theme.palette.primary.main,
                                0.2
                              )}`
                          }}
                        >
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={2}
                          >
                            <Avatar
                              sx={{ bgcolor: "primary.main", boxShadow: 2 }}
                            >
                              <WorkOutlineRoundedIcon />
                            </Avatar>
                            <Box>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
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
                              `1px solid ${alpha(
                                theme.palette.success.main,
                                0.2
                              )}`
                          }}
                        >
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={2}
                          >
                            <Avatar
                              sx={{ bgcolor: "success.main", boxShadow: 2 }}
                            >
                              <AssessmentRoundedIcon />
                            </Avatar>
                            <Box>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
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
                              `1px solid ${alpha(
                                theme.palette.warning.main,
                                0.2
                              )}`
                          }}
                        >
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={2}
                          >
                            <Avatar
                              sx={{ bgcolor: "warning.main", boxShadow: 2 }}
                            >
                              <Diversity3RoundedIcon />
                            </Avatar>
                            <Box>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                Unread Notifications
                              </Typography>
                              <Typography variant="h5" sx={{ fontWeight: 800 }}>
                                {overview?.unreadNotifications || 0}
                              </Typography>
                            </Box>
                          </Stack>
                        </Paper>
                      </Grid>
                    </Grid>

                    {/* Charts Section */}
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                      {/* Hiring Pipeline Chart */}
                      {hiringPipeline && hiringPipeline.length > 0 && (
                        <Grid item xs={12} md={6}>
                          <Paper sx={{ p: 2 }}>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                mb: 2
                              }}
                            >
                              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                Hiring Pipeline
                              </Typography>
                              <Tooltip title="Export CSV">
                                <IconButton
                                  size="small"
                                  sx={{
                                    background:
                                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                    color: "#fff",
                                    boxShadow: 2,
                                    padding: "8px",
                                    "&:hover": {
                                      filter: "brightness(0.95)",
                                      background:
                                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                                    }
                                  }}
                                  onClick={() => {
                                    const rows = hiringPipeline.map((r) => ({
                                      status: r.status,
                                      count: r.count,
                                      percentage: r.percentage
                                    }));
                                    const csv = toCSV(
                                      ["status", "count", "percentage"],
                                      rows
                                    );
                                    downloadCSV("hiring_pipeline.csv", csv);
                                  }}
                                >
                                  <DownloadRoundedIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </Box>
                            <Box sx={{ width: "100%", height: 300 }}>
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
                                        label: `${item.status}`,
                                        color:
                                          colorMap[item.status] || "#757575"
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
                                    position: {
                                      vertical: "middle",
                                      horizontal: "right"
                                    },
                                    padding: 0
                                  }
                                }}
                              />
                            </Box>
                          </Paper>
                        </Grid>
                      )}

                      {/* Application Trends Chart */}
                      {applicationTrends && applicationTrends.length > 0 && (
                        <Grid item xs={12} md={6}>
                          <Paper sx={{ p: 2 }}>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                mb: 2
                              }}
                            >
                              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                Application Trends (Weekly)
                              </Typography>
                              <Tooltip title="Export CSV">
                                <IconButton
                                  size="small"
                                  sx={{
                                    background:
                                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                    color: "#fff",
                                    boxShadow: 2,
                                    padding: "8px"
                                  }}
                                  onClick={() => {
                                    const rows = applicationTrends.map((r) => ({
                                      week: new Date(
                                        r.week
                                      ).toLocaleDateString(),
                                      applicationCount: r.applicationCount
                                    }));
                                    const csv = toCSV(
                                      ["week", "applicationCount"],
                                      rows
                                    );
                                    downloadCSV("application_trends.csv", csv);
                                  }}
                                >
                                  <DownloadRoundedIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </Box>
                            <Box sx={{ height: 300 }}>
                              <MuiLineChart
                                xAxis={[
                                  {
                                    scaleType: "point",
                                    data: applicationTrends.map((item) =>
                                      new Date(item.week).toLocaleDateString(
                                        "en-US",
                                        {
                                          month: "short",
                                          day: "numeric"
                                        }
                                      )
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
                      {learnerDemographics &&
                        learnerDemographics.length > 0 && (
                          <Grid item xs={12} md={6}>
                            <Paper sx={{ p: 2 }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  mb: 2
                                }}
                              >
                                <Typography
                                  variant="h6"
                                  sx={{ fontWeight: 700 }}
                                >
                                  Learner Demographics by Race
                                </Typography>
                                <Tooltip title="Export CSV">
                                  <IconButton
                                    size="small"
                                    sx={{
                                      background:
                                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                      color: "#fff",
                                      boxShadow: 2,
                                      padding: "8px"
                                    }}
                                    onClick={() => {
                                      const rows = learnerDemographics.map(
                                        (r) => ({
                                          race: r.race,
                                          learnerCount: r.learnerCount
                                        })
                                      );
                                      const csv = toCSV(
                                        ["race", "learnerCount"],
                                        rows
                                      );
                                      downloadCSV(
                                        "learner_demographics.csv",
                                        csv
                                      );
                                    }}
                                  >
                                    <DownloadRoundedIcon fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              </Box>
                              <Box sx={{ width: "100%", height: 300 }}>
                                <MuiPieChart
                                  series={[
                                    {
                                      data: learnerDemographics.map(
                                        (item, idx) => ({
                                          id: idx,
                                          value: item.learnerCount || 0,
                                          label: item.race
                                        })
                                      ),
                                      highlightScope: {
                                        faded: "global",
                                        highlighted: "item"
                                      }
                                    }
                                  ]}
                                  height={300}
                                  margin={{ right: 200 }}
                                  slotProps={{
                                    legend: {
                                      direction: "column",
                                      position: {
                                        vertical: "middle",
                                        horizontal: "right"
                                      },
                                      padding: 0
                                    }
                                  }}
                                />
                              </Box>
                            </Paper>
                          </Grid>
                        )}

                      {/* Engagement by Province Chart */}
                      {engagementByProvince &&
                        engagementByProvince.length > 0 && (
                          <Grid item xs={12} md={6}>
                            <Paper sx={{ p: 2 }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  mb: 2
                                }}
                              >
                                <Typography
                                  variant="h6"
                                  sx={{ fontWeight: 700 }}
                                >
                                  Applications by Province
                                </Typography>
                                <Tooltip title="Export CSV">
                                  <IconButton
                                    size="small"
                                    sx={{
                                      background:
                                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                      color: "#fff",
                                      boxShadow: 2,
                                      padding: "8px"
                                    }}
                                    onClick={() => {
                                      const csv = toCSV(
                                        ["province", "applicationCount"],
                                        engagementByProvince
                                      );
                                      downloadCSV(
                                        "applications_by_province.csv",
                                        csv
                                      );
                                    }}
                                  >
                                    <DownloadRoundedIcon fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                              </Box>
                              <Box sx={{ height: 300 }}>
                                <MuiBarChart
                                  xAxis={[
                                    {
                                      scaleType: "band",
                                      data: engagementByProvince.map(
                                        (item) => item.province
                                      )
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
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                mb: 2
                              }}
                            >
                              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                Window Performance
                              </Typography>
                              <Tooltip title="Export CSV">
                                <IconButton
                                  size="small"
                                  sx={{
                                    background:
                                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                    color: "#fff",
                                    boxShadow: 2,
                                    padding: "8px"
                                  }}
                                  onClick={() => {
                                    const rows = windowPerformance.map((r) => ({
                                      programmeWindow: r.programmeWindow,
                                      programme: r.programme,
                                      positionsAvailable: r.positionsAvailable,
                                      totalApplications: r.totalApplications,
                                      shortlistedCount: r.shortlistedCount,
                                      rejectedCount: r.rejectedCount,
                                      fillRate: r.fillRate,
                                      closeDate: new Date(
                                        r.closeDate
                                      ).toLocaleDateString()
                                    }));
                                    const csv = toCSV(
                                      [
                                        "programmeWindow",
                                        "programme",
                                        "positionsAvailable",
                                        "totalApplications",
                                        "shortlistedCount",
                                        "rejectedCount",
                                        "fillRate",
                                        "closeDate"
                                      ],
                                      rows
                                    );
                                    downloadCSV("window_performance.csv", csv);
                                  }}
                                >
                                  <DownloadRoundedIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </Box>
                            <TableContainer>
                              <Table size="small">
                                <TableHead
                                  sx={{
                                    bgcolor: (theme) =>
                                      alpha(theme.palette.grey[100], 0.6)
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
                                      <TableCell>
                                        {row.programmeWindow}
                                      </TableCell>
                                      <TableCell sx={{ maxWidth: 200 }}>
                                        {row.programme}
                                      </TableCell>
                                      <TableCell>
                                        {row.positionsAvailable}
                                      </TableCell>
                                      <TableCell>
                                        {row.totalApplications}
                                      </TableCell>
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
                                        {new Date(
                                          row.closeDate
                                        ).toLocaleDateString()}
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </TableContainer>
                            {/* Pagination for Window Performance */}
                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "center",
                                mt: 2
                              }}
                            >
                              <Pagination
                                count={Math.ceil(
                                  (allWindowPerformance?.length || 0) / 10
                                )}
                                page={employerWindowPerformancePage + 1}
                                onChange={(event, value) =>
                                  setEmployerWindowPerformancePage(value - 1)
                                }
                                color="primary"
                              />
                            </Box>
                          </Paper>
                        </Grid>
                      )}
                    </Grid>
                  </>
                );
              })()}
            </>
          )}
        </>
      )}

      {/* Admin Reports (existing code) */}
      {userData?.userType !== "employer" && (
        <>
          {(statsError || analyticsError) && (
            <Alert severity="error" sx={{ mt: 2, mb: 2 }}>
              Failed to load statistics and analytics data.
            </Alert>
          )}
          {!stats && !statsLoading && (
            <Alert severity="info" sx={{ mt: 2, mb: 2 }}>
              No Data
            </Alert>
          )}
          {!analytics && !analyticsLoading && (
            <Alert severity="info" sx={{ mt: 2, mb: 2 }}>
              No analytics data available.
            </Alert>
          )}
          <Grid container spacing={2} sx={{ mt: 1 }}>
            {statsLoading ? (
              <>
                {[...Array(8)].map((_, idx) => (
                  <Grid key={idx} item xs={12} sm={6} md={3}>
                    <Paper sx={{ p: 2 }}>
                      <Stack direction="row" spacing={2}>
                        <Skeleton variant="circular" width={40} height={40} />
                        <Box sx={{ flex: 1 }}>
                          <Skeleton variant="text" width="60%" height={20} />
                          <Skeleton
                            variant="text"
                            width="100%"
                            height={32}
                            sx={{ mt: 1 }}
                          />
                        </Box>
                      </Stack>
                    </Paper>
                  </Grid>
                ))}
              </>
            ) : (
              kpis.map((m) => (
                <Grid key={m.label} item xs={12} sm={6} md={3}>
                  <Paper
                    sx={{
                      p: 2,
                      background: (t) =>
                        `linear-gradient(135deg, ${alpha(
                          t.palette[m.color].main,
                          0.12
                        )}, ${alpha(t.palette[m.color].main, 0.02)})`,
                      border: (t) =>
                        `1px solid ${alpha(t.palette[m.color].main, 0.2)}`
                    }}
                  >
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Avatar
                        sx={{
                          bgcolor: (t) => t.palette[m.color].main,
                          boxShadow: 2
                        }}
                      >
                        <m.icon />
                      </Avatar>
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          {m.label}
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 800 }}>
                          {m.value}
                        </Typography>
                      </Box>
                    </Stack>
                  </Paper>
                </Grid>
              ))
            )}
          </Grid>
          {analyticsLoading && (
            <>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                {[...Array(4)].map((_, idx) => (
                  <Grid key={idx} item xs={12} md={6}>
                    <Paper
                      sx={{
                        p: 2,
                        boxShadow: 1,
                        bgcolor: (t) => t.palette.background.paper,
                        border: (t) => `1px solid ${t.palette.divider}`
                      }}
                    >
                      <Skeleton
                        variant="text"
                        width="40%"
                        height={24}
                        sx={{ mb: 2 }}
                      />
                      <Skeleton variant="rectangular" height={320} />
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </>
          )}{" "}
          {!analyticsLoading && (
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <Paper
                  sx={{
                    p: 2,
                    boxShadow: 1,
                    bgcolor: (t) => t.palette.background.paper,
                    border: (t) => `1px solid ${t.palette.divider}`
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 1
                    }}
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      Applications by Programme
                    </Typography>
                    <Tooltip title="Export CSV">
                      <IconButton
                        size="small"
                        sx={{
                          backgroundImage: gradientPrimary,
                          color: "#fff",
                          boxShadow: 2,
                          "&:hover": { filter: "brightness(0.95)" }
                        }}
                        onClick={() => {
                          const csv = toCSV(
                            ["programme", "applications"],
                            applicationsByProgramme
                          );
                          downloadCSV("applications_by_programme.csv", csv);
                        }}
                      >
                        <DownloadRoundedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                  {applicationsByProgramme.length > 0 ? (
                    <MuiBarChart
                      height={320}
                      xAxis={[
                        {
                          scaleType: "band",
                          data: applicationsByProgramme.map((d) => d.programme),
                          tickLabelStyle: {
                            angle: 90,
                            fontSize: 0
                          }
                        }
                      ]}
                      series={[
                        {
                          data: applicationsByProgramme.map(
                            (d) => d.applications
                          ),
                          color: "#1976d2"
                        }
                      ]}
                    />
                  ) : (
                    <Box
                      sx={{ display: "flex", justifyContent: "center", py: 10 }}
                    >
                      <Typography color="text.secondary">No Data</Typography>
                    </Box>
                  )}
                </Paper>
              </Grid>

              <Grid item xs={12} md={6}>
                <Paper
                  sx={{
                    p: 2,
                    boxShadow: 1,
                    bgcolor: (t) => t.palette.background.paper,
                    border: (t) => `1px solid ${t.palette.divider}`
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 1
                    }}
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      Learners by Race
                    </Typography>
                    <Tooltip title="Export CSV">
                      <IconButton
                        size="small"
                        sx={{
                          backgroundImage: gradientPrimary,
                          color: "#fff",
                          boxShadow: 2,
                          "&:hover": { filter: "brightness(0.95)" }
                        }}
                        onClick={() => {
                          const rows = learnersByRace.map((r) => ({
                            race: r.label,
                            count: r.value
                          }));
                          const csv = toCSV(["race", "count"], rows);
                          downloadCSV("learners_by_race.csv", csv);
                        }}
                      >
                        <DownloadRoundedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                  {learnersByRace.length > 0 ? (
                    <MuiPieChart
                      height={320}
                      series={[
                        {
                          innerRadius: 60,
                          outerRadius: 100,
                          data: learnersByRace
                        }
                      ]}
                      slotProps={{
                        legend: {
                          direction: "row",
                          position: { vertical: "bottom", horizontal: "middle" }
                        }
                      }}
                    />
                  ) : (
                    <Box
                      sx={{ display: "flex", justifyContent: "center", py: 10 }}
                    >
                      <Typography color="text.secondary">No Data</Typography>
                    </Box>
                  )}
                </Paper>
              </Grid>

              <Grid item xs={12} md={6}>
                <Paper
                  sx={{
                    p: 2,
                    boxShadow: 1,
                    bgcolor: (t) => t.palette.background.paper,
                    border: (t) => `1px solid ${t.palette.divider}`
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 1
                    }}
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      Learners by Province
                    </Typography>
                    <Tooltip title="Export CSV">
                      <IconButton
                        size="small"
                        sx={{
                          backgroundImage: gradientPrimary,
                          color: "#fff",
                          boxShadow: 2,
                          "&:hover": { filter: "brightness(0.95)" }
                        }}
                        onClick={() => {
                          const csv = toCSV(
                            ["province", "count"],
                            learnersByProvince
                          );
                          downloadCSV("learners_by_province.csv", csv);
                        }}
                      >
                        <DownloadRoundedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                  {learnersByProvince.length > 0 ? (
                    <MuiBarChart
                      height={320}
                      layout="horizontal"
                      yAxis={[
                        {
                          scaleType: "band",
                          data: learnersByProvinceWithAbbrev.map(
                            (d) => d.provinceAbbrev
                          )
                        }
                      ]}
                      series={[
                        {
                          data: learnersByProvinceWithAbbrev.map((d) => d.count)
                        }
                      ]}
                    />
                  ) : (
                    <Box
                      sx={{ display: "flex", justifyContent: "center", py: 10 }}
                    >
                      <Typography color="text.secondary">No Data</Typography>
                    </Box>
                  )}
                </Paper>
              </Grid>

              <Grid item xs={12} md={6}>
                <Paper
                  sx={{
                    p: 2,
                    boxShadow: 1,
                    bgcolor: (t) => t.palette.background.paper,
                    border: (t) => `1px solid ${t.palette.divider}`
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 1
                    }}
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      Programme Interests
                    </Typography>
                    <Tooltip title="Export CSV">
                      <IconButton
                        size="small"
                        sx={{
                          backgroundImage: gradientPrimary,
                          color: "#fff",
                          boxShadow: 2,
                          "&:hover": { filter: "brightness(0.95)" }
                        }}
                        onClick={() => {
                          const csv = toCSV(
                            ["programme", "count"],
                            interestsByProgramme
                          );
                          downloadCSV("programme_interest.csv", csv);
                        }}
                      >
                        <DownloadRoundedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                  {interestsByProgramme.length > 0 ? (
                    <MuiLineChart
                      height={320}
                      xAxis={[
                        {
                          scaleType: "point",
                          data: interestsByProgramme.map((d) => d.programme),
                          tickLabelStyle: {
                            fontSize: 0
                          }
                        }
                      ]}
                      series={[
                        { data: interestsByProgramme.map((d) => d.count) }
                      ]}
                    />
                  ) : (
                    <Box
                      sx={{ display: "flex", justifyContent: "center", py: 10 }}
                    >
                      <Typography color="text.secondary">No Data</Typography>
                    </Box>
                  )}
                </Paper>
              </Grid>
            </Grid>
          )}
          {/* Data Tables Section */}
          {userData?.userType !== "employer" && (
            <Grid container spacing={2} sx={{ mb: 3, mt: 3 }}>
              <Grid item xs={12}>
                <Paper
                  sx={{
                    p: 2,
                    boxShadow: 1,
                    bgcolor: (t) => t.palette.background.paper,
                    border: (t) => `1px solid ${t.palette.divider}`
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 2
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Audit Logs
                    </Typography>
                    <Tooltip title="Export CSV">
                      <IconButton
                        size="small"
                        sx={{
                          backgroundImage: gradientPrimary,
                          color: "#fff",
                          boxShadow: 2,
                          "&:hover": { filter: "brightness(0.95)" }
                        }}
                        onClick={async () => {
                          setExportLoading(true);
                          setExportProgress(0);
                          try {
                            const resp = await ApiQueries.exportAuditLogs(
                              {
                                search: auditQuery,
                                startDate: auditDateFrom,
                                endDate: auditDateTo
                              },
                              (progressEvent) => {
                                try {
                                  const total =
                                    progressEvent?.total ||
                                    (progressEvent?.lengthComputable &&
                                      progressEvent.total);
                                  const loaded = progressEvent?.loaded || 0;
                                  if (total && total > 0) {
                                    const pct = Math.round(
                                      (loaded / total) * 100
                                    );
                                    setExportProgress(pct);
                                  } else {
                                    setExportProgress(0);
                                  }
                                } catch (pe) {
                                  // ignore progress calculation errors
                                }
                              }
                            );

                            const exported =
                              resp?.auditLogs?.auditLogs ||
                              resp?.auditLogs ||
                              [];

                            // Prepare workbook data for Excel export
                            const exportedRows = exported.map((r) => ({
                              ID: r?.id ?? "",
                              UserID: r?.userId ?? r?.user?.id ?? "",
                              UserEmail: r?.userEmail ?? r?.user?.email ?? "",
                              FirstName:
                                r?.userFirstName ?? r?.user?.firstName ?? "",
                              LastName:
                                r?.userLastName ?? r?.user?.lastName ?? "",
                              EventType: r?.eventType ?? "",
                              EventStatus: r?.eventStatus ?? "",
                              Metadata:
                                typeof r?.metadata === "object" && r?.metadata
                                  ? JSON.stringify(r.metadata)
                                  : (r?.metadata ?? r?.meta ?? ""),
                              Message: r?.eventMessage ?? r?.message ?? "",
                              IP: r?.ipAddress ?? "",
                              UserAgent: r?.userAgent ?? "",
                              DeviceType: r?.deviceType ?? "",
                              DeviceVendor: r?.deviceVendor ?? "",
                              DeviceModel: r?.deviceModel ?? "",
                              OS: r?.os ?? "",
                              OSVersion: r?.osVersion ?? "",
                              Browser: r?.browser ?? "",
                              BrowserVersion: r?.browserVersion ?? "",
                              Platform: r?.platform ?? "",
                              AppVersion: r?.appVersion ?? "",
                              DeviceId: r?.deviceId ?? "",
                              Timezone: r?.timezone ?? "",
                              Status: r?.status ?? "",
                              EventAt:
                                r?.eventAt ??
                                r?.eventAtRaw ??
                                r?.dateCreated ??
                                "",
                              DateCreated: r?.dateCreated ?? "",
                              DateUpdated: r?.dateUpdated ?? ""
                            }));

                            if (!exportedRows || exportedRows.length === 0) {
                              alert("No data to export");
                            } else {
                              setExportProgress(40);

                              const worksheet =
                                XLSX.utils.json_to_sheet(exportedRows);

                              // Set reasonable column widths
                              const cols = Object.keys(
                                exportedRows[0] || {}
                              ).map((k) => ({
                                wch: Math.max(12, Math.min(40, k.length + 8))
                              }));
                              worksheet["!cols"] = cols;

                              // Wrap text for all cells
                              const range = worksheet["!ref"]
                                ? XLSX.utils.decode_range(worksheet["!ref"])
                                : null;
                              if (range) {
                                for (let R = range.s.r; R <= range.e.r; ++R) {
                                  for (let C = range.s.c; C <= range.e.c; ++C) {
                                    const cellAddress = XLSX.utils.encode_cell({
                                      r: R,
                                      c: C
                                    });
                                    if (!worksheet[cellAddress]) continue;
                                    if (!worksheet[cellAddress].s)
                                      worksheet[cellAddress].s = {};
                                    worksheet[cellAddress].s.alignment = {
                                      wrapText: true,
                                      vertical: "top"
                                    };
                                  }
                                }
                              }

                              // Set row heights
                              if (!worksheet["!rows"]) worksheet["!rows"] = [];
                              for (let i = 0; i <= exportedRows.length; i++)
                                worksheet["!rows"][i] = { hpt: 24 };

                              setExportProgress(75);
                              const workbook = XLSX.utils.book_new();
                              XLSX.utils.book_append_sheet(
                                workbook,
                                worksheet,
                                "AuditLogs"
                              );
                              const timestamp = new Date()
                                .toISOString()
                                .split("T")[0];
                              setExportProgress(90);
                              XLSX.writeFile(
                                workbook,
                                `audit-logs-export-${timestamp}.xlsx`
                              );
                              setExportProgress(100);
                            }
                          } catch (e) {
                            console.error("Export audit logs failed", e);
                          } finally {
                            setExportLoading(false);
                            setExportProgress(0);
                          }
                        }}
                      >
                        <DownloadRoundedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>

                  {auditLoading ? (
                    <Box
                      sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                    >
                      {[...Array(6)].map((_, idx) => (
                        <Skeleton key={idx} variant="rectangular" height={48} />
                      ))}
                    </Box>
                  ) : auditError ? (
                    <Alert severity="error">Failed to load audit logs.</Alert>
                  ) : (
                    <>
                      <Grid container spacing={1} sx={{ mb: 2 }}>
                        <Grid item xs={12} md={7}>
                          <TextField
                            fullWidth
                            size="medium"
                            label="Search"
                            value={auditSearchInput}
                            onChange={(e) =>
                              setAuditSearchInput(e.target.value)
                            }
                          />
                        </Grid>
                        <Grid item xs={6} md={2}>
                          <TextField
                            fullWidth
                            size="medium"
                            label="From"
                            type="date"
                            InputLabelProps={{ shrink: true }}
                            value={auditDateFrom}
                            onChange={(e) => setAuditDateFrom(e.target.value)}
                          />
                        </Grid>
                        <Grid item xs={6} md={2}>
                          <TextField
                            fullWidth
                            size="medium"
                            label="To"
                            type="date"
                            InputLabelProps={{ shrink: true }}
                            value={auditDateTo}
                            onChange={(e) => setAuditDateTo(e.target.value)}
                          />
                        </Grid>
                        <Grid
                          item
                          xs={12}
                          md={1}
                          sx={{ display: "flex", alignItems: "center" }}
                        >
                          <Button
                            fullWidth
                            size="small"
                            onClick={() => {
                              setAuditDateFrom("");
                              setAuditDateTo("");
                              setAuditQuery("");
                              setAuditSearchInput("");
                            }}
                          >
                            Clear
                          </Button>
                        </Grid>
                      </Grid>
                      <Box sx={{ height: 460, width: "100%" }}>
                        <DataGrid
                          rows={auditRows}
                          columns={auditColumns}
                          density="compact"
                          paginationMode="server"
                          paginationModel={{
                            pageSize: 10,
                            page: auditPage - 1
                          }}
                          onPaginationModelChange={(newModel) =>
                            setAuditPage(newModel.page + 1)
                          }
                          rowCount={auditTotal}
                          pageSizeOptions={[10]}
                          disableRowSelectionOnClick
                          sx={{
                            "& .MuiDataGrid-root": { borderRadius: "8px" }
                          }}
                        />
                      </Box>
                      <Backdrop
                        sx={{
                          color: "#fff",
                          zIndex: (t) => t.zIndex.drawer + 1000
                        }}
                        open={exportLoading}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: 2
                          }}
                        >
                          {exportProgress > 0 ? (
                            <CircularProgress
                              variant="determinate"
                              value={exportProgress}
                            />
                          ) : (
                            <CircularProgress />
                          )}
                          <Typography>
                            {exportProgress > 0
                              ? `Exporting... ${exportProgress}%`
                              : "Exporting audit logs..."}
                          </Typography>
                        </Box>
                      </Backdrop>
                    </>
                  )}
                </Paper>
              </Grid>
            </Grid>
          )}
          <Typography variant="h5" sx={{ fontWeight: 800, mt: 6, mb: 2 }}>
            Programmes & Windows
          </Typography>
          <Grid container spacing={2} sx={{ mb: 4 }}>
            {/* Programmes Table */}
            <Grid item xs={12}>
              <Paper
                sx={{
                  p: 2,
                  boxShadow: 1,
                  bgcolor: (t) => t.palette.background.paper,
                  border: (t) => `1px solid ${t.palette.divider}`
                }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                  Programmes
                </Typography>
                {programmesLoading ? (
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                  >
                    {[...Array(5)].map((_, idx) => (
                      <Skeleton key={idx} variant="rectangular" height={48} />
                    ))}
                  </Box>
                ) : (
                  <>
                    <Box sx={{ height: 460, width: "100%" }}>
                      <DataGrid
                        rows={displayedProgrammesRows}
                        columns={programmeColumns}
                        density="compact"
                        paginationMode="server"
                        paginationModel={{
                          pageSize: 10,
                          page: programmesPage - 1
                        }}
                        onPaginationModelChange={(newModel) =>
                          setProgrammesPage(newModel.page + 1)
                        }
                        rowCount={programmesTotal}
                        pageSizeOptions={[10]}
                        disableRowSelectionOnClick
                        sx={{
                          "& .MuiDataGrid-root": {
                            borderRadius: "8px"
                          }
                        }}
                      />
                    </Box>
                  </>
                )}
              </Paper>
            </Grid>

            {/* Programme Windows Table */}
            <Grid item xs={12}>
              <Paper
                sx={{
                  p: 2,
                  boxShadow: 1,
                  bgcolor: (t) => t.palette.background.paper,
                  border: (t) => `1px solid ${t.palette.divider}`
                }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                  Programme Windows
                </Typography>
                {windowsLoading ? (
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                  >
                    {[...Array(5)].map((_, idx) => (
                      <Skeleton key={idx} variant="rectangular" height={48} />
                    ))}
                  </Box>
                ) : (
                  <>
                    <Box sx={{ height: 460, width: "100%" }}>
                      <DataGrid
                        rows={displayedWindowsRows}
                        columns={windowColumns}
                        density="compact"
                        paginationMode="server"
                        paginationModel={{
                          pageSize: 10,
                          page: windowsPage - 1
                        }}
                        onPaginationModelChange={(newModel) =>
                          setWindowsPage(newModel.page + 1)
                        }
                        rowCount={windowsTotal}
                        pageSizeOptions={[10]}
                        disableRowSelectionOnClick
                        sx={{
                          "& .MuiDataGrid-root": {
                            borderRadius: "8px"
                          }
                        }}
                      />
                    </Box>
                  </>
                )}
              </Paper>
            </Grid>
          </Grid>
        </>
      )}
    </Box>
  );
};

export default Reports;
