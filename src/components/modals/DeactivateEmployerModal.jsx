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
import BlockIcon from "@mui/icons-material/Block";
import { gradientPrimary } from "../../theme";

const DeactivateEmployerModal = ({
  open,
  onClose,
  onConfirm,
  isLoading,
  userName,
  entityLabel = "User",
  isActivating = false
}) => {
  const actionLabel = isActivating ? "Activate" : "Deactivate";
  const actionVerbIng = isActivating ? "Activating" : "Deactivating";
  const summaryTitle = `${actionLabel} ${entityLabel}`;
  const summaryLine = isActivating
    ? `You are about to activate this ${entityLabel.toLowerCase()}`
    : `You are about to deactivate this ${entityLabel.toLowerCase()}`;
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
          <BlockIcon sx={{ fontSize: 32 }} />
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {summaryTitle}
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
        <Alert severity={isActivating ? "info" : "warning"} sx={{ mb: 3 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {summaryLine}
          </Typography>
          {!isActivating && (
            <Typography variant="caption">
              Once deactivated, the account will not be able to access the
              portal until reactivated by an admin.
            </Typography>
          )}
          {isActivating && (
            <Typography variant="caption">
              The account will regain access to the portal after activation.
            </Typography>
          )}
        </Alert>

        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle2"
            color="text.secondary"
            sx={{ mb: 1, fontWeight: 600 }}
          >
            {entityLabel}
          </Typography>
          <Box
            sx={{
              p: 2,
              bgcolor: (theme) => theme.palette.warning.light + "22",
              borderRadius: 1,
              border: 1,
              borderColor: "warning.light"
            }}
          >
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              {userName || "N/A"}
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
            <BlockIcon
              fontSize="small"
              color={isActivating ? "success" : "warning"}
            />
            What happens after {isActivating ? "activation" : "deactivation"}?
          </Typography>
          <Box component="ul" sx={{ pl: 3, m: 0 }}>
            <Typography
              component="li"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              {isActivating
                ? "The account regains access to the portal"
                : "The account will lose access to the portal"}
            </Typography>
            <Typography
              component="li"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              Activity and records remain unchanged
            </Typography>
            <Typography
              component="li"
              variant="body2"
              color="text.secondary"
              sx={{ mb: 1 }}
            >
              Admins can toggle status at any time
            </Typography>
          </Box>
        </Box>

        <Alert severity={isActivating ? "success" : "info"} sx={{ mt: 2 }}>
          <Typography variant="caption">
            Please confirm you want to {actionLabel.toLowerCase()} this account.
            This action can be reversed by an admin.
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
          color={isActivating ? "success" : "warning"}
          startIcon={
            isLoading ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <BlockIcon />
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
          {isLoading ? `${actionVerbIng}...` : `${actionLabel} ${entityLabel}`}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeactivateEmployerModal;
