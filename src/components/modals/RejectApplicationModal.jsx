import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  Box,
  IconButton,
  Typography,
  Stack,
  Avatar,
  TextField,
  CircularProgress,
  Alert
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import { alpha } from "@mui/material/styles";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";

const RejectApplicationModal = ({
  open,
  onClose,
  applicationId,
  onReject,
  isLoading: externalIsLoading = false
}) => {
  const [reviewComments, setReviewComments] = useState("");
  const [error, setError] = useState("");
  const queryClient = useQueryClient();

  const rejectMutation = useMutation({
    mutationFn: () =>
      ApiQueries.rejectApplication(applicationId, reviewComments),
    onSuccess: (data) => {
      queryClient.invalidateQueries(["learnerApplication"]);
      queryClient.invalidateQueries(["programmeWindowApplications"]);
      onReject(data);
      setReviewComments("");
      setError("");
      onClose();
    },
    onError: (error) => {
      console.error("Error rejecting application:", error);
    }
  });

  const handleSubmit = () => {
    if (!reviewComments.trim()) {
      setError("Please provide rejection reason");
      return;
    }
    rejectMutation.mutate();
  };

  const handleClose = () => {
    setReviewComments("");
    setError("");
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3
        }
      }}
    >
      <Box
        sx={{
          p: 3,
          pb: 2,
          background: "linear-gradient(135deg, #d32f2f 0%, #e57373 100%)",
          color: "common.white",
          position: "relative"
        }}
      >
        <IconButton
          onClick={handleClose}
          disabled={rejectMutation.isLoading || externalIsLoading}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: "common.white",
            "&:hover": {
              background: (theme) => alpha(theme.palette.common.white, 0.1)
            }
          }}
        >
          <CloseIcon />
        </IconButton>

        <Stack direction="row" alignItems="center" spacing={2}>
          <Avatar
            sx={{
              width: 48,
              height: 48,
              background: (theme) => alpha(theme.palette.common.white, 0.2),
              color: "common.white"
            }}
          >
            <CancelOutlinedIcon />
          </Avatar>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Reject Application
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Provide feedback for rejection
            </Typography>
          </Box>
        </Stack>
      </Box>

      <DialogContent sx={{ p: 3, mt: 2 }}>
        <Stack spacing={2}>
          {error && (
            <Alert severity="error" onClose={() => setError("")}>
              {error}
            </Alert>
          )}

          <Alert severity="warning" sx={{ mb: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              You are about to reject this application
            </Typography>
            <Typography variant="caption">
              Please provide a reason so the applicant understands your
              decision.
            </Typography>
          </Alert>

          <Box>
            <Typography
              variant="subtitle2"
              fontWeight={600}
              gutterBottom
              sx={{ mb: 1 }}
            >
              Reason for Rejection <span style={{ color: "#d32f2f" }}>*</span>
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={6}
              placeholder="Explain why this application is being rejected. This helps the applicant understand your decision..."
              value={reviewComments}
              onChange={(e) => {
                setReviewComments(e.target.value);
                if (error) setError("");
              }}
              disabled={rejectMutation.isLoading || externalIsLoading}
              error={!!error}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "&:hover fieldset": {
                    borderColor: "error.main"
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "error.main"
                  }
                }
              }}
            />
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ mt: 1, display: "block" }}
            >
              {reviewComments.length} characters
            </Typography>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 2, gap: 1 }}>
        <Button
          onClick={handleClose}
          variant="outlined"
          disabled={rejectMutation.isLoading || externalIsLoading}
          sx={{ minWidth: 100 }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={rejectMutation.isLoading || externalIsLoading}
          startIcon={
            rejectMutation.isLoading ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <CancelOutlinedIcon />
            )
          }
          sx={{
            backgroundImage:
              "linear-gradient(135deg, #d32f2f 0%, #e57373 100%)",
            color: "common.white",
            minWidth: 150,
            "&:hover": {
              filter: "brightness(0.95)"
            }
          }}
        >
          {rejectMutation.isLoading ? "Rejecting..." : "Reject Application"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RejectApplicationModal;
