import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  IconButton,
  Alert,
  CircularProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import VerifiedIcon from "@mui/icons-material/Verified";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { gradientPrimary } from "../../theme";

const ApproveWindowModal = ({
  open,
  onClose,
  onConfirm,
  isLoading,
  windowName,
  questionsCount,
  documentsCount
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          maxWidth: 500
        }
      }}
    >
      <DialogTitle
        sx={{
          backgroundImage: gradientPrimary,
          color: "common.white",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          py: 2,
          px: 3
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <CheckCircleOutlineIcon sx={{ fontSize: 32 }} />
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Approve Programme Window
          </Typography>
        </Stack>
        <IconButton
          onClick={onClose}
          disabled={isLoading}
          sx={{
            color: "common.white",
            "&:hover": {
              backgroundColor: (theme) => theme.palette.action.hover
            }
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ mt: 3, pb: 2 }}>
        <Alert severity="success" sx={{ mb: 3 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            You are about to approve this programme window
          </Typography>
          <Typography variant="caption">
            Once approved, the programme window will be visible to students and
            they will be able to submit applications.
          </Typography>
        </Alert>

        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle2"
            color="text.secondary"
            sx={{ mb: 1, fontWeight: 600 }}
          >
            Programme Window Details
          </Typography>
          <Box
            sx={{
              p: 2,
              bgcolor: "action.hover",
              borderRadius: 1,
              border: 1,
              borderColor: "divider"
            }}
          >
            <Typography variant="body1" sx={{ fontWeight: 600, mb: 1 }}>
              {windowName}
            </Typography>
            <List dense sx={{ py: 0 }}>
              <ListItem sx={{ px: 0, py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <InfoOutlinedIcon fontSize="small" color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary={`${questionsCount} additional ${
                    questionsCount === 1 ? "question" : "questions"
                  }`}
                  primaryTypographyProps={{
                    variant: "body2",
                    color: "text.secondary"
                  }}
                />
              </ListItem>
              <ListItem sx={{ px: 0, py: 0.5 }}>
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <InfoOutlinedIcon fontSize="small" color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary={`${documentsCount} additional ${
                    documentsCount === 1 ? "document" : "documents"
                  } required`}
                  primaryTypographyProps={{
                    variant: "body2",
                    color: "text.secondary"
                  }}
                />
              </ListItem>
            </List>
          </Box>
        </Box>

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
            <Typography
              component="li"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              The programme window will be published and visible to all students
            </Typography>
            <Typography
              component="li"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              Students can start submitting their applications
            </Typography>
            <Typography
              component="li"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              The employer will be notified of the approval
            </Typography>
            <Typography component="li" variant="body2" color="text.secondary">
              You can track all applications from the applications section
            </Typography>
          </Box>
        </Box>

        <Alert severity="info" sx={{ mt: 2 }}>
          <Typography variant="caption">
            Please ensure you have reviewed all the details before approving
            this programme window.
          </Typography>
        </Alert>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3 }}>
        <Button
          onClick={onClose}
          disabled={isLoading}
          variant="outlined"
          sx={{ minWidth: 100 }}
        >
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          disabled={isLoading}
          variant="contained"
          startIcon={
            isLoading ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <CheckCircleOutlineIcon />
            )
          }
          sx={{
            backgroundImage: gradientPrimary,
            color: "common.white",
            minWidth: 150,
            "&:hover": {
              filter: "brightness(0.95)"
            }
          }}
        >
          {isLoading ? "Approving..." : "Approve Window"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ApproveWindowModal;
