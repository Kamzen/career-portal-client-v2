import React from "react";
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
  CircularProgress,
  Alert
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import VerifiedIcon from "@mui/icons-material/Verified";
import { alpha } from "@mui/material/styles";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";

const ApproveApplicationModal = ({
  open,
  onClose,
  applicationId,
  onApprove,
  isLoading: externalIsLoading = false
}) => {
  const queryClient = useQueryClient();

  const approveMutation = useMutation({
    mutationFn: () => ApiQueries.approveApplication(applicationId, "Approved"),
    onSuccess: (data) => {
      queryClient.invalidateQueries(["learnerApplication"]);
      queryClient.invalidateQueries(["programmeWindowApplications"]);
      onApprove(data);
      onClose();
    },
    onError: (error) => {
      console.error("Error approving application:", error);
    }
  });

  const handleSubmit = () => {
    approveMutation.mutate();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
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
          background: "linear-gradient(135deg, #2e7d32 0%, #43a047 100%)",
          color: "common.white",
          position: "relative"
        }}
      >
        <IconButton
          onClick={onClose}
          disabled={approveMutation.isLoading || externalIsLoading}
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
            <CheckCircleOutlineIcon />
          </Avatar>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Approve Application
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              You are about to approve this application
            </Typography>
          </Box>
        </Stack>
      </Box>

      <DialogContent sx={{ p: 3, mt: 2 }}>
        <Alert severity="success" sx={{ mb: 3 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            You are about to approve this application
          </Typography>
          <Typography variant="caption">
            The application status will be updated to "Approved"
          </Typography>
        </Alert>

        <Box sx={{ mb: 2 }}>
          <Typography
            variant="subtitle2"
            sx={{
              mb: 1.5,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              gap: 1
            }}
          >
            <VerifiedIcon fontSize="small" color="success" />
            What happens after approval?
          </Typography>
          <Box component="ul" sx={{ pl: 3, m: 0 }}>
            {/* <Typography
              component="li"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              The applicant will be notified of the approval
            </Typography> */}
            <Typography
              component="li"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              The application status will be updated to "Approved"
            </Typography>
            <Typography component="li" variant="body2" color="text.secondary">
              You can track the application progress from your dashboard
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 2, gap: 1 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          disabled={approveMutation.isLoading || externalIsLoading}
          sx={{ minWidth: 100 }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={approveMutation.isLoading || externalIsLoading}
          startIcon={
            approveMutation.isLoading ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <CheckCircleOutlineIcon />
            )
          }
          sx={{
            backgroundImage:
              "linear-gradient(135deg, #2e7d32 0%, #43a047 100%)",
            color: "common.white",
            minWidth: 150,
            "&:hover": {
              filter: "brightness(0.95)"
            }
          }}
        >
          {approveMutation.isLoading ? "Approving..." : "Approve Application"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ApproveApplicationModal;
