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
  useMediaQuery,
  Avatar,
  Box
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import LogoutIcon from "@mui/icons-material/Logout";
import CloseIcon from "@mui/icons-material/Close";
import Tooltip from "@mui/material/Tooltip";
import { useTheme, alpha } from "@mui/material/styles";
import { gradientPrimary } from "../theme";

/**
 * Renders a sign-out button
 */
export const SignOutButton = ({ iconOnly = false }) => {
  const navigate = useNavigate();
  const [open, setOpen] = React.useState(false);
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.clear();

    navigate("/");
    window.location.reload();
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      <Tooltip title="Logout">
        {isDesktop ? (
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            onClick={handleClickOpen}
          >
            {!iconOnly && (
              <Typography fontSize={15} fontWeight="bolder">
                Signout
              </Typography>
            )}
            <IconButton color="error" size="medium" aria-label="logout">
              <LogoutIcon fontSize="medium" />
            </IconButton>
          </Stack>
        ) : (
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            justifyContent="center"
            onClick={handleClickOpen}
          >
            {!iconOnly && (
              <Typography fontSize={15} fontWeight="bolder">
                Signout
              </Typography>
            )}
            <IconButton color="error" size="large" aria-label="logout">
              <LogoutIcon fontSize="large" />
            </IconButton>
          </Stack>
        )}
      </Tooltip>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        fullScreen={!isDesktop}
        PaperProps={{
          sx: {
            borderRadius: { xs: 0, md: 4 },
            backdropFilter: "blur(20px)",
            m: { xs: 0, md: 2 }
          }
        }}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle
          id="alert-dialog-title"
          sx={{
            p: { xs: 2, sm: 3, md: 4 },
            pb: { xs: 1, sm: 1.5, md: 2 },
            background: gradientPrimary,
            color: "white",
            position: "relative"
          }}
        >
          <IconButton
            onClick={handleClose}
            sx={{
              position: "absolute",
              right: { xs: 8, sm: 12, md: 16 },
              top: { xs: 8, sm: 12, md: 16 },
              color: "white",
              "&:hover": {
                background: alpha("#fff", 0.1)
              }
            }}
          >
            <CloseIcon />
          </IconButton>

          <Stack
            direction="row"
            alignItems="center"
            spacing={{ xs: 1.5, sm: 2 }}
          >
            <Avatar
              sx={{
                width: { xs: 40, sm: 48, md: 56 },
                height: { xs: 40, sm: 48, md: 56 },
                background: alpha("#fff", 0.2),
                color: "white"
              }}
            >
              <LogoutIcon sx={{ fontSize: { xs: 20, sm: 24, md: 28 } }} />
            </Avatar>
            <Box>
              <Typography
                variant="h5"
                fontWeight={700}
                sx={{
                  mb: 0.5,
                  fontSize: { xs: "1.1rem", sm: "1.3rem", md: "1.5rem" }
                }}
              >
                Sign Out
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  opacity: 0.9,
                  fontSize: { xs: "0.75rem", sm: "0.875rem" }
                }}
              >
                You will be logged out of your account
              </Typography>
            </Box>
          </Stack>
        </DialogTitle>

        <DialogContent
          sx={{
            p: { xs: 2, sm: 3, md: 4 },
            pt: { xs: 3, sm: 4, md: 6 },
            mt: 3
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: "text.primary",
              textAlign: "center",
              fontSize: { xs: "1rem", sm: "1.15rem", md: "1.25rem" }
            }}
          >
            Are you sure you want to sign out?
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              textAlign: "center",
              mt: { xs: 1.5, sm: 2 },
              lineHeight: 1.6,
              fontSize: { xs: "0.875rem", sm: "0.875rem" },
              px: { xs: 1, sm: 2 }
            }}
          >
            You will need to log in again to access your account.
          </Typography>
        </DialogContent>

        <DialogActions
          sx={{ p: { xs: 2, sm: 3, md: 4 }, pt: 0, justifyContent: "center" }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 1.5, sm: 2 }}
            width={{ xs: "100%", sm: "auto" }}
          >
            <Button
              onClick={handleClose}
              variant="outlined"
              sx={{
                borderRadius: 2,
                px: { xs: 3, sm: 4 },
                py: { xs: 1.2, sm: 1.5 },
                minWidth: { xs: "100%", sm: 120 },
                fontSize: { xs: "0.875rem", sm: "0.9375rem" }
              }}
            >
              Cancel
            </Button>
            <Button
              color="error"
              variant="contained"
              onClick={() => {
                handleLogout("redirect");
              }}
              sx={{
                borderRadius: 2,
                px: { xs: 3, sm: 4 },
                py: { xs: 1.2, sm: 1.5 },
                minWidth: { xs: "100%", sm: 120 },
                fontSize: { xs: "0.875rem", sm: "0.9375rem" },
                background: "linear-gradient(45deg, #f44336 30%, #e53935 90%)",
                "&:hover": {
                  background: "linear-gradient(45deg, #e53935 30%, #d32f2f 90%)"
                }
              }}
            >
              Sign Out
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>
    </div>
  );
};
