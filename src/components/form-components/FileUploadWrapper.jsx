import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  IconButton,
  Paper
} from "@mui/material";
import {
  CloudUpload as UploadIcon,
  Delete as DeleteIcon,
  InsertDriveFile as FileIcon,
  CheckCircle as CheckCircleIcon
} from "@mui/icons-material";
import { useField } from "formik";
import { alpha } from "@mui/material/styles";

const FileUploadWrapper = ({
  name,
  label,
  required,
  accept,
  ...otherProps
}) => {
  const [field, meta, helpers] = useField(name);
  const [fileName, setFileName] = useState("");

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFileName(file.name);
      helpers.setValue(file);
      helpers.setTouched(true);
    }
  };

  const handleRemoveFile = () => {
    setFileName("");
    helpers.setValue("");
  };

  const hasError = meta.touched && Boolean(meta.error);
  const hasFile =
    field.value &&
    field.value !== "" &&
    field.value !== null &&
    field.value !== undefined;

  return (
    <Box sx={{ width: "100%" }}>
      <Typography
        variant="body2"
        sx={{
          mb: 1,
          fontWeight: 600,
          color: hasError ? "error.main" : "text.primary"
        }}
      >
        {label}
        {required && (
          <Typography component="span" color="error" sx={{ ml: 0.5 }}>
            *
          </Typography>
        )}
      </Typography>

      <Paper
        variant="outlined"
        sx={{
          p: 2,
          border: hasError
            ? "2px dashed"
            : hasFile
            ? "2px solid"
            : "2px dashed",
          borderColor: hasError
            ? "error.main"
            : hasFile
            ? "success.main"
            : "divider",
          bgcolor: hasFile ? alpha("#4caf50", 0.05) : alpha("#f5f5f5", 0.5),
          transition: "all 0.3s ease",
          "&:hover": {
            borderColor: hasError
              ? "error.main"
              : hasFile
              ? "success.main"
              : "primary.main",
            bgcolor: hasFile ? alpha("#4caf50", 0.08) : alpha("#667eea", 0.05)
          }
        }}
      >
        {!hasFile ? (
          <Stack alignItems="center" spacing={2}>
            <Box
              sx={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                bgcolor: hasError
                  ? alpha("#f44336", 0.1)
                  : alpha("#667eea", 0.1),
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <UploadIcon
                sx={{
                  fontSize: 32,
                  color: hasError ? "error.main" : "primary.main"
                }}
              />
            </Box>
            <Box textAlign="center">
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Drag and drop your file here or
              </Typography>
              <Button
                component="label"
                variant="contained"
                size="small"
                sx={{
                  textTransform: "none",
                  fontWeight: 600
                }}
              >
                Browse Files
                <input
                  type="file"
                  hidden
                  accept={accept || "*"}
                  onChange={handleFileChange}
                  {...otherProps}
                />
              </Button>
            </Box>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ textAlign: "center" }}
            >
              {accept
                ? `Accepted formats: ${accept}`
                : "All file formats accepted"}
            </Typography>
          </Stack>
        ) : (
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Stack direction="row" alignItems="center" spacing={2}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  bgcolor: alpha("#4caf50", 0.1),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <FileIcon sx={{ fontSize: 28, color: "success.main" }} />
              </Box>
              <Box>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 600, wordBreak: "break-word" }}
                >
                  {fileName || field.value?.name || "File uploaded"}
                </Typography>
                <Stack direction="row" alignItems="center" spacing={0.5}>
                  <CheckCircleIcon
                    sx={{ fontSize: 16, color: "success.main" }}
                  />
                  <Typography variant="caption" color="success.main">
                    File uploaded successfully
                  </Typography>
                </Stack>
              </Box>
            </Stack>
            <IconButton
              onClick={handleRemoveFile}
              size="small"
              sx={{
                color: "error.main",
                "&:hover": {
                  bgcolor: alpha("#f44336", 0.1)
                }
              }}
            >
              <DeleteIcon />
            </IconButton>
          </Stack>
        )}
      </Paper>

      {hasError && (
        <Typography
          variant="caption"
          color="error"
          sx={{ mt: 0.5, display: "block" }}
        >
          {meta.error}
        </Typography>
      )}
    </Box>
  );
};

export default FileUploadWrapper;
