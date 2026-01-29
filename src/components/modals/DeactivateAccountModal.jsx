import React from "react";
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
  CircularProgress
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import BlockIcon from "@mui/icons-material/Block";
import { alpha } from "@mui/material/styles";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import AlertPopup from "../AlertPopup";
import { useNavigate } from "react-router-dom";

export const DeactivateAccountModal = ({ children, userId }) => {
  const [open, setOpen] = React.useState(false);
  const closeTimerRef = React.useRef(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate, isLoading, isSuccess, isError, data, error } = useMutation({
    mutationFn: (userId) => ApiQueries.deactivateUser(userId),
    onSuccess: (data) => {
      queryClient.invalidateQueries(["userInfo"]);
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
      closeTimerRef.current = setTimeout(() => {
        handleClose();
        // Logout and redirect to login page
        localStorage.removeItem("token");
        navigate("/login");
      }, 1000);
    }
  });

  const handleDeactivate = () => {
    if (userId) {
      mutate(userId);
    } else {
      console.warn("User ID is not available");
    }
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  React.useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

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
        {isSuccess && data && <AlertPopup open={true} message={data.message} />}
        {isError && error && (
          <AlertPopup
            open={true}
            message={error?.response?.data?.message || "Server Error"}
            severity="error"
          />
        )}
        <DialogTitle
          sx={{
            p: 4,
            pb: 2,
            background: "linear-gradient(45deg, #ff9800 30%, #fb8c00 90%)",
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
              <BlockIcon sx={{ fontSize: 28 }} />
            </Avatar>
            <Box>
              <Typography variant="h5" fontWeight={700} sx={{ mb: 0.5 }}>
                Deactivate Account
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Temporarily disable your account
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>

        <DialogContent sx={{ p: 4, pt: 3, mt: 3 }}>
          <Alert severity="warning" sx={{ mb: 3, borderRadius: 2 }}>
            <Typography variant="body2" fontWeight={600}>
              Your account will be temporarily disabled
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
            What happens when you deactivate?
          </Typography>

          <Stack spacing={1.5} sx={{ mb: 3 }}>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Typography variant="body2" color="text.secondary">
                •
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Your profile will be hidden from other users
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Typography variant="body2" color="text.secondary">
                •
              </Typography>
              <Typography variant="body2" color="text.secondary">
                You won't be able to access your account
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Typography variant="body2" color="text.secondary">
                •
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Your data will be preserved and can be restored
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Typography variant="body2" color="text.secondary">
                •
              </Typography>
              <Typography variant="body2" color="text.secondary">
                You can reactivate anytime by logging in again
              </Typography>
            </Box>
          </Stack>

          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              textAlign: "center",
              lineHeight: 1.6,
              fontStyle: "italic"
            }}
          >
            You can reactivate your account at any time by simply logging back
            in.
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
              color="warning"
              variant="contained"
              onClick={handleDeactivate}
              disabled={isLoading}
              startIcon={
                isLoading ? (
                  <CircularProgress size={16} color="inherit" />
                ) : null
              }
              sx={{
                borderRadius: 2,
                px: 4,
                py: 1.5,
                minWidth: 120,
                background: "linear-gradient(45deg, #ff9800 30%, #fb8c00 90%)",
                "&:hover": {
                  background: "linear-gradient(45deg, #fb8c00 30%, #f57c00 90%)"
                },
                "&:disabled": {
                  background: alpha("#ff9800", 0.5)
                }
              }}
            >
              {isLoading ? "Deactivating..." : "Deactivate"}
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default DeactivateAccountModal;
