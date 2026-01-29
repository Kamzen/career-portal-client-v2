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
import LockOpenIcon from "@mui/icons-material/LockOpen";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

const UnlockWindowModal = ({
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
          backgroundColor: "success.main",
          color: "common.white",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          py: 2,
          px: 3
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <LockOpenIcon sx={{ fontSize: 32 }} />
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Unlock Programme Window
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
            You are about to unlock this programme window
          </Typography>
          <Typography variant="caption">
            Once unlocked, students will be able to submit new applications
            again.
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
            <CheckCircleOutlineIcon fontSize="small" color="success" />
            What happens after unlocking?
          </Typography>
          <Box component="ul" sx={{ pl: 3, m: 0 }}>
            <Typography
              component="li"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              Students will be able to submit new applications
            </Typography>
            <Typography
              component="li"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              The programme window will be open for applications again
            </Typography>
            <Typography
              component="li"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              You will receive notifications for new applications
            </Typography>
            <Typography component="li" variant="body2" color="text.secondary">
              You can lock the window again at any time if needed
            </Typography>
          </Box>
        </Box>

        <Alert severity="info" sx={{ mt: 2 }}>
          <Typography variant="caption">
            This action will reopen the programme window for new applications.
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
          color="success"
          startIcon={
            isLoading ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <LockOpenIcon />
            )
          }
          sx={{
            minWidth: 150
          }}
        >
          {isLoading ? "Unlocking..." : "Unlock Window"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UnlockWindowModal;
