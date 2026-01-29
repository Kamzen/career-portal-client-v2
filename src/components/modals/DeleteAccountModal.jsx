import React, { useRef, useEffect } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
  Avatar,
  Box,
  Alert,
  TextField,
  CircularProgress
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import WarningIcon from "@mui/icons-material/Warning";
import { alpha } from "@mui/material/styles";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import AlertPopup from "../AlertPopup";
import ApiQueries from "../../apiQuries";

export const DeleteAccountModal = ({ children, userId }) => {
  const [open, setOpen] = React.useState(false);
  const [confirmText, setConfirmText] = React.useState("");
  const [password, setPassword] = React.useState("");
  const closeTimerRef = useRef(null);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate, isLoading, isSuccess, isError, error } = useMutation({
    mutationFn: (payload) => ApiQueries.deleteUser(payload.userId, payload.password),
    onSuccess: (data) => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      closeTimerRef.current = setTimeout(() => {
        handleClose();
        localStorage.removeItem("token");
        queryClient.invalidateQueries(["userInfo"]);
        navigate("/login");
      }, 1000);
    }
  });

  const handleDelete = () => {
    if (confirmText.toLowerCase() === "delete my account" && password) {
      if (!userId) {
        console.warn("User ID not available for account deletion");
        return;
      }
      mutate({ userId, password });
    }
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setConfirmText("");
    setPassword("");
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const isDeleteEnabled =
    confirmText.toLowerCase() === "delete my account" && password.length > 0;

  return (
    <>
      <Box onClick={handleClickOpen} sx={{ cursor: "pointer" }}>
        {children}
      </Box>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            background: `linear-gradient(135deg, ${alpha(
              "#fff",
              0.95
            )} 0%, ${alpha("#f8f9fa", 0.95)} 100%)`,
            backdropFilter: "blur(20px)"
          }
        }}
      >
        <DialogTitle
          sx={{
            p: 4,
            pb: 2,
            background: "linear-gradient(45deg, #f44336 30%, #e53935 90%)",
            color: "white",
            position: "relative"
          }}
        >
          <IconButton
            onClick={handleClose}
            sx={{
              position: "absolute",
              right: 16,
              top: 16,
              color: "white",
              "&:hover": {
                background: alpha("#fff", 0.1)
              }
            }}
          >
            <CloseIcon />
          </IconButton>

          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar
              sx={{
                width: 56,
                height: 56,
                background: alpha("#fff", 0.2),
                color: "white"
              }}
            >
              <DeleteForeverIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h5" fontWeight={700} sx={{ mb: 0.5 }}>
                Delete Account
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Permanently remove your account
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>

        <DialogContent sx={{ p: 4, pt: 3, mt: 3 }}>
          {isSuccess && (
            <AlertPopup
              open={true}
              message="Account deleted successfully. Redirecting..."
              severity="success"
            />
          )}
          {isError && (
            <AlertPopup
              open={true}
              message={error?.response?.data?.message || "Failed to delete account. Please try again."}
              severity="error"
            />
          )}
          <Alert
            severity="error"
            icon={<WarningIcon />}
            sx={{ mb: 3, borderRadius: 2 }}
          >
            <Typography variant="body2" fontWeight={600}>
              This action cannot be undone!
            </Typography>
          </Alert>

          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: "text.primary",
              mb: 2
            }}
          >
            What will be deleted?
          </Typography>

          <Stack spacing={1.5} sx={{ mb: 3 }}>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Typography variant="body2" color="error">
                •
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Your profile and all personal information
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Typography variant="body2" color="error">
                •
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Your educational history and qualifications
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Typography variant="body2" color="error">
                •
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Your programme enrollments and applications
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Typography variant="body2" color="error">
                •
              </Typography>
              <Typography variant="body2" color="text.secondary">
                All uploaded documents and certificates
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Typography variant="body2" color="error">
                •
              </Typography>
              <Typography variant="body2" color="text.secondary">
                All applications and submissions
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Typography variant="body2" color="error">
                •
              </Typography>
              <Typography variant="body2" color="text.secondary">
                This action is permanent and cannot be recovered
              </Typography>
            </Box>
          </Stack>

          <Box sx={{ mb: 3 }}>
            <Typography
              variant="body2"
              sx={{
                color: "text.primary",
                mb: 1,
                fontWeight: 600
              }}
            >
              Enter your password to confirm:
            </Typography>
            <TextField
              fullWidth
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2
                }
              }}
            />
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography
              variant="body2"
              sx={{
                color: "text.primary",
                mb: 2,
                fontWeight: 600
              }}
            >
              Type "DELETE MY ACCOUNT" to confirm deletion:
            </Typography>
            <TextField
              fullWidth
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="DELETE MY ACCOUNT"
              variant="outlined"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2
                }
              }}
            />
          </Box>

          <Typography
            variant="caption"
            sx={{
              color: "text.secondary",
              display: "block",
              textAlign: "center",
              lineHeight: 1.6,
              fontStyle: "italic"
            }}
          >
            Please read the{" "}
            <Typography
              component="span"
              variant="caption"
              sx={{
                color: "primary.main",
                fontWeight: 600,
                cursor: "pointer",
                "&:hover": { textDecoration: "underline" }
              }}
              onClick={() => window.open("/accountDeteleGuide", "_blank")}
            >
              Account Deletion Guide
            </Typography>{" "}
            before proceeding.
          </Typography>
        </DialogContent>

        <DialogActions sx={{ p: 4, pt: 0, justifyContent: "center" }}>
          <Stack direction="row" spacing={2}>
            <Button
              onClick={handleClose}
              variant="outlined"
              sx={{
                borderRadius: 2,
                px: 4,
                py: 1.5,
                minWidth: 120
              }}
            >
              Cancel
            </Button>
            <Button
              color="error"
              variant="contained"
              onClick={handleDelete}
              disabled={!isDeleteEnabled || isLoading}
              sx={{
                borderRadius: 2,
                px: 4,
                py: 1.5,
                minWidth: 120,
                background: isDeleteEnabled
                  ? "linear-gradient(45deg, #f44336 30%, #e53935 90%)"
                  : undefined,
                "&:hover": {
                  background: isDeleteEnabled
                    ? "linear-gradient(45deg, #e53935 30%, #d32f2f 90%)"
                    : undefined
                }
              }}
            >
              {isLoading ? <CircularProgress size={20} color="inherit" /> : "Delete Forever"}
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default DeleteAccountModal;
