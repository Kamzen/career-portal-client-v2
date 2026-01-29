import React, { useState, useMemo, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Stack,
  Chip,
  Button,
  TextField,
  InputAdornment,
  IconButton,
  Tooltip,
  Avatar,
  Grid,
  Paper,
  CircularProgress,
  Alert,
  Backdrop
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import * as XLSX from "xlsx";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SearchIcon from "@mui/icons-material/Search";
import DownloadIcon from "@mui/icons-material/Download";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import PendingOutlinedIcon from "@mui/icons-material/PendingOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CustomDataGrid from "../../components/customization/CustomDataGrid";
import ApiQueries from "../../apiQuries";

const ViewApplications = () => {
  const { windowId } = useParams();
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 15
  });
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  // Debounce search input to avoid refetching on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 1200);

    return () => clearTimeout(timer);
  }, [searchInput]);

  // Fetch applications from API (server-side search)
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["programmeWindowApplications", windowId, debouncedSearch],
    queryFn: () =>
      ApiQueries.getProgrammeWindowApplications(windowId, debouncedSearch),
    enabled: !!windowId
  });

  const applications = useMemo(() => {
    return data?.applications?.applications || [];
  }, [data?.applications?.applications]);

  const statistics = data?.applications?.statistics || {
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0
  };
  const programmeWindow = data?.applications?.programmeWindow || {
    id: windowId,
    programmeWindowName: "Programme Applications"
  };

  const filteredApplications = useMemo(() => {
    let filtered = applications;

    // Filter by status (search handled server-side)
    if (statusFilter !== "All") {
      filtered = filtered.filter((app) => {
        const status = app.applicationStatus?.toLowerCase();
        return status === statusFilter.toLowerCase();
      });
    }

    return filtered;
  }, [applications, statusFilter]);

  const stats = [
    {
      label: "Total Applications",
      value: statistics.total,
      icon: PeopleOutlineIcon,
      color: "#1976d2"
    },
    {
      label: "Approved",
      value: statistics.approved,
      icon: CheckCircleOutlineIcon,
      color: "#2e7d32"
    },
    {
      label: "Pending",
      value: statistics.pending,
      icon: PendingOutlinedIcon,
      color: "#ed6c02"
    },
    {
      label: "Rejected",
      value: statistics.rejected,
      icon: CancelOutlinedIcon,
      color: "#d32f2f"
    }
  ];

  const getStatusColor = (status) => {
    const normalizedStatus = status?.toLowerCase();
    switch (normalizedStatus) {
      case "approved":
        return "success";
      case "pending":
        return "warning";
      case "rejected":
        return "error";
      default:
        return "default";
    }
  };
  const handleExport = async () => {
    try {
      setIsExporting(true);
      setExportProgress(0);

      // Simulate progress during API request
      const progressInterval = setInterval(() => {
        setExportProgress((prev) => {
          if (prev < 30) {
            return prev + Math.random() * 10;
          }
          return prev;
        });
      }, 200);

      // Call server endpoint to get export data
      const response = await ApiQueries.exportProgrammeWindowApplications(
        windowId,
        debouncedSearch
      );

      clearInterval(progressInterval);
      setExportProgress(30);
      await new Promise((resolve) => setTimeout(resolve, 100));

      // Parse the JSON response
      const jsonResponse =
        response instanceof Blob ? JSON.parse(await response.text()) : response;

      const applicationsData = jsonResponse.applications?.applications || [];

      if (applicationsData.length === 0) {
        alert("No data to export");
        setIsExporting(false);
        setExportProgress(0);
        return;
      }

      setExportProgress(40);
      await new Promise((resolve) => setTimeout(resolve, 100));

      // Format data for Excel export
      const exportData = applicationsData.map((app) => {
        // Format basic subjects
        const basicSubjects = (app.education?.basic?.subjects || [])
          .map((s) => `${s.name}: ${s.percentage}%`)
          .join("\n");

        // Format tertiary education
        const tertiaryEdu = (app.education?.tertiary || [])
          .map(
            (edu) =>
              `${edu.institution} - ${edu.fieldOfStudy} (${edu.startYear}-${edu.endYear}) - ${edu.status}`
          )
          .join("\n");

        // Format learner documents
        const learnerDocs = (app.learnerDocuments || [])
          .map((doc) => doc.documentName)
          .join("\n");

        // Format application documents with download links
        const appDocs = (app.applicationDocumentLinks || [])
          .map(
            (doc) => `${doc.documentName}\nLink: ${doc.downloadUrl || "N/A"}`
          )
          .join("\n---\n");

        // Format answers
        const answers = (app.answers || [])
          .map((ans) => ans.answerText)
          .join("\n");

        return {
          "Programme Window": app.programmeWindowName || "N/A",
          "ID/Passport":
            app.learner?.studentInformation?.identificationNumber ||
            app.learner?.studentInformation?.passportNumber ||
            "N/A",
          "Full Name": `${app.learner?.firstName || ""} ${
            app.learner?.lastName || ""
          }`.trim(),
          Email: app.learner?.email || "N/A",
          Phone: app.learner?.studentInformation?.mobileNumber || "N/A",
          "Career Status":
            app.learner?.studentInformation?.careerStatus || "N/A",
          Race: app.learner?.studentInformation?.race || "N/A",
          Address: (() => {
            const addr = app.learner?.studentAddress || {};
            const parts = [
              addr.streetNumber,
              addr.streetName,
              addr.suburb,
              addr.city,
              addr.province,
              addr.postalCode
            ].filter(Boolean);
            return parts.join(", ") || "N/A";
          })(),
          "Basic Education": `${
            app.education?.basic?.school || "N/A"
          } - Grade ${app.education?.basic?.grade || "N/A"}`,
          "Basic Subjects": basicSubjects || "N/A",
          "Tertiary Education": tertiaryEdu || "N/A",
          "Application Answers": answers || "N/A",
          "Learner Documents": learnerDocs || "N/A",
          "Application Documents": appDocs || "N/A",
          "Applied Date": new Date(app.dateCreated).toLocaleDateString(),
          "Reviewed Date": app.reviewedAt
            ? new Date(app.reviewedAt).toLocaleDateString()
            : "N/A",
          "Review Comments": app.reviewComments || "N/A",
          Status: app.applicationStatus || "Unknown"
        };
      });

      setExportProgress(60);
      await new Promise((resolve) => setTimeout(resolve, 100));

      // Create workbook
      const worksheet = XLSX.utils.json_to_sheet(exportData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Applications");

      // Apply text wrapping and styling
      const range = XLSX.utils.decode_range(worksheet["!ref"] || "A1");
      for (let row = range.s.r; row <= range.e.r; row++) {
        for (let col = range.s.c; col <= range.e.c; col++) {
          const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
          if (!worksheet[cellAddress]) continue;
          worksheet[cellAddress].alignment = {
            wrapText: true,
            vertical: "top"
          };
        }
      }

      // Set column widths
      worksheet["!cols"] = [
        { wch: 20 },
        { wch: 18 },
        { wch: 25 },
        { wch: 28 },
        { wch: 15 },
        { wch: 30 },
        { wch: 12 },
        { wch: 40 },
        { wch: 25 },
        { wch: 35 },
        { wch: 35 },
        { wch: 30 },
        { wch: 30 },
        { wch: 20 },
        { wch: 20 },
        { wch: 25 },
        { wch: 15 }
      ];

      // Set row height
      worksheet["!rows"] = Array(exportData.length + 1).fill({ hpt: 35 });

      setExportProgress(85);
      await new Promise((resolve) => setTimeout(resolve, 100));

      // Generate filename
      const timestamp = new Date().toISOString().split("T")[0];
      const filename = `applications-${
        jsonResponse.applications?.programmeWindow?.id || windowId || "export"
      }-${timestamp}.xlsx`;

      setExportProgress(95);
      await new Promise((resolve) => setTimeout(resolve, 100));

      // Save file
      XLSX.writeFile(workbook, filename);

      setExportProgress(100);
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress(0);
      }, 500);
    } catch (err) {
      console.error("Export failed:", err);
      alert("Failed to export applications. Please try again.");
      setIsExporting(false);
      setExportProgress(0);
    }
  };
  const columns = [
    {
      field: "idNumberPassport",
      headerName: "ID Number/Passport",
      width: 200,
      valueGetter: (params, row) => {
        const info = row.learner?.studentInformation || {};
        return (
          info.identificationNumber ||
          info.rsaId ||
          info.passportNumber ||
          "N/A"
        );
      },
      renderCell: (params) => (
        <Typography variant="body2" noWrap>
          {params.value}
        </Typography>
      )
    },
    {
      field: "fullName",
      headerName: "Full Name",
      width: 200,
      valueGetter: (params, row) =>
        `${row.learner?.firstName || ""} ${row.learner?.lastName || ""}`,
      renderCell: (params) => (
        <Stack direction="row" spacing={1} alignItems="center">
          <Avatar
            sx={{
              width: 32,
              height: 32,
              bgcolor: alpha("#1976d2", 0.1),
              color: "#1976d2",
              fontSize: "0.875rem"
            }}
          >
            {params.row.learner?.firstName?.charAt(0) || ""}
            {params.row.learner?.lastName?.charAt(0) || ""}
          </Avatar>
          <Typography variant="body2">{params.value}</Typography>
        </Stack>
      )
    },
    {
      field: "email",
      headerName: "Email",
      width: 220,
      valueGetter: (params, row) => row.learner?.email,
      renderCell: (params) => (
        <Stack
          direction="row"
          spacing={0.5}
          alignItems="center"
          sx={{ minWidth: 0 }}
        >
          <EmailOutlinedIcon fontSize="small" color="action" />
          <Tooltip title={params.value || ""}>
            <Typography
              variant="body2"
              noWrap
              sx={{ overflow: "hidden", textOverflow: "ellipsis" }}
            >
              {params.value}
            </Typography>
          </Tooltip>
        </Stack>
      )
    },
    {
      field: "phone",
      headerName: "Phone",
      width: 130,
      valueGetter: (params, row) =>
        row.learner?.studentInformation?.mobileNumber,
      renderCell: (params) => (
        <Stack direction="row" spacing={0.5} alignItems="center">
          <PhoneOutlinedIcon fontSize="small" color="action" />
          <Typography variant="body2">{params.value}</Typography>
        </Stack>
      )
    },
    {
      field: "address",
      headerName: "Address",
      width: 220,
      valueGetter: (params, row) => {
        const addr = row.studentAddress || row.learner?.studentAddress || {};
        const city = addr.city || addr.town || addr.locality;
        const province = addr.province || addr.state || addr.region;
        const cityProvince = [city, province].filter(Boolean).join(", ");
        if (cityProvince) return cityProvince;
        const fallback = [
          addr.streetNumber || addr.street_number,
          addr.streetName || addr.street_name,
          addr.suburb,
          addr.postalCode
        ]
          .filter(Boolean)
          .join(" ");
        return fallback || "N/A";
      },
      renderCell: (params) => (
        <Stack direction="row" spacing={0.5} alignItems="center">
          <LocationOnOutlinedIcon fontSize="small" color="action" />
          <Typography variant="body2" noWrap>
            {params.value}
          </Typography>
        </Stack>
      )
    },
    {
      field: "race",
      headerName: "Race",
      width: 120,
      valueGetter: (params, row) => row.learner?.studentInformation?.race,
      renderCell: (params) => (
        <Typography variant="body2">{params.value || "N/A"}</Typography>
      )
    },
    // {
    //   field: "profileProgress",
    //   headerName: "Profile Progress",
    //   width: 150,
    //   valueGetter: (params, row) => row.learner?.profileProgress || 0,
    //   renderCell: (params) => {
    //     const progressValue = Math.min(params.value, 100);
    //     return (
    //       <Box sx={{ width: "100%", pr: 1 }}>
    //         <Stack direction="row" spacing={1} alignItems="center">
    //           <Box sx={{ width: "100%", minWidth: 80 }}>
    //             <LinearProgress
    //               variant="determinate"
    //               value={progressValue}
    //               sx={{
    //                 height: 8,
    //                 borderRadius: 4,
    //                 bgcolor: alpha("#667eea", 0.1),
    //                 "& .MuiLinearProgress-bar": {
    //                   borderRadius: 4,
    //                   bgcolor:
    //                     progressValue >= 80
    //                       ? "#2e7d32"
    //                       : progressValue >= 50
    //                       ? "#ed6c02"
    //                       : "#d32f2f"
    //                 }
    //               }}
    //             />
    //           </Box>
    //           <Typography
    //             variant="caption"
    //             fontWeight={600}
    //             sx={{ minWidth: 35 }}
    //           >
    //             {progressValue}%
    //           </Typography>
    //         </Stack>
    //       </Box>
    //     );
    //   }
    // },

    {
      field: "dateCreated",
      headerName: "Applied Date",
      width: 120,
      valueFormatter: (value) => new Date(value).toLocaleDateString()
    },
    {
      field: "applicationStatus",
      headerName: "Status",
      width: 120,
      renderCell: (params) => (
        <Chip
          label={
            params.value?.charAt(0).toUpperCase() + params.value?.slice(1) ||
            "Unknown"
          }
          color={getStatusColor(params.value)}
          size="small"
          sx={{ fontWeight: 600 }}
        />
      )
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 100,
      sortable: false,
      renderCell: (params) => (
        <Tooltip title="View Details">
          <IconButton
            size="small"
            color="primary"
            onClick={() =>
              navigate(`${window.location.pathname}/${params.row.id}`)
            }
          >
            <VisibilityOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )
    }
  ];

  // Loading state
  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "background.default",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Stack alignItems="center" spacing={2}>
          <CircularProgress size={60} />
          <Typography variant="body1" color="text.secondary">
            Loading applications...
          </Typography>
        </Stack>
      </Box>
    );
  }

  // Error state
  if (isError) {
    return (
      <Box sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 6 }}>
        <Container maxWidth="xl" sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
          <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
            <IconButton
              onClick={() => navigate(-1)}
              sx={{
                bgcolor: "background.paper",
                boxShadow: 1
              }}
            >
              <ArrowBackIcon />
            </IconButton>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>
              Applications
            </Typography>
          </Stack>
          <Alert severity="error" sx={{ mt: 3 }}>
            {error?.response?.data?.message ||
              "Failed to load applications. Please try again."}
          </Alert>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 6 }}>
      <Container maxWidth="xl" sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
        {/* Header */}
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
          <IconButton
            onClick={() => navigate(-1)}
            sx={{
              bgcolor: "background.paper",
              boxShadow: 1,
              "&:hover": {
                bgcolor: "background.paper",
                transform: "translateX(-4px)"
              },
              transition: "all 0.3s"
            }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>
              Applications
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {programmeWindow.programmeWindowName || programmeWindow.title}
            </Typography>
          </Box>
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            sx={{ whiteSpace: "nowrap" }}
            onClick={() => handleExport()}
          >
            Export
          </Button>
        </Stack>

        {/* Stats Cards */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  background: (theme) =>
                    `linear-gradient(135deg, ${alpha(
                      stat.color,
                      0.05
                    )} 0%, ${alpha(stat.color, 0.02)} 100%)`,
                  border: (theme) => `1px solid ${alpha(stat.color, 0.2)}`,
                  transition: "all 0.3s",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: 4
                  }
                }}
              >
                <CardContent>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Avatar
                      sx={{
                        width: 48,
                        height: 48,
                        bgcolor: alpha(stat.color, 0.1),
                        color: stat.color
                      }}
                    >
                      <stat.icon />
                    </Avatar>
                    <Box>
                      <Typography variant="h5" sx={{ fontWeight: 800 }}>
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

        {/* Filters */}
        <Paper
          elevation={1}
          sx={{ p: 2, mb: 3, borderRadius: 2, bgcolor: "background.paper" }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            alignItems="center"
          >
            <TextField
              fullWidth
              placeholder="Search by name, email, student ID, or qualification..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                )
              }}
              sx={{ flex: 1 }}
            />
            <Stack direction="row" spacing={1}>
              {["All", "Approved", "Pending", "Rejected"].map((status) => (
                <Chip
                  key={status}
                  label={status}
                  onClick={() => {
                    setStatusFilter(status);
                    if (status === "All") {
                      setSearchInput("");
                      setDebouncedSearch("");
                    } else {
                      setSearchInput(status);
                      setDebouncedSearch(status);
                    }
                  }}
                  color={statusFilter === status ? "primary" : "default"}
                  variant={statusFilter === status ? "filled" : "outlined"}
                  sx={{ cursor: "pointer" }}
                />
              ))}
            </Stack>
          </Stack>
        </Paper>

        {/* Data Grid */}
        <Paper elevation={2} sx={{ borderRadius: 2, overflow: "hidden" }}>
          <Box sx={{ height: 600, width: "100%" }}>
            <CustomDataGrid
              rows={filteredApplications}
              columns={columns}
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
              pageSizeOptions={[15, 30, 50]}
              disableRowSelectionOnClick
            />
          </Box>
        </Paper>
      </Container>

      {/* Export Loading Backdrop with Determinate Progress */}
      <Backdrop
        sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={isExporting}
      >
        <Box sx={{ position: "relative", display: "inline-flex" }}>
          <CircularProgress
            variant="determinate"
            value={exportProgress}
            size={100}
            thickness={3}
          />
          <Box
            sx={{
              top: 0,
              left: 0,
              bottom: 0,
              right: 0,
              position: "absolute",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1
            }}
          >
            <Typography variant="h6" component="div" color="white">
              {`${Math.round(exportProgress)}%`}
            </Typography>
            <Typography variant="body2" component="div" color="white">
              Exporting applications...
            </Typography>
          </Box>
        </Box>
      </Backdrop>
    </Box>
  );
};

export default ViewApplications;
