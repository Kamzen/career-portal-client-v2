import React from "react";
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  Typography,
  Avatar,
  Box,
  Stack
} from "@mui/material";
import Tooltip from "@mui/material/Tooltip";
import { DeleteForever, Warning } from "@mui/icons-material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ApiQueries from "../../apiQuries";
import AlertPopup from "../AlertPopup";
import { alpha } from "@mui/material/styles";

/**
 * Renders a sign-out button
 */
export const DeleteSkillModal = ({ id }) => {
  const [open, setOpen] = React.useState(false);

  const queryClient = useQueryClient();

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const { mutate, isError, error, isLoading, isSuccess, data } = useMutation({
    mutationFn: async (id) => {
      return ApiQueries.deleteProfessionalSkill(id);
    },
    onSuccess: (data) => {
      setTimeout(() => {
        queryClient.invalidateQueries("userInfo");
        setOpen(false);
      }, 1000);
    },
    onError: (err) => {
      console.log(err);
    }
  });

  return (
    <div>
      <Tooltip title="Delete">
        <IconButton
          // color="error"
          aria-label="logout"
          onClick={handleClickOpen}
          sx={{
            backgroundColor: "error.main",
            color: "#FFFFFF",
            "&:hover": {
              backgroundColor: "error.light",
              color: "#FFFFFF",
              fontWeight: "bolder"
            }
          }}
        >
          <DeleteForever />
        </IconButton>
      </Tooltip>

      <Dialog
        open={open}
        maxWidth="sm"
        fullWidth
        onClose={handleClose}
        PaperProps={{
          sx: {
            borderRadius: 3,
            overflow: "hidden"
          }
        }}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        {isSuccess && <AlertPopup open={true} message={data.message} />}
        {isError && (
          <AlertPopup
            severity="error"
            open={true}
            message={error.response.data.message || "Server Error"}
          />
        )}
        {/* Gradient Header */}
        <Box
          sx={{
            background: "linear-gradient(135deg, #f44336 0%, #d32f2f 100%)",
            p: 3,
            color: "white",
            textAlign: "center"
          }}
        >
          <Avatar
            sx={{
              width: 64,
              height: 64,
              mx: "auto",
              mb: 2,
              background: alpha("#fff", 0.2),
              color: "white"
            }}
          >
            <Warning sx={{ fontSize: 32 }} />
          </Avatar>
          <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
            Delete Skill
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            This action cannot be undone
          </Typography>
        </Box>

        <DialogContent sx={{ p: 4, pt: 4 }}>
          <Stack spacing={3} alignItems="center" textAlign="center">
            <Typography variant="h6" color="text.primary" fontWeight={600}>
              Are you sure you want to permanently delete this skill?
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ lineHeight: 1.6 }}
            >
              This will permanently remove the skill from your profile. You
              won't be able to recover this information once deleted.
            </Typography>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 4, pt: 0, justifyContent: "center" }}>
          <Stack direction="row" spacing={2}>
            <Button
              onClick={handleClose}
              variant="outlined"
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                fontWeight: 600,
                textTransform: "none",
                minWidth: 120
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              autoFocus
              onClick={() => mutate(id)}
              disabled={isLoading}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                background: "linear-gradient(135deg, #f44336 0%, #d32f2f 100%)",
                fontWeight: 600,
                textTransform: "none",
                minWidth: 160,
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #d32f2f 0%, #b71c1c 100%)"
                },
                "&:disabled": {
                  background: alpha("#f44336", 0.3)
                }
              }}
            >
              {isLoading ? (
                <Stack direction="row" spacing={1} alignItems="center">
                  <CircularProgress size={16} color="inherit" />
                  <span>Deleting...</span>
                </Stack>
              ) : (
                "Delete Permanently"
              )}
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>
    </div>
  );
};
