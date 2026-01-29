import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  IconButton,
  Typography,
  CircularProgress,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  LinearProgress
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import { gradientPrimary } from "../../theme";

const SubmitForApprovalModal = ({
  open,
  onClose,
  onConfirm,
  isLoading = false,
  progress = 0,
  windowName = "",
  questionsCount = 0,
  documentsCount = 0
}) => {
  const handleSubmit = () => {
    onConfirm();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 }
      }}
    >
      <DialogTitle
        sx={{
          backgroundImage: gradientPrimary,
          color: "common.white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <WarningAmberIcon />
          <Typography variant="h6" fontWeight={700}>
            Submit for Approval
          </Typography>
        </Box>
        <IconButton
          onClick={onClose}
          size="small"
          sx={{ color: "common.white" }}
          disabled={isLoading}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ mt: 3 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <Alert severity="info" icon={<WarningAmberIcon />}>
            You are about to submit this programme window for admin approval.
            Once submitted, you won't be able to make changes until it's
            reviewed.
          </Alert>

          <Box>
            <Typography variant="subtitle1" fontWeight={600} gutterBottom>
              Programme Window Details:
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {windowName}
            </Typography>

            <List dense>
              <ListItem>
                <ListItemIcon>
                  <HelpOutlineIcon color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary={`${questionsCount} Additional Question${
                    questionsCount !== 1 ? "s" : ""
                  }`}
                  secondary="Custom questions for applicants"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <DescriptionOutlinedIcon color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary={`${documentsCount} Additional Document${
                    documentsCount !== 1 ? "s" : ""
                  } Required`}
                  secondary="Extra documents for submission"
                />
              </ListItem>
            </List>
          </Box>

          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              border: (theme) => `1px solid ${theme.palette.divider}`,
              bgcolor: (theme) => theme.palette.action.hover
            }}
          >
            <Typography variant="body2" fontWeight={600} gutterBottom>
              What happens next?
            </Typography>
            <Box component="ul" sx={{ pl: 2, mt: 1, mb: 0 }}>
              <Typography component="li" variant="body2" sx={{ mb: 0.5 }}>
                Admin will be notified of your submission
              </Typography>
              <Typography component="li" variant="body2" sx={{ mb: 0.5 }}>
                Your window will be reviewed for approval
              </Typography>
              <Typography component="li" variant="body2" sx={{ mb: 0.5 }}>
                You'll be notified once a decision is made
              </Typography>
              <Typography component="li" variant="body2">
                After approval, students can start applying
              </Typography>
            </Box>
          </Box>

          <Alert severity="success" icon={<CheckCircleOutlineIcon />}>
            Make sure all information is correct before submitting!
          </Alert>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2, gap: 1, flexDirection: "column", alignItems: "stretch" }}>
        {isLoading && (
          <Box sx={{ width: "100%", mb: 1 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary">
                Submitting programme window...
              </Typography>
              <Typography variant="caption" color="primary" fontWeight={600}>
                {progress}%
              </Typography>
            </Box>
            <LinearProgress 
              variant="determinate" 
              value={progress} 
              sx={{ 
                height: 8, 
                borderRadius: 1,
                backgroundColor: "action.hover",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 1
                }
              }} 
            />
          </Box>
        )}
        <Box sx={{ display: "flex", gap: 1, justifyContent: "flex-end", width: "100%" }}>
          <Button onClick={onClose} variant="outlined" disabled={isLoading}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={isLoading}
            startIcon={isLoading ? <CircularProgress size={20} /> : <SendIcon />}
            sx={{
              backgroundImage: gradientPrimary,
              color: "common.white",
              "&:hover": {
                filter: "brightness(0.95)"
              }
            }}
          >
            {isLoading ? "Submitting..." : "Submit for Approval"}
          </Button>
        </Box>
      </DialogActions>
    </Dialog>
  );
};

export default SubmitForApprovalModal;
