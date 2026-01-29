import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  IconButton,
  LinearProgress,
  Stack,
  Typography,
  Card,
  CardContent,
  Grid,
  Avatar,
  TextField,
  InputAdornment,
  Backdrop,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { GridToolbar } from "@mui/x-data-grid";
import { useQuery } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import CustomDataGrid from "../../components/customization/CustomDataGrid";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";
import PeopleIcon from "@mui/icons-material/People";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import SearchIcon from "@mui/icons-material/Search";

const Learners = () => {
  const [rows, setRows] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 15
  });
  const [exportProgress, setExportProgress] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const navigate = useNavigate();

  // Fetch learner statistics
  const { data: statsData } = useQuery({
    queryKey: ["learnerStats"],
    queryFn: ApiQueries.getLearnerStats
  });

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
      setPaginationModel((prev) => ({ ...prev, page: 0 })); // Reset to page 1 on search
    }, 1200);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const handlePaginationModelChange = (newModel) => {
    console.log("Pagination model change requested:", newModel);
    setPaginationModel(newModel);
  };

  const handleExport = async () => {
    try {
      setIsExporting(true);
      setExportProgress(0);

      // Simulate progress during API request
      const progressInterval = setInterval(() => {
        setExportProgress((prev) => {
          if (prev < 40) {
            return prev + Math.random() * 15;
          }
          return prev;
        });
      }, 200);

      const response = await ApiQueries.exportLearners(debouncedSearch);
      clearInterval(progressInterval);
      setExportProgress(40);
      await new Promise((resolve) => setTimeout(resolve, 100));

      const students = response?.students?.students || [];

      if (students.length === 0) {
        alert("No data to export");
        setIsExporting(false);
        setExportProgress(0);
        return;
      }
      setExportProgress(50);
      await new Promise((resolve) => setTimeout(resolve, 100));

      const exportData = students.map((student) => ({
        "ID/Passport":
          student?.studentInformation?.identificationNumber ||
          student?.studentInformation?.passportNumber ||
          "N/A",
        "First Name": student?.firstName || "",
        "Last Name": student?.lastName || "",
        Email: student?.email || "",
        "Mobile Number": student?.studentInformation?.mobileNumber || "",
        Race: student?.studentInformation?.race || "",
        "Career Status": student?.studentInformation?.careerStatus || "",
        Disability: student?.studentInformation?.disbility ? "Yes" : "No",
        Address: [
          student?.studentAddress?.streetNumber,
          student?.studentAddress?.streetName,
          student?.studentAddress?.suburb,
          student?.studentAddress?.city,
          student?.studentAddress?.province,
          student?.studentAddress?.postalCode
        ]
          .filter(Boolean)
          .join(", "),
        "Basic Education": student?.basicEducation?.grade || "",
        Subjects: student?.basicEducation?.subjects || "",
        "Tertiary Education":
          student?.tertiaryEducation
            ?.filter(Boolean)
            .map(
              (edu) =>
                `${edu?.educationLevel || ""} - ${edu?.fieldOfStudy || ""}`
            )
            .join("\n") || "",
        Skills:
          student?.skills
            ?.filter(Boolean)
            .map(
              (skill) => `${skill?.skill || ""} (${skill?.skillLevel || ""})`
            )
            .join("\n") || "",
        Programmes:
          student?.studentProgrammes
            ?.filter(Boolean)
            .map((prog) => prog?.programmes?.title || "")
            .filter(Boolean)
            .join("\n") || "",
        Certificates:
          student?.certificates
            ?.filter(Boolean)
            .map((cert) => `${cert?.course || ""} (${cert?.year || ""})`)
            .join("\n") || "",
        "Profile Progress": `${student?.profileProgress || 0}%`,
        Status: student?.status || "",
        "Date Created": student?.dateCreated
          ? new Date(student.dateCreated).toLocaleDateString()
          : ""
      }));

      setExportProgress(60);
      await new Promise((resolve) => setTimeout(resolve, 100));
      const worksheet = XLSX.utils.json_to_sheet(exportData);

      // Set column widths
      const columnWidths = [
        { wch: 20 }, // ID/Passport
        { wch: 15 }, // First Name
        { wch: 15 }, // Last Name
        { wch: 30 }, // Email
        { wch: 15 }, // Mobile
        { wch: 12 }, // Race
        { wch: 18 }, // Career Status
        { wch: 12 }, // Disability
        { wch: 50 }, // Address
        { wch: 15 }, // Basic Education
        { wch: 40 }, // Subjects
        { wch: 35 }, // Tertiary Education
        { wch: 30 }, // Skills
        { wch: 30 }, // Programmes
        { wch: 30 }, // Certificates
        { wch: 15 }, // Profile Progress
        { wch: 12 }, // Status
        { wch: 15 } // Date Created
      ];
      worksheet["!cols"] = columnWidths;

      // Set row height and text wrapping
      const range = XLSX.utils.decode_range(worksheet["!ref"]);
      for (let R = range.s.r; R <= range.e.r; ++R) {
        for (let C = range.s.c; C <= range.e.c; ++C) {
          const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
          if (!worksheet[cellAddress]) continue;
          if (!worksheet[cellAddress].s) worksheet[cellAddress].s = {};
          worksheet[cellAddress].s.alignment = {
            wrapText: true,
            vertical: "top"
          };
        }
      }

      setExportProgress(75);
      await new Promise((resolve) => setTimeout(resolve, 100));
      if (!worksheet["!rows"]) worksheet["!rows"] = [];
      for (let i = 0; i <= students.length; i++) {
        worksheet["!rows"][i] = { hpt: 35 };
      }

      setExportProgress(85);
      await new Promise((resolve) => setTimeout(resolve, 100));
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Learners");

      const timestamp = new Date().toISOString().split("T")[0];
      setExportProgress(95);
      await new Promise((resolve) => setTimeout(resolve, 100));
      XLSX.writeFile(workbook, `learners-export-${timestamp}.xlsx`);
      setExportProgress(100);
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress(0);
      }, 500);
    } catch (error) {
      console.error("Export error:", error);
      alert("Failed to export data");
      setIsExporting(false);
      setExportProgress(0);
    }
  };

  const { isLoading, data, isFetching } = useQuery({
    queryKey: ["students", paginationModel.page, debouncedSearch],
    queryFn: () => {
      return ApiQueries.getAllStudents(
        paginationModel.page + 1,
        debouncedSearch
      );
    },
    enabled: true,
    keepPreviousData: false,
    staleTime: 0,
    cacheTime: 0
  });

  function renderActionButtons(params) {
    return (
      <Stack
        direction="row"
        spacing={1}
        justifyContent="center"
        alignItems="center"
      >
        <IconButton
          onClick={() => {
            navigate(`/learnerDetails/${params.row.id}`, {
              state: { learner: params.row }
            });
          }}
        >
          <VisibilityIcon color="info" />
        </IconButton>
        <IconButton>
          <DeleteForeverIcon color="error" />
        </IconButton>
      </Stack>
    );
  }

  const columns = [
    {
      field: "identificationNumber",
      headerName: "ID/Passport Number",
      flex: 1,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "lastName",
      headerName: "Last Name",
      flex: 1,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "race",
      headerName: "Race",
      flex: 0.7,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "studentProgrammes",
      headerName: "Learner Interest",
      flex: 1.2,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => (
        <Typography sx={{ textWrap: "wrap", fontSize: 11 }}>
          {params.row.studentProgrammes || "-"}
        </Typography>
      )
    },
    {
      field: "studentAddress",
      headerName: "Address",
      flex: 1,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => (
        <Stack height="100%" justifyContent="center">
          <Typography sx={{ textWrap: "wrap", fontSize: 11 }}>
            {Object.values(params?.row?.studentAddress || {}).join(" ")}
          </Typography>
        </Stack>
      )
    },
    {
      field: "actions",
      headerName: "Action",
      flex: 1.5,
      minWidth: 100,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => renderActionButtons(params)
    }
  ];

  useEffect(() => {
    console.log("Data updated:", data);
    if (data && Array.isArray(data.students?.students)) {
      const mappedRows = data.students.students.map((student) => ({
        id: student.id || student._id,
        ...student,
        ...student.studentInformation,
        ...student?.studentAddress,
        basicEducation:
          student?.basicEducation &&
          Object.values(student?.basicEducation).join(" "),
        tertiaryEducation:
          student?.tertiaryEducation &&
          student?.tertiaryEducation
            .filter(Boolean)
            .map((edu) => Object.values(edu || {}).join(" "))
            .join(", "),
        studentProgrammes:
          student?.studentProgrammes &&
          student?.studentProgrammes
            .filter(Boolean)
            .map((programe) =>
              programe?.programmes
                ? Object.values(programe.programmes).join(" ")
                : ""
            )
            .filter(Boolean)
            .join(", ")
      }));
      console.log("Mapped rows:", mappedRows.length, "rows");
      setRows(mappedRows);
    }
  }, [data]);

  // Statistics data from API
  const raceBreakdown = statsData?.stats?.raceBreakdown || {};
  const stats = [
    {
      label: "Total Learners",
      value: statsData?.stats?.totalLearners || 0,
      icon: PeopleIcon,
      color: "#1976d2"
    },
    {
      label: "Black",
      value: raceBreakdown.Black || 0,
      icon: PeopleIcon,
      color: "#388e3c"
    },
    {
      label: "White",
      value: raceBreakdown.White || 0,
      icon: PeopleIcon,
      color: "#2196f3"
    },
    {
      label: "Coloured",
      value: raceBreakdown.Coloured || 0,
      icon: PeopleIcon,
      color: "#f57c00"
    },
    {
      label: "Indian",
      value: raceBreakdown.Indian || 0,
      icon: PeopleIcon,
      color: "#7b1fa2"
    },
    {
      label: "Not Specified",
      value: raceBreakdown.NotSpecified || 0,
      icon: PeopleIcon,
      color: "#9c27b0"
    }
  ];

  return (
    <Box sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
      <Backdrop
        sx={{
          color: "#fff",
          zIndex: (theme) => theme.zIndex.drawer + 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          background: "rgba(0, 0, 0, 0.7)",
          width: "100%"
        }}
        open={isExporting}
      >
        <Box sx={{ width: "40%", maxWidth: 400 }}>
          <LinearProgress
            variant="determinate"
            value={exportProgress}
            sx={{
              height: 8,
              borderRadius: 4,
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              "& .MuiLinearProgress-bar": {
                borderRadius: 4,
                background: "linear-gradient(135deg, #163683 30%, #1ccaff 100%)"
              }
            }}
          />
        </Box>
        <Typography variant="h6" sx={{ color: "#fff", fontWeight: 600 }}>
          Exporting... {exportProgress}%
        </Typography>
      </Backdrop>
      <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
        Learners
      </Typography>
      {/* Stats Section */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={2} key={index}>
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

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ mt: 2, mb: 4, width: "100%" }}
        alignItems="center"
      >
        <TextField
          fullWidth
          placeholder="Search learners by name, email, or identification number..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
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
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            onClick={handleExport}
            sx={{
              background: "linear-gradient(135deg, #163683 30%, #1ccaff 100%)",
              "&:hover": {
                background: "linear-gradient(135deg, #163683 30%, #1ccaff 100%)"
              },
              color: "#fff"
            }}
          >
            Export to Excel
          </Button>
        </Box>
      </Stack>

      <Stack spacing={2}>
        {isLoading || isFetching ? (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                  {columns.map((column) => (
                    <TableCell
                      key={column.field}
                      align="center"
                      sx={{ fontWeight: 600, padding: "16px" }}
                    >
                      <Skeleton variant="text" width="80%" />
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {Array.from({ length: 15 }).map((_, rowIndex) => (
                  <TableRow key={rowIndex} hover>
                    {columns.map((column) => (
                      <TableCell
                        key={column.field}
                        align="center"
                        sx={{ padding: "16px" }}
                      >
                        <Skeleton variant="text" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <CustomDataGrid
            rows={rows}
            columns={columns}
            paginationModel={paginationModel}
            onPaginationModelChange={handlePaginationModelChange}
            rowCount={data?.students?.pagination?.total || 0}
            paginationMode="server"
            pageSizeOptions={[15]}
            disableSelectionOnClick
            loading={isLoading || isFetching}
            autoHeight
            slots={{ toolbar: GridToolbar }}
            slotProps={{
              toolbar: {
                showQuickFilter: true,
                quickFilterProps: {
                  value: searchInput,
                  onChange: (event) => setSearchInput(event.target.value),
                  placeholder: "Search all learners...",
                  debounceMs: 1200
                }
              }
            }}
          />
        )}
      </Stack>
    </Box>
  );
};

export default Learners;
