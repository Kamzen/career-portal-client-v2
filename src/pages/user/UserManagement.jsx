import React, { useState, useEffect } from "react";
import {
  Box,
  Stack,
  Typography,
  TextField,
  InputAdornment,
  Button,
  Chip,
  Backdrop,
  CircularProgress,
  IconButton,
  Tooltip
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";
import BlockIcon from "@mui/icons-material/Block";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CustomDataGrid from "../../components/customization/CustomDataGrid";
import { gradientPrimary } from "../../theme";
import AddEditAdminModal from "../../components/modals/user/AddEditAdminModal";
import AddEditEmployerModal from "../../components/modals/AddEditEmployerModal";
import DeactivateEmployerModal from "../../components/modals/DeactivateEmployerModal";
import AlertPopup from "../../components/AlertPopup";
import { useQuery, useMutation } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import * as XLSX from "xlsx";
import { useNavigate } from "react-router-dom";

const UserManagement = () => {
  const navigate = useNavigate();
  const [adminQuery, setAdminQuery] = useState("");
  const [adminPagination, setAdminPagination] = useState({
    page: 0,
    pageSize: 10
  });
  const [employerUserQuery, setEmployerUserQuery] = useState("");
  const [debouncedEmployerQuery, setDebouncedEmployerQuery] = useState("");
  const [employerUserPagination, setEmployerUserPagination] = useState({
    page: 0,
    pageSize: 10
  });
  const [studentQuery, setStudentQuery] = useState("");
  const [debouncedStudentQuery, setDebouncedStudentQuery] = useState("");
  const [studentPagination, setStudentPagination] = useState({
    page: 0,
    pageSize: 10
  });

  // Export progress states
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  // filter modal states per table

  // Deactivate/Activate modal state
  const [deactivateEmployerOpen, setDeactivateEmployerOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Single toggle mutation for activate/deactivate
  const toggleUserStatus = useMutation({
    mutationFn: ({ userId, action }) =>
      action === "deactivate"
        ? ApiQueries.deactivateUser(userId)
        : ApiQueries.activateUser(userId),
    onSuccess: (_data, variables) => {
      if (variables?.entity === "employer") {
        refetchEmployers?.();
      }
      if (variables?.entity === "learner") {
        refetchLearners?.();
      }
      if (variables?.entity === "admin") {
        refetchAdmins?.();
      }
      setDeactivateEmployerOpen(false);
      setSelectedUser(null);
    }
  });

  // Handlers
  const handleEmployerDeactivate = (employer) => {
    setSelectedUser({
      ...employer,
      entity: "employer",
      entityLabel: "Employer",
      userName:
        employer.companyName ||
        `${employer.firstName || ""} ${employer.lastName || ""}`.trim() ||
        employer.email
    });
    setDeactivateEmployerOpen(true);
  };

  const handleEmployerActivate = (employer) => {
    setSelectedUser(null);
    toggleUserStatus.mutate({
      userId: employer.id,
      action: "activate",
      entity: "employer"
    });
  };

  const handleEmployerView = (employer) => {
    navigate(`/user/employers/${employer.id}`, { state: { employer } });
  };

  const handleAdminDeactivate = (admin) => {
    setSelectedUser({
      ...admin,
      entity: "admin",
      entityLabel: "Admin",
      userName:
        `${admin.firstName || ""} ${admin.lastName || ""}`.trim() || admin.email
    });
    setDeactivateEmployerOpen(true);
  };

  const handleAdminActivate = (admin) => {
    setSelectedUser(null);
    toggleUserStatus.mutate({
      userId: admin.id,
      action: "activate",
      entity: "admin"
    });
  };

  const handleLearnerToggleStatus = (learner) => {
    const action = learner.status === "active" ? "deactivate" : "activate";
    setSelectedUser({
      ...learner,
      entity: "learner",
      entityLabel: "Student",
      userName:
        `${learner.firstName || ""} ${learner.lastName || ""}`.trim() ||
        learner.email
    });
    toggleUserStatus.mutate({
      userId: learner.id,
      action,
      entity: "learner"
    });
  };

  const handleLearnerView = (learner) => {
    navigate(`/learnerDetails/${learner.id}`, { state: { learner } });
  };

  // Export handlers
  const handleExportEmployers = () => {
    if (employerUsersRows.length === 0) {
      alert("No employer data to export");
      return;
    }

    const exportData = employerUsersRows.map((emp) => ({
      "Company Name": emp.companyName || "",
      "First Name": emp.firstName || "",
      "Last Name": emp.lastName || "",
      Email: emp.email || "",
      Status: emp.status || ""
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Employers");
    const timestamp = new Date().toISOString().split("T")[0];
    XLSX.writeFile(workbook, `employers-export-${timestamp}.xlsx`);
  };

  const handleExportLearners = async () => {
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

      const response = await ApiQueries.exportLearners(debouncedStudentQuery);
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
        "ID/Passport Number":
          student?.studentInformation?.identificationNumber ||
          student?.studentInformation?.passportNumber ||
          "N/A",
        "First Name": student?.firstName || "",
        "Last Name": student?.lastName || "",
        Email: student?.email || "",
        Race: student?.studentInformation?.race || "",
        Status: student?.status || "",
        "Date Created": student?.dateCreated
          ? new Date(student.dateCreated).toLocaleString()
          : "",
        "Date Updated": student?.dateUpdated
          ? new Date(student.dateUpdated).toLocaleString()
          : ""
      }));

      setExportProgress(60);
      await new Promise((resolve) => setTimeout(resolve, 100));
      const worksheet = XLSX.utils.json_to_sheet(exportData);

      // Set column widths
      const columnWidths = [
        { wch: 20 }, // ID/Passport Number
        { wch: 15 }, // First Name
        { wch: 15 }, // Last Name
        { wch: 30 }, // Email
        { wch: 12 }, // Race
        { wch: 12 }, // Status
        { wch: 20 }, // Date Created
        { wch: 20 } // Date Updated
      ];
      worksheet["!cols"] = columnWidths;

      setExportProgress(75);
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

  const {
    data: adminsResponse,
    isLoading: adminsLoading,
    refetch: refetchAdmins
  } = useQuery({
    queryKey: [
      "admins",
      adminPagination.page,
      adminPagination.pageSize,
      adminQuery
    ],
    queryFn: () =>
      ApiQueries.getAdmins(
        adminPagination.page + 1,
        adminQuery.trim(),
        adminPagination.pageSize
      ),
    keepPreviousData: true
  });

  const adminsData = adminsResponse?.data ?? adminsResponse;
  const adminsRaw =
    adminsData?.admins ??
    adminsData?.data?.admins ??
    adminsData?.items ??
    adminsData?.results ??
    [];

  const adminsRows = adminsRaw.map((u, idx) => ({
    id: u?.id ?? u?.userId ?? u?._id ?? `admin-${idx}`,
    firstName: u?.firstName ?? u?.name ?? "",
    lastName: u?.lastName ?? u?.surname ?? "",
    email: u?.email ?? "",
    role: u?.role ?? u?.userType ?? "admin",
    status: u?.status ?? (u?.isActive ? "active" : "inactive"),
    dateCreated: u?.dateCreated ?? u?.createdAt ?? u?.createdDate ?? "",
    dateUpdated: u?.dateUpdated ?? u?.updatedAt ?? u?.modifiedDate ?? ""
  }));

  const adminsTotal =
    adminsData?.pagination?.total ??
    adminsData?.pagination?.totalItems ??
    adminsData?.total ??
    adminsData?.meta?.total ??
    adminsRows.length;

  // No client-side filtering needed; filtering is done server-side via API params
  const adminsRowCount = adminsTotal;

  // Add/Edit Admin modal state
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminInitialValues, setAdminInitialValues] = useState(null);

  // Add/Edit Employer modal state
  const [employerModalOpen, setEmployerModalOpen] = useState(false);
  const [employerInitialValues, setEmployerInitialValues] = useState(null);

  // debounce employer search
  useEffect(() => {
    const t = setTimeout(
      () => setDebouncedEmployerQuery(employerUserQuery),
      500
    );
    return () => clearTimeout(t);
  }, [employerUserQuery]);

  // debounce learner search to align with learners page behavior
  useEffect(() => {
    const t = setTimeout(() => setDebouncedStudentQuery(studentQuery), 500);
    return () => clearTimeout(t);
  }, [studentQuery]);

  // Employer users (server-side)
  const {
    data: employerUsersResponse,
    isLoading: employerUsersLoading,
    refetch: refetchEmployers
  } = useQuery({
    queryKey: [
      "employers",
      employerUserPagination.page,
      debouncedEmployerQuery
    ],
    queryFn: () =>
      ApiQueries.getAllEmployers(
        employerUserPagination.page + 1,
        debouncedEmployerQuery
      ),
    keepPreviousData: true
  });

  const mapUserRow = (u, idx = 0) => ({
    id: u?.id ?? u?.userId ?? u?._id ?? `emp-${idx}`,
    firstName: u?.firstName ?? u?.name ?? u?.contactName ?? "",
    lastName: u?.lastName ?? u?.surname ?? "",
    email: u?.email ?? u?.contactEmail ?? "",
    companyName:
      u?.employerInformation?.companyName ??
      u?.companyName ??
      u?.company ??
      u?.organisationName ??
      "",
    role: u?.userType ?? u?.role ?? u?.userRole ?? "employer",
    status: u?.status ?? (u?.isActive ? "active" : "inactive"),
    dateCreated: u?.dateCreated ?? u?.createdAt ?? u?.createdDate ?? "",
    dateUpdated: u?.dateUpdated ?? u?.updatedAt ?? u?.modifiedDate ?? ""
  });

  const employerUsersData =
    employerUsersResponse?.data ?? employerUsersResponse;
  const employerUsersRaw =
    employerUsersData?.employers ??
    employerUsersData?.data?.employers ??
    employerUsersData?.items ??
    employerUsersData?.data ??
    employerUsersData?.results ??
    [];
  const employerUsersRows = employerUsersRaw.map(mapUserRow);
  const employerUsersTotal =
    employerUsersData?.pagination?.totalItems ??
    employerUsersData?.pagination?.total ??
    employerUsersData?.total ??
    employerUsersData?.meta?.total ??
    employerUsersRows.length;

  // Learners (server-side) using learners page pattern
  const {
    data: learnerResponse,
    isLoading: learnersLoading,
    isFetching: learnersFetching,
    refetch: refetchLearners
  } = useQuery({
    queryKey: ["students", studentPagination.page, debouncedStudentQuery],
    queryFn: () =>
      ApiQueries.getAllStudents(
        studentPagination.page + 1,
        debouncedStudentQuery
      ),
    enabled: true,
    keepPreviousData: false,
    staleTime: 0,
    cacheTime: 0
  });

  const learnerData = learnerResponse?.data ?? learnerResponse;
  const learnerRaw =
    learnerData?.students?.students ??
    learnerData?.data ??
    learnerData?.learners ??
    learnerData?.items ??
    learnerData?.results ??
    [];
  const learnerRows = learnerRaw.map((u, idx) => {
    const info = u?.studentInformation || {};
    const address = u?.studentAddress || {};
    const programmes = Array.isArray(u?.studentProgrammes)
      ? u.studentProgrammes
          .filter(Boolean)
          .map((p) =>
            p?.programmes ? Object.values(p.programmes).join(" ") : ""
          )
          .filter(Boolean)
          .join(", ")
      : "";

    return {
      id: u?.id ?? u?.userId ?? u?._id ?? `learner-${idx}`,
      firstName: u?.firstName ?? info.firstName ?? u?.name ?? "",
      lastName: u?.lastName ?? info.lastName ?? u?.surname ?? "",
      email: u?.email ?? info.email ?? "",
      identificationNumber:
        info.identificationNumber ??
        u?.identificationNumber ??
        u?.idNumber ??
        "",
      race: info.race ?? u?.race ?? "",
      studentProgrammes: programmes,
      studentAddress: Object.values(address).join(" ") || "",
      role: u?.role ?? u?.userRole ?? "student",
      status:
        u?.status ??
        (typeof u?.active === "boolean"
          ? u.active
            ? "active"
            : "inactive"
          : "active"),
      dateCreated: u?.dateCreated
        ? new Date(u.dateCreated).toLocaleString()
        : "",
      dateUpdated: u?.dateUpdated
        ? new Date(u.dateUpdated).toLocaleString()
        : ""
    };
  });

  const learnersTotal =
    learnerData?.students?.pagination?.total ??
    learnerData?.pagination?.total ??
    learnerData?.total ??
    learnerData?.meta?.total ??
    learnerRows.length;

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (err) {
      return "-";
    }
  };

  const userColumns = [
    { field: "firstName", headerName: "First name", flex: 1 },
    { field: "lastName", headerName: "Last name", flex: 1 },
    { field: "email", headerName: "Email", flex: 1.5 },
    {
      field: "role",
      headerName: "Role",
      width: 130,
      renderCell: (params) => <Chip label={params.value} size="small" />
    },
    {
      field: "status",
      headerName: "Status",
      width: 120,
      renderCell: (params) => (
        <Chip
          color={params.value === "active" ? "success" : "default"}
          label={params.value}
          size="small"
        />
      )
    },
    {
      field: "dateCreated",
      headerName: "Date Created",
      flex: 1.2,
      renderCell: (params) => formatDate(params.value)
    },
    {
      field: "dateUpdated",
      headerName: "Date Updated",
      flex: 1.2,
      renderCell: (params) => formatDate(params.value)
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => (
        <Stack direction="row" spacing={0.5}>
          <Tooltip
            title={params.row.status === "active" ? "Deactivate" : "Activate"}
          >
            <IconButton
              size="small"
              color={params.row.status === "active" ? "error" : "success"}
              onClick={() => {
                if (params.row.status === "active") {
                  handleAdminDeactivate(params.row);
                } else {
                  handleAdminActivate(params.row);
                }
              }}
            >
              {params.row.status === "active" ? (
                <BlockIcon fontSize="small" />
              ) : (
                <CheckCircleIcon fontSize="small" />
              )}
            </IconButton>
          </Tooltip>
        </Stack>
      )
    }
  ];

  const employerColumns = [
    { field: "companyName", headerName: "Company Name", flex: 1.5 },
    { field: "firstName", headerName: "First name", flex: 1 },
    { field: "lastName", headerName: "Last name", flex: 1 },
    { field: "email", headerName: "Email", flex: 1.5 },
    {
      field: "status",
      headerName: "Status",
      width: 120,
      renderCell: (params) => (
        <Chip
          color={params.value === "active" ? "success" : "default"}
          label={params.value}
          size="small"
        />
      )
    },
    {
      field: "dateCreated",
      headerName: "Date Created",
      flex: 1.2,
      renderCell: (params) => formatDate(params.value)
    },
    {
      field: "dateUpdated",
      headerName: "Date Updated",
      flex: 1.2,
      renderCell: (params) => formatDate(params.value)
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => (
        <Stack direction="row" spacing={0.5}>
          <Tooltip title="View">
            <IconButton
              size="small"
              color="primary"
              onClick={() => handleEmployerView(params.row)}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip
            title={params.row.status === "active" ? "Deactivate" : "Activate"}
          >
            <IconButton
              size="small"
              color={params.row.status === "active" ? "error" : "success"}
              onClick={() => {
                if (params.row.status === "active") {
                  handleEmployerDeactivate(params.row);
                } else {
                  handleEmployerActivate(params.row);
                }
              }}
            >
              {params.row.status === "active" ? (
                <BlockIcon fontSize="small" />
              ) : (
                <CheckCircleIcon fontSize="small" />
              )}
            </IconButton>
          </Tooltip>
        </Stack>
      )
    }
  ];

  const learnerColumns = [
    {
      field: "identificationNumber",
      headerName: "ID/Passport Number",
      flex: 1,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "firstName",
      headerName: "First Name",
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
      flex: 0.8,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "status",
      headerName: "Status",
      width: 120,
      renderCell: (params) => (
        <Chip
          color={params.value === "active" ? "success" : "default"}
          label={params.value}
          size="small"
        />
      )
    },
    {
      field: "dateCreated",
      headerName: "Date Created",
      flex: 1,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "dateUpdated",
      headerName: "Date Updated",
      flex: 1,
      headerAlign: "center",
      align: "center"
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      headerAlign: "center",
      align: "center",
      renderCell: (params) => (
        <Stack direction="row" spacing={0.5}>
          <Tooltip title="View">
            <IconButton
              size="small"
              color="primary"
              onClick={() => handleLearnerView(params.row)}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip
            title={params.row.status === "active" ? "Deactivate" : "Activate"}
          >
            <IconButton
              size="small"
              color={params.row.status === "active" ? "error" : "success"}
              onClick={() => handleLearnerToggleStatus(params.row)}
            >
              {params.row.status === "active" ? (
                <BlockIcon fontSize="small" />
              ) : (
                <CheckCircleIcon fontSize="small" />
              )}
            </IconButton>
          </Tooltip>
        </Stack>
      )
    }
  ];

  // const employerColumns = [
  //   { field: "id", headerName: "ID", width: 90 },
  //   { field: "companyName", headerName: "Company Name", flex: 1.5 },
  //   { field: "location", headerName: "Company Location", flex: 1 },
  //   { field: "programmes", headerName: "Programmes", width: 140 }
  // ];

  return (
    <Box sx={{ mt: 6, px: { xs: 2, md: 4 } }}>
      <Typography variant="h4" sx={{ fontWeight: 800 }}>
        User Management
      </Typography>

      {/* Employers section removed as per request */}

      {/* Admins table */}
      <Typography variant="subtitle2" sx={{ mt: 3, fontWeight: 700 }}>
        Admins
      </Typography>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ mt: 2, mb: 2 }}
        alignItems={'center'}
      >
        <TextField
          value={adminQuery}
          onChange={(e) => setAdminQuery(e.target.value)}
          placeholder="Search admin name or email"
          size="medium"
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }}
        />
        <Stack direction="row" spacing={1}>
          <Button
            variant="contained"
            sx={{
              backgroundImage: gradientPrimary,
              color: "#fff",
              minWidth: 180,
              whiteSpace: "nowrap"
            }}
            onClick={() => {
              setAdminInitialValues(null);
              setAdminModalOpen(true);
            }}
          >
            Add Admin
          </Button>
        </Stack>
      </Stack>
      <Box sx={{ mt: 1 }}>
        <CustomDataGrid
          loading={adminsLoading}
          rows={adminsRows}
          columns={userColumns}
          paginationModel={adminPagination}
          onPaginationModelChange={setAdminPagination}
          paginationMode="server"
          rowCount={adminsRowCount}
          pageSizeOptions={[10, 12, 24, 50, 100]}
          disableRowSelectionOnClick
          autoHeight
          sx={{
            "& .MuiDataGrid-cell": {
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }
          }}
        />
      </Box>

      {/* Employer users table */}
      <Typography variant="subtitle2" sx={{ mt: 3, fontWeight: 700 }}>
        Employer Users
      </Typography>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ mt: 2, mb: 2 }}
      >
        <TextField
          value={employerUserQuery}
          onChange={(e) => setEmployerUserQuery(e.target.value)}
          placeholder="Search employer user name or email"
          size="medium"
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }}
        />
        <Stack direction="row" spacing={1} alignItems="center">
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            onClick={handleExportEmployers}
          >
            Export
          </Button>
          <Button
            variant="contained"
            sx={{
              backgroundImage: gradientPrimary,
              color: "#fff",
              minWidth: 180,
              whiteSpace: "nowrap"
            }}
            onClick={() => {
              setEmployerInitialValues(null);
              setEmployerModalOpen(true);
            }}
          >
            Add Employer User
          </Button>
        </Stack>
      </Stack>
      <Box sx={{ mt: 1 }}>
        <CustomDataGrid
          loading={employerUsersLoading}
          rows={employerUsersRows}
          columns={employerColumns}
          paginationModel={employerUserPagination}
          onPaginationModelChange={setEmployerUserPagination}
          paginationMode="server"
          rowCount={employerUsersTotal}
          pageSizeOptions={[10, 12, 24, 50, 100]}
          disableRowSelectionOnClick
          autoHeight
          sx={{
            "& .MuiDataGrid-cell": {
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }
          }}
        />
      </Box>

      {/* Students table */}
      <Typography variant="subtitle2" sx={{ mt: 3, fontWeight: 700 }}>
        Students
      </Typography>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ mt: 2, mb: 2 }}
        alignItems={'center'}
      >
        <TextField
          value={studentQuery}
          onChange={(e) => setStudentQuery(e.target.value)}
          placeholder="Search student name or email"
          size="medium"
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }}
        />
        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            onClick={handleExportLearners}
          >
            Export
          </Button>
        </Stack>
      </Stack>
      <Box sx={{ mt: 1 }}>
        <CustomDataGrid
          loading={learnersLoading || learnersFetching}
          rows={learnerRows}
          columns={learnerColumns}
          paginationModel={studentPagination}
          onPaginationModelChange={setStudentPagination}
          paginationMode="server"
          rowCount={learnersTotal}
          pageSizeOptions={[10, 12, 24, 50, 100]}
          disableRowSelectionOnClick
          autoHeight
          sx={{
            "& .MuiDataGrid-cell": {
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }
          }}
        />
      </Box>

      {/* Filter Modals */}
      {/* Admin filter removed */}

      {/* Add/Edit Admin Modal */}
      <AddEditAdminModal
        open={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        initialValues={adminInitialValues || undefined}
        refetchAdmins={refetchAdmins}
        setAdminPagination={setAdminPagination}
      />

      {/* Add/Edit Employer Modal */}
      <AddEditEmployerModal
        open={employerModalOpen}
        onClose={() => setEmployerModalOpen(false)}
        initialValues={employerInitialValues || undefined}
        refetchEmployers={refetchEmployers}
        setEmployerUserPagination={setEmployerUserPagination}
      />

      {/* Deactivate Employer Modal */}
      <DeactivateEmployerModal
        open={deactivateEmployerOpen}
        onClose={() => {
          setDeactivateEmployerOpen(false);
          setSelectedUser(null);
        }}
        onConfirm={() => {
          if (selectedUser) {
            const nextAction =
              selectedUser.status === "active" ? "deactivate" : "activate";
            toggleUserStatus.mutate({
              userId: selectedUser.id,
              action: nextAction,
              entity: selectedUser.entity || "employer"
            });
          }
        }}
        isLoading={toggleUserStatus.isLoading}
        userName={
          selectedUser?.userName ||
          selectedUser?.companyName ||
          `${selectedUser?.firstName || ""} ${
            selectedUser?.lastName || ""
          }`.trim() ||
          selectedUser?.email
        }
        entityLabel={selectedUser?.entityLabel || "User"}
        isActivating={selectedUser?.status !== "active"}
      />

      {/* Export Loading Backdrop */}
      <Backdrop
        sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={isExporting}
      >
        <Box sx={{ position: "relative", display: "inline-flex" }}>
          <CircularProgress
            variant="determinate"
            value={exportProgress}
            size={80}
            thickness={4}
          />
          <Box
            sx={{
              top: 0,
              left: 0,
              bottom: 0,
              right: 0,
              position: "absolute",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <Typography variant="h6" component="div" color="white">
              {`${Math.round(exportProgress)}%`}
            </Typography>
          </Box>
        </Box>
      </Backdrop>

      {/* Success Alert for User Status Toggle */}
      {toggleUserStatus.isSuccess && toggleUserStatus.data && (
        <AlertPopup
          open={true}
          message={
            toggleUserStatus.data.message ||
            `User ${
              selectedUser?.status === "active" ? "deactivated" : "activated"
            } successfully`
          }
          severity="success"
        />
      )}

      {/* Error Alert for User Status Toggle */}
      {toggleUserStatus.isError && (
        <AlertPopup
          open={true}
          message={
            toggleUserStatus.error?.response?.data?.message ||
            "Failed to update user status. Please try again."
          }
          severity="error"
        />
      )}

      {/* All users table removed */}
    </Box>
  );
};

export default UserManagement;
