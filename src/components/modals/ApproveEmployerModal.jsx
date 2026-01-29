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
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import VerifiedIcon from "@mui/icons-material/Verified";
import { gradientPrimary } from "../../theme";

const ApproveEmployerModal = ({
  open,
  onClose,
  onConfirm,
  isLoading,
  employer,
  employerInfo
}) => (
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
          Approve Employer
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
          You are about to approve this employer
        </Typography>
        <Typography variant="caption">
          Once approved, the employer will be able to access the portal and post
          programmes.
        </Typography>
      </Alert>

      <Box sx={{ mb: 3 }}>
        <Typography
          variant="subtitle2"
          color="text.secondary"
          sx={{ mb: 1, fontWeight: 600 }}
        >
          Employer Details
        </Typography>
        <Box
          sx={{
            p: 2,
            bgcolor: (theme) => theme.palette.success.light + "22",
            borderRadius: 1,
            border: 1,
            borderColor: "success.light"
          }}
        >
          <Typography variant="body1" sx={{ fontWeight: 600 }}>
            {employerInfo?.companyName || employer?.companyName || "N/A"}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <b>Industry:</b> {employerInfo?.industry || "N/A"}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <b>Company Size:</b> {employerInfo?.companySize || "N/A"}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <b>Registration Number:</b>{" "}
            {employerInfo?.registrationNumber || "N/A"}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <b>Contact Person:</b> {employer?.firstName} {employer?.lastName}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <b>Email:</b> {employer?.email}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            <b>Phone:</b> {employerInfo?.contactNumber || "N/A"}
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
            The employer will gain access to their account
          </Typography>
          <Typography
            component="li"
            variant="body2"
            color="text.secondary"
            sx={{ mb: 1 }}
          >
            The employer can post and manage programmes
          </Typography>
          <Typography
            component="li"
            variant="body2"
            color="text.secondary"
            sx={{ mb: 1 }}
          >
            The employer will be notified of the approval
          </Typography>
        </Box>
      </Box>

      <Alert severity="info" sx={{ mt: 2 }}>
        <Typography variant="caption">
          Please ensure you have reviewed all the details before approving this
          employer.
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
            <CheckCircleOutlineIcon />
          )
        }
        sx={{
          minWidth: 150,
          backgroundImage: gradientPrimary,
          color: "common.white",
          "&:hover": {
            filter: "brightness(0.95)"
          }
        }}
      >
        {isLoading ? "Approving..." : "Approve Employer"}
      </Button>
    </DialogActions>
  </Dialog>
);

export default ApproveEmployerModal;
