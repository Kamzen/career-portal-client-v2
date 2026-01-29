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
  Stack
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import LockIcon from "@mui/icons-material/Lock";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

const LockWindowModal = ({
  open,
  onClose,
  onConfirm,
  isLoading,
  windowName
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
          backgroundColor: "warning.main",
          color: "common.white",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          py: 2,
          px: 3
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <LockIcon sx={{ fontSize: 32 }} />
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Lock Programme Window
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
        <Alert severity="warning" sx={{ mb: 3 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            You are about to lock this programme window
          </Typography>
          <Typography variant="caption">
            Once locked, students will no longer be able to submit new
            applications.
          </Typography>
        </Alert>

        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle2"
            color="text.secondary"
            sx={{ mb: 1, fontWeight: 600 }}
          >
            Programme Window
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
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {windowName}
            </Typography>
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
            <WarningAmberIcon fontSize="small" color="warning" />
            What happens after locking?
          </Typography>
          <Box component="ul" sx={{ pl: 3, m: 0 }}>
            <Typography
              component="li"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              Students will not be able to submit new applications
            </Typography>
            <Typography
              component="li"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              The programme window will still be visible to students
            </Typography>
            <Typography
              component="li"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              You can unlock the window at any time to allow applications again
            </Typography>
            <Typography component="li" variant="body2" color="text.secondary">
              Existing applications will not be affected
            </Typography>
          </Box>
        </Box>

        <Alert severity="info" sx={{ mt: 2 }}>
          <Typography variant="caption">
            This action is reversible. You can unlock the window later if
            needed.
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
          color="warning"
          startIcon={
            isLoading ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <LockIcon />
            )
          }
          sx={{
            minWidth: 150
          }}
        >
          {isLoading ? "Locking..." : "Lock Window"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default LockWindowModal;
